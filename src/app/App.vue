<script setup lang="ts">
import { ref, computed } from 'vue'
import Sidebar from './components/Sidebar.vue'
import Header from './components/Header.vue'
import PageHeader from './components/PageHeader.vue'
import Stepper from './components/Stepper.vue'
import AppCard from './components/AppCard.vue'
import ErrorPanel from './components/ErrorPanel.vue'
import SuccessPanel from './components/SuccessPanel.vue'
import CredentialsLanding from './components/CredentialsLanding.vue'
import AppSettingsLanding from './components/AppSettingsLanding.vue'
import AppSettingsSuccess from './components/AppSettingsSuccess.vue'
import UserSettingsLanding from './components/UserSettingsLanding.vue'
// import TableSection from '../imports/TableSection-7-3966' // Removed - no Vue version exists

type WorkflowStep = 'marketplace' | 'credentials-landing' | 'app-settings-landing' | 'app-settings-success' | 'user-settings-landing' | 'credentials' | 'credentials-form' | 'testing' | 'error' | 'success' | 'connected'

interface App {
  id: string
  name: string
  description: string
  icon: string
}

const mockApps: App[] = [
  {
    id: 'bamboohr',
    name: 'BambooHR',
    description: 'Human Resources Management Software',
    icon: '/assets/bamboo icon.png',
  },
  {
    id: 'asana',
    name: 'Asana',
    description: 'Project Management and Team Collaboration',
    icon: '/assets/Asana.png',
  },
  {
    id: 'atlassian',
    name: 'Atlassian Cloud',
    description: 'Software Development and Collaboration Tools',
    icon: '/assets/Atlassian.png',
  },
]

const currentStep = ref<WorkflowStep>('marketplace')
const selectedApp = ref<App | null>(null)
const errorType = ref<'authentication' | 'authorization' | 'network' | 'invalid_credentials'>('authentication')
const isConnected = ref(false)

const handleAppSelect = (app: App) => {
  selectedApp.value = app
  isConnected.value = false
  currentStep.value = 'credentials-landing'
}

const handleRetry = () => {
  currentStep.value = 'credentials'
}

const handleCancel = () => {
  selectedApp.value = null
  currentStep.value = 'marketplace'
}

const handleContinue = () => {
  console.log('Continue to app settings')
  selectedApp.value = null
  currentStep.value = 'marketplace'
}

const handleViewDocs = () => {
  console.log('View documentation')
}

const handleAddCredentials = () => {
  isConnected.value = true
  // currentStep.value = 'app-settings-landing'
}

const handleCredentialsBack = () => {
  currentStep.value = 'marketplace'
  selectedApp.value = null
}

const handleNavigateToCredentials = () => {
  if (selectedApp.value) {
    currentStep.value = 'credentials-landing'
  }
}

const handleCredentialsNext = () => {
  currentStep.value = 'app-settings-landing'
}

const handleAppSettingsContinue = () => {
  // Called when the modal form is submitted
  console.log('App settings configured')
}

const handleAppSettingsNext = () => {
  // Called when Next button is clicked
  currentStep.value = 'user-settings-landing'
}

const handleAppSettingsEdit = () => {
  console.log('Edit app settings')
}

const handleUserSettingsSave = () => {
  currentStep.value = 'app-settings-success'
}

const getStepNumber = () => {
  if (currentStep.value === 'marketplace') return 0
  if (currentStep.value === 'app-settings-landing' || currentStep.value === 'app-settings-success') return 2
  if (currentStep.value === 'user-settings-landing') return 3
  return 1
}
</script>

<template>
  <div class="flex size-full bg-[#f8fafc]">
    <Sidebar />
    <div class="flex-1 flex flex-col min-w-0">
      <Header 
        :current-step="currentStep" 
        @navigate-to-marketplace="handleCancel" 
        @navigate-to-credentials="handleNavigateToCredentials"
      />
      <div class="flex-1 overflow-auto">
        <div class="px-[36px] py-[24px]">
          <!-- Page Header -->
          <div class="mb-[24px]">
            <PageHeader
              :title="currentStep === 'marketplace' ? 'Applications' : 'Configure App'"
              :description="currentStep === 'marketplace' 
                ? 'Manage your connected applications or connect new ones'
                : 'Add your credentials to connect to the application'
              "
            />
          </div>

          <!-- Content based on current step -->
          <div v-if="currentStep === 'marketplace'" class="pb-[40px]">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] max-w-[1200px]">
              <AppCard
                v-for="app in mockApps"
                :key="app.id"
                :name="app.name"
                :description="app.description"
                :icon="app.icon"
                @connect="handleAppSelect(app)"
              />
            </div>
          </div>

          <!-- Connected view - TableSection component needs to be created as Vue component -->
          <div v-if="currentStep === 'connected'" class="pb-[40px]">
            <div class="bg-white rounded-[12px] border border-solid border-[#eef2f6] p-[24px]">
              <p class="text-[#4b5565]">Connected apps will be displayed here.</p>
            </div>
          </div>

          <div
            v-if="currentStep !== 'marketplace' && currentStep !== 'connected'"
            class="bg-white content-stretch flex flex-col gap-[20px] items-center pb-[16px] pt-[40px] px-[16px] relative rounded-[12px] self-stretch"
          >
            <div aria-hidden="true" class="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[12px]" />
            <Stepper
              :steps="[
                { 
                  number: 1, 
                  label: 'Connect App', 
                  active: getStepNumber() === 1,
                  completed: getStepNumber() > 1
                },
                { 
                  number: 2, 
                  label: 'App Settings', 
                  active: getStepNumber() === 2,
                  completed: getStepNumber() > 2
                },
                { 
                  number: 3, 
                  label: 'User Settings', 
                  active: getStepNumber() === 3,
                  completed: getStepNumber() > 3
                },
              ]"
            />

            <!-- Credentials Landing -->
            <CredentialsLanding
              v-if="currentStep === 'credentials-landing' && selectedApp"
              :app-name="selectedApp.name"
              :app-icon="selectedApp.icon"
              :app-description="selectedApp.description"
              :is-connected="isConnected"
              @add-credentials="handleAddCredentials"
              @back="handleCredentialsBack"
              @next="handleCredentialsNext"
            />

            <!-- App Settings Landing -->
            <AppSettingsLanding
              v-if="currentStep === 'app-settings-landing' && selectedApp"
              :app-name="selectedApp.name"
              :app-icon="selectedApp.icon"
              :app-description="selectedApp.description"
              @configure="handleAppSettingsContinue"
              @next="handleAppSettingsNext"
              @back="handleCredentialsBack"
            />

            <!-- App Settings Success -->
            <AppSettingsSuccess
              v-if="currentStep === 'app-settings-success' && selectedApp"
              :app-name="selectedApp.name"
              @edit="handleAppSettingsEdit"
              @back="handleCredentialsBack"
              @next="() => currentStep = 'marketplace'"
            />

            <!-- User Settings Landing -->
            <UserSettingsLanding
              v-if="currentStep === 'user-settings-landing' && selectedApp"
              :app-name="selectedApp.name"
              @save="handleUserSettingsSave"
              @back="() => currentStep = 'app-settings-landing'"
            />

            <div v-if="currentStep === 'testing'" class="bg-white rounded-[12px] border border-solid border-[#eef2f6] p-[48px] max-w-[600px] w-full">
              <div class="flex flex-col gap-[24px] items-center text-center">
                <div class="relative size-[64px]">
                  <div class="animate-spin rounded-full h-[64px] w-[64px] border-b-2 border-[#1570ef]"></div>
                </div>
                <div>
                  <h3
                    class="mb-[8px]"
                    style="font-family: var(--font-dm-sans); font-size: var(--text-lg); font-weight: var(--font-weight-semibold); line-height: 28px; color: #4b5565"
                  >
                    Testing Connection
                  </h3>
                  <p
                    style="font-family: var(--font-dm-sans); font-size: var(--text-base); font-weight: var(--font-weight-regular); line-height: 24px; color: #9aa4b2"
                  >
                    Verifying your credentials with {{ selectedApp?.name }}...
                  </p>
                </div>
              </div>
            </div>

            <ErrorPanel
              v-if="currentStep === 'error' && selectedApp"
              :app-name="selectedApp.name"
              :error-type="errorType"
              @retry="handleRetry"
              @view-docs="handleViewDocs"
            />

            <SuccessPanel
              v-if="currentStep === 'success' && selectedApp"
              :app-name="selectedApp.name"
              :app-icon="selectedApp.icon"
              @continue="handleContinue"
              @view-settings="handleViewDocs"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
