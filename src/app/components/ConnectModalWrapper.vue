<script setup lang="ts">
import { ref, computed } from 'vue'
import svgPaths from '../../imports/svg-v7v93k3yn8'
import spinnerSvg from '../../imports/svg-u0mzxf9glk'
import successSvg from '../../imports/svg-aehpaacxqn'
import errorSvg from '../../imports/svg-hp9zmmbd1b'
import checkIconSvg from '../../imports/svg-1xryv64lcq'

interface ConnectModalProps {
  isOpen: boolean
  appName: string
  appIcon: string
  appDescription: string
}

defineProps<ConnectModalProps>()

const emit = defineEmits<{
  close: []
  continue: [formData: FormData]
}>()

interface FormData {
  name: string
  uniqueIdentifier: string
  apiKey: string
  bambooDomain: string
  accessVia: string
}

const formData = ref<FormData>({
  name: '',
  uniqueIdentifier: '',
  apiKey: '',
  bambooDomain: '',
  accessVia: ''
})

const isConnecting = ref(false)
const connectionStatus = ref<'success' | 'error' | null>(null)
const screen = ref<'form' | 'test-details' | 'connecting' | 'details' | 'save'>('form')

const TAKEN_IDENTIFIER = 'bamboo-hr'
const isIdentifierTaken = computed(() => formData.value.uniqueIdentifier === TAKEN_IDENTIFIER)

// Button is enabled if any field has input and there are no errors
const hasAnyInput = computed(() => {
  return (
    formData.value.name.trim() !== '' ||
    formData.value.uniqueIdentifier.trim() !== '' ||
    formData.value.apiKey.trim() !== '' ||
    formData.value.bambooDomain.trim() !== '' ||
    formData.value.accessVia !== ''
  )
})

const isFormValid = computed(() => hasAnyInput.value && !isIdentifierTaken.value)

const handleBackdropClick = (e: MouseEvent) => {
  if (e.target === e.currentTarget) {
    emit('close')
  }
}

const handleInputChange = (field: keyof FormData, value: string) => {
  formData.value[field] = value
}

const handleTestConnection = () => {
  if (isFormValid.value) {
    isConnecting.value = true
    screen.value = 'connecting'
    
    // Simulate connection test
    setTimeout(() => {
      isConnecting.value = false
      // Randomly show success or error for demo purposes
      const isSuccess = Math.random() > 0.5
      connectionStatus.value = isSuccess ? 'success' : 'error'
      screen.value = 'details'
    }, 2000)
  }
}

const handleNext = () => {
  if (isFormValid.value) {
    screen.value = 'test-details'
  }
}

const handleBackToForm = () => {
  screen.value = 'form'
}

const handleEditConnection = () => {
  connectionStatus.value = null
  isConnecting.value = false
  screen.value = 'form'
}

const handleContinue = () => {
  screen.value = 'save'
}

const handleSave = () => {
  emit('continue', formData.value)
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      @click="handleBackdropClick"
    >
      <div class="relative w-[800px] h-fit max-w-[90vw] max-h-[90vh] flex items-center justify-center">
        <div class="bg-[#fcfcfd] content-stretch flex flex-col items-start pb-[24px] pt-0 px-px relative rounded-[20px] size-full">
          <div aria-hidden="true" class="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[20px] shadow-[0px_12px_16px_0px_rgba(81,88,112,0.08),0px_4px_6px_0px_rgba(142,172,208,0.1),0px_2px_2px_0px_rgba(181,201,225,0.04)]" />
          
          <!-- Header -->
          <div class="h-[48px] relative shrink-0 w-full">
            <div class="flex flex-row items-center size-full">
              <div class="content-stretch flex items-center justify-between px-[24px] py-0 relative size-full">
                <div class="relative shrink-0 w-[298.5px]">
                  <div class="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative w-full">
                    <div class="bg-[#e3e8ef] content-stretch flex items-center justify-center px-[8px] py-[2px] relative rounded-[20px] shrink-0">
                      <p class=" leading-[18px] not-italic relative shrink-0 text-[#4b5565] text-[12px] text-center text-nowrap">Step 1 of 3</p>
                    </div>
                    <p class=" leading-[20px] not-italic relative shrink-0 text-[#4b5565] text-[14px] text-nowrap">Connect App</p>
                  </div>
                </div>
                <button @click="emit('close')" class="relative shrink-0 size-[16px] cursor-pointer">
                  <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                    <g>
                      <path :d="svgPaths.p1162be00" fill="var(--fill-0, #9AA4B2)" />
                    </g>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Content -->
          <div class="content-stretch flex items-center relative shrink-0 w-full">
            <div
              :class="[
                'content-stretch flex flex-col gap-[40px] items-center relative shrink-0',
                connectionStatus || screen === 'save' ? 'w-[748px]' : 'w-[510px]'
              ]"
            >
              <!-- App Header -->
              <div class="content-stretch flex flex-col gap-[25px] items-center relative shrink-0 w-full">
                <div class="h-[63px] relative shrink-0 w-[64px]">
                  <div class="absolute inset-0 overflow-hidden pointer-events-none">
                    <img :alt="appName" class="absolute h-full left-[-37.92%] max-w-none top-0 w-[174.86%]" :src="appIcon" />
                  </div>
                </div>
                <div class="content-stretch flex flex-col items-center relative shrink-0 text-center w-full">
                  <p class="font-bold leading-[44px] not-italic relative shrink-0 text-[#4b5565] text-[36px] w-full" style="font-family: 'DM Sans', sans-serif; font-weight: 700;">{{ appName }}</p>
                  <p class="font-medium leading-[20px] relative shrink-0 text-[#9aa4b2] text-[14px] w-full" style="font-family: 'DM Sans', sans-serif; font-weight: 500; font-variation-settings: 'opsz' 14">>
                    {{ appDescription }}
                  </p>
                </div>
              </div>

              <!-- Save Connection Screen -->
              <div v-if="screen === 'save'" class="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full">
                <!-- Success Banner -->
                <div class="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-full px-[40px]">
                  <div class="bg-[#f8fafc] content-stretch flex flex-col gap-[12px] items-start p-px relative rounded-[12px] shrink-0 w-full">
                    <div aria-hidden="true" class="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[12px]" />
                    <div class="relative shrink-0 w-full">
                      <div class="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start p-[16px] relative w-full">
                        <div class="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
                          <div class="bg-[#dcfae6] content-stretch flex items-center justify-center relative rounded-[1.67772e+07px] shrink-0 size-[40px]">
                            <div class="relative shrink-0 size-[32px]">
                              <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                                <g>
                                  <path :d="checkIconSvg.p1dee4500" stroke="var(--stroke-0, #17B26A)" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.66667" />
                                  <path :d="checkIconSvg.pde53700" stroke="var(--stroke-0, #17B26A)" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.66667" />
                                </g>
                              </svg>
                            </div>
                          </div>
                          <div class="content-stretch flex flex-col items-start relative shrink-0">
                            <div class="relative shrink-0">
                              <div class="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative text-nowrap">
                                <p class=" leading-[24px] not-italic relative shrink-0 text-[#181d27] text-[16px]">Connection Successful</p>
                                <p class=" font-normal leading-[21px] relative shrink-0 text-[#4b5565] text-[14px]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-variation-settings: 'opsz' 9">
                                  Your credentials have been verified successfully
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="h-0 relative shrink-0 w-full">
                          <div class="absolute inset-[-1px_0_0_0]">
                            <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 716 1">
                              <line stroke="var(--stroke-0, #DDE6F1)" x2="716" y1="0.5" y2="0.5" />
                            </svg>
                          </div>
                        </div>
                        <div class="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <p class=" font-normal leading-[21px] relative shrink-0 text-[#9aa4b2] text-[14px] text-nowrap" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-variation-settings: 'opsz' 9">
                            Application ID:&nbsp;<span class=" not-italic text-[#4b5565]">1492</span>
                          </p>
                          <div class="content-stretch flex flex-col  gap-[4px] items-start leading-[0] not-italic relative shrink-0 text-[#9aa4b2] text-[0px] w-full">
                            <p class="leading-[20px] relative shrink-0 text-[14px] w-full">
                              <span>Application Name: </span>
                              <span class=" not-italic text-[#4b5565]">{{ appName }}</span>
                            </p>
                            <p class="leading-[20px] relative shrink-0 text-[14px] w-full">
                              <span>Service Name: </span>
                              <span class=" not-italic text-[#4b5565]">{{ formData.uniqueIdentifier || 'N/A' }}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Save Connection Text -->
                <div class="content-stretch flex flex-col items-center relative shrink-0 text-center w-full">
                  <p class=" leading-[30px] not-italic relative shrink-0 text-[#181d27] text-[20px] text-nowrap">
                    Save {{ appName }} Connection
                  </p>
                </div>

                <!-- Save Button -->
                <div class="relative shrink-0 w-full">
                  <div class="flex flex-col items-center justify-center size-full">
                    <div class="content-stretch flex flex-col items-center justify-center px-[74px] py-0 relative w-full">
                      <button
                        @click="handleSave"
                        class="bg-[#1570ef] relative rounded-[8px] shrink-0 w-full cursor-pointer hover:bg-[#1366d6] transition-colors"
                      >
                        <div class="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                          <div class="content-stretch flex gap-[6px] items-center justify-center px-[16px] py-[10px] relative w-full">
                            <div class="content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0">
                              <p class=" leading-[24px] not-italic relative shrink-0 text-[16px] text-nowrap text-white">
                                Save
                              </p>
                            </div>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Test Request Details Screen -->
              <div v-else-if="screen === 'test-details'" class="relative shrink-0 w-full max-h-[calc(90vh-200px)] overflow-y-auto">
                <div class="flex flex-col items-center size-full">
                  <div class="content-stretch flex flex-col gap-[24px] items-center px-[24px] py-0 relative w-full">
                    <!-- Test Request Details Section -->
                    <div class="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full">
                      <!-- Request Details Table -->
                      <div class="border border-[#dde6f1] rounded-[12px] content-stretch flex flex-col gap-[20px] p-[16px] relative shrink-0 w-full">
                        <p class="font-semibold leading-[30px] relative shrink-0 text-[#4b5565] text-[20px]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">
                          Test Request Details
                        </p>
                        
                        <!-- Table -->
                        <div class="bg-white border border-[#dde6f1] rounded-[12px] relative shrink-0 w-full overflow-hidden">
                          <div class="flex items-start w-full">
                            <!-- Property Column -->
                            <div class="flex flex-col items-start flex-shrink-0 w-[200px]">
                              <!-- Header -->
                              <div class="bg-[#f8fafc] border-b border-[#dde6f1] h-[44px] flex items-center px-[8px] py-[8px] w-full">
                                <p class="font-semibold text-[12px] leading-[18px] text-[#9aa4b2]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">Property</p>
                              </div>
                              <!-- Rows -->
                              <div class="bg-white border-b border-[#dde6f1] h-[44px] flex items-center px-[8px] py-[12px] w-full">
                                <p class="font-medium text-[14px] leading-[20px] text-[#4b5565]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">Request Class</p>
                              </div>
                              <div class="bg-white border-b border-[#dde6f1] h-[44px] flex items-center px-[8px] py-[12px] w-full">
                                <p class="font-medium text-[14px] leading-[20px] text-[#4b5565]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">HTTP Method</p>
                              </div>
                              <div class="bg-white border-b border-[#dde6f1] h-[44px] flex items-center px-[8px] py-[12px] w-full">
                                <p class="font-medium text-[14px] leading-[20px] text-[#4b5565]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">Endpoint</p>
                              </div>
                              <div class="bg-white border-b border-[#dde6f1] h-[44px] flex items-center px-[8px] py-[12px] w-full">
                                <p class="font-medium text-[14px] leading-[20px] text-[#4b5565]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">Base URL</p>
                              </div>
                              <div class="bg-white border-b border-[#dde6f1] h-[44px] flex items-center px-[8px] py-[12px] w-full">
                                <p class="font-medium text-[14px] leading-[20px] text-[#4b5565]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">Full URL</p>
                              </div>
                            </div>
                            
                            <!-- Value Column -->
                            <div class="flex flex-col items-start flex-1">
                              <!-- Header -->
                              <div class="bg-[#f8fafc] border-b border-[#dde6f1] h-[44px] flex items-center px-[8px] py-[8px] w-full">
                                <p class="font-semibold text-[12px] leading-[18px] text-[#9aa4b2]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">Value</p>
                              </div>
                              <!-- Rows -->
                              <div class="bg-white border-b border-[#dde6f1] h-[44px] flex items-center px-[8px] py-[12px] w-full">
                                <p class="font-medium text-[14px] leading-[20px] text-[#4a1fb8]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">App\Services\Saloon\BambooHR\BambooHRConnector</p>
                              </div>
                              <div class="bg-white border-b border-[#dde6f1] h-[44px] flex items-center px-[8px] py-[10px] w-full">
                                <div class="bg-[#3538cd] rounded-[20px] px-[8px] py-[2px]">
                                  <p class="font-medium text-[12px] leading-[18px] text-white" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">GET</p>
                                </div>
                              </div>
                              <div class="bg-white border-b border-[#dde6f1] flex items-center px-[8px] py-[12px] w-full">
                                <p class="font-medium text-[14px] leading-[20px] text-[#4a1fb8]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">/v1/employees/directory</p>
                              </div>
                              <div class="bg-white border-b border-[#dde6f1] h-[44px] flex items-center px-[8px] py-[12px] w-full">
                                <p class="font-medium text-[14px] leading-[20px] text-[#4a1fb8]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">https://api.bamboohr.com</p>
                              </div>
                              <div class="bg-white border-b border-[#dde6f1] flex items-center px-[8px] py-[12px] w-full">
                                <p class="font-medium text-[14px] leading-[20px] text-[#4a1fb8] break-all" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">https://api.bamboohr.com/v1/employees/directory</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <!-- Headers Section -->
                      <div class="border border-[#dde6f1] rounded-[12px] content-stretch flex flex-col gap-[20px] p-[16px] relative shrink-0 w-full">
                        <p class="font-semibold leading-[30px] relative shrink-0 text-[#4b5565] text-[20px]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">
                          Headers
                        </p>
                        
                        <!-- Headers Container -->
                        <div class="bg-[#f8fafc] border-2 border-[#dde6f1] rounded-[8px] content-stretch flex flex-col gap-[8px] p-[18px] pb-[2px] relative shrink-0 w-full">
                          <div class="flex items-center h-[26px]">
                            <p class="font-bold text-[14px] leading-[20px] text-[#4b5565]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">
                              Combined (Connector + Authentication)
                            </p>
                          </div>
                          
                          <!-- Code Block -->
                          <div class="bg-[#e3e8ef] rounded-[4px] overflow-hidden p-[12px] relative shrink-0 w-full">
                            <pre class="font-mono text-[12px] leading-[18px] text-[#4b5565] whitespace-pre-wrap">{
  "Accept": "application/json",
  "Content-Type": "application/json",
  "Authorization": "Bearer {{ formData.apiKey || 'U0qq9yF9W29Z6flT47ACоpcCjz1хBАq4tnЗyHIiA' }}"
}</pre>
                          </div>
                        </div>
                      </div>

                      <!-- Test Connection Button -->
                      <div class="relative shrink-0 w-full">
                        <div class="flex flex-col items-center justify-center size-full">
                          <div class="content-stretch flex flex-col items-center justify-center px-[74px] py-0 relative w-full">
                            <button
                              @click="handleTestConnection"
                              class="bg-[#1570ef] relative rounded-[8px] shrink-0 w-full cursor-pointer hover:bg-[#1366d6] transition-colors"
                            >
                              <div class="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                                <div class="content-stretch flex gap-[6px] items-center justify-center px-[16px] py-[10px] relative w-full">
                                  <div class="content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0">
                                    <p class="font-semibold leading-[24px] not-italic relative shrink-0 text-[16px] text-nowrap text-white" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">
                                      Test Connection
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Connecting State -->
              <div v-else-if="isConnecting" class="content-stretch flex flex-col gap-[24px] items-center relative shrink-0">
                <div class="bg-[#f8fafc] content-stretch flex items-center justify-center relative rounded-[1.67772e+07px] shrink-0 size-[64px]">
                  <div class="relative shrink-0 size-[48px]">
                    <div class="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                      <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
                        <g>
                          <path :d="spinnerSvg.p751f700" fill="var(--fill-0, #CDD5DF)" opacity="0.3" />
                        </g>
                      </svg>
                      <svg class="block size-full absolute inset-0 animate-spin" style="font-family: 'DM Sans', sans-serif; font-weight: 700; animation-duration: 1s" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
                        <g>
                          <path :d="spinnerSvg.p3ead1300" fill="var(--fill-0, #1570EF)" />
                        </g>
                      </svg>
                    </div>
                  </div>
                </div>
                <div class="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 text-center">
                  <p class=" leading-[30px] not-italic relative shrink-0 text-[#181d27] text-[20px] text-nowrap">Connecting your account(s)</p>
                  <p class=" font-medium leading-[20px] relative shrink-0 text-[#4b5565] text-[14px] w-[308px]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-variation-settings: 'opsz' 14">
                    Securely connecting 1 account(s) to {{ appName }}
                  </p>
                </div>
              </div>

              <!-- Success or Error State with Details -->
              <div v-else-if="connectionStatus" class="relative shrink-0 w-full max-h-[calc(90vh-200px)] overflow-y-auto">
                <div class="flex flex-col items-center size-full">
                  <div class="content-stretch flex flex-col gap-[24px] items-center px-[24px] py-0 relative w-full">
                    <!-- Status Banner -->
                    <div class="content-stretch flex flex-col gap-[22px] items-start relative shrink-0 w-full">
                      <div class="bg-[#f8fafc] content-stretch flex flex-col gap-[12px] items-start p-px relative rounded-[12px] shrink-0 w-full">
                        <div aria-hidden="true" class="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[12px]" />
                        <div class="relative shrink-0 w-full">
                          <div class="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start p-[16px] relative w-full">
                            <!-- Icon and Message -->
                            <div class="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
                              <div
                                :class="[
                                  'content-stretch flex items-center justify-center relative rounded-[1.67772e+07px] shrink-0 size-[40px]',
                                  connectionStatus === 'success' ? 'bg-[#dcfae6]' : 'bg-[#fee4e2]'
                                ]"
                              >
                                <div class="relative shrink-0 size-[32px]">
                                  <svg v-if="connectionStatus === 'success'" class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                                    <g>
                                      <path :d="successSvg.p1dee4500" stroke="var(--stroke-0, #17B26A)" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.66667" />
                                      <path :d="successSvg.pde53700" stroke="var(--stroke-0, #17B26A)" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.66667" />
                                    </g>
                                  </svg>
                                  <svg v-else class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                                    <g>
                                      <path :d="errorSvg.p159d5180" fill="var(--fill-0, #F04438)" />
                                    </g>
                                  </svg>
                                </div>
                              </div>
                              <div class="content-stretch flex flex-col items-start relative shrink-0">
                                <div class="relative shrink-0">
                                  <div class="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative text-nowrap">
                                    <p class=" leading-[24px] not-italic relative shrink-0 text-[#181d27] text-[16px]">
                                      {{ connectionStatus === 'success' ? 'Connection Successful' : 'Connection Failed' }}
                                    </p>
                                    <p class=" font-normal leading-[21px] relative shrink-0 text-[#4b5565] text-[14px]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-variation-settings: 'opsz' 9">
                                      {{ connectionStatus === 'success'
                                        ? 'Your credentials have been verified successfully'
                                        : 'There was an error verifying your credentials'
                                      }}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <!-- Divider -->
                            <div class="h-0 relative shrink-0 w-full">
                              <div class="absolute inset-[-1px_0_0_0]">
                                <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 716 1">
                                  <line stroke="var(--stroke-0, #DDE6F1)" x2="716" y1="0.5" y2="0.5" />
                                </svg>
                              </div>
                            </div>
                            <!-- Application Details -->
                            <div class="content-stretch flex flex-col items-start relative shrink-0 w-full">
                              <p class=" font-normal leading-[21px] relative shrink-0 text-[#9aa4b2] text-[14px] text-nowrap" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-variation-settings: 'opsz' 9">
                                Application ID:&nbsp;<span class=" not-italic text-[#4b5565]">1492</span>
                              </p>
                              <div class="content-stretch flex flex-col  gap-[4px] items-start leading-[0] not-italic relative shrink-0 text-[#9aa4b2] text-[0px] w-full">
                                <p class="leading-[20px] relative shrink-0 text-[14px] w-full">
                                  <span>Application Name: </span>
                                  <span class=" not-italic text-[#4b5565]">{{ appName }}</span>
                                </p>
                                <p class="leading-[20px] relative shrink-0 text-[14px] w-full">
                                  <span>Service Name: </span>
                                  <span class=" not-italic text-[#4b5565]">{{ formData.uniqueIdentifier || 'N/A' }}</span>
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- Connector Info Section -->
                    <div class="content-stretch flex flex-col gap-[16px] relative shrink-0 w-full">
                      <p class="font-semibold leading-[30px] relative shrink-0 text-[#4b5565] text-[20px]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">Connector Info</p>
                      
                      <!-- Connector Info Table -->
                      <div class="bg-white border border-[#dde6f1] rounded-[12px] relative shrink-0 w-full">
                        <div class="content-stretch flex flex-col p-[16px] relative w-full">
                          <!-- Table Header -->
                          <div class="flex items-center pb-[12px] border-b border-[#e9eaeb]">
                            <p class="flex-1 font-semibold text-[14px] text-[#9aa4b2]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">Property</p>
                            <p class="flex-1 font-semibold text-[14px] text-[#9aa4b2]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">Value</p>
                          </div>
                          
                          <!-- Table Rows -->
                          <div class="flex flex-col gap-[12px] pt-[12px]">
                            <!-- Connector Type -->
                            <div class="flex items-start gap-[16px]">
                              <p class="flex-1 font-medium text-[14px] text-[#4b5565]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">Connector Type</p>
                              <p class="flex-1 font-normal text-[14px] text-[#1570ef]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">App\Services\Saloon\BambooHR\BambooHRConnector</p>
                            </div>
                            
                            <!-- Base URL -->
                            <div class="flex items-start gap-[16px]">
                              <p class="flex-1 font-medium text-[14px] text-[#4b5565]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">Base URL</p>
                              <p class="flex-1 font-normal text-[14px] text-[#1570ef]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">https://api.bamboohr.com</p>
                            </div>
                            
                            <!-- Default Headers -->
                            <div class="flex items-start gap-[16px]">
                              <p class="flex-1 font-medium text-[14px] text-[#4b5565]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">Default Headers</p>
                              <div class="flex-1 font-mono text-[12px] text-[#4b5565]">
                                <div>{</div>
                                <div class="pl-4">"X-Api-Key": "12311313"</div>
                                <div>}</div>
                              </div>
                            </div>
                            
                            <!-- Application Identifier -->
                            <div class="flex items-start gap-[16px]">
                              <p class="flex-1 font-medium text-[14px] text-[#4b5565]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">Application Identifier</p>
                              <p class="flex-1 font-normal text-[14px] text-[#4b5565]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">{{ formData.uniqueIdentifier || 'bamboo_hr' }}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <!-- Response Details Section -->
                    <div class="content-stretch flex flex-col gap-[16px] relative shrink-0 w-full">
                      <p class="font-semibold leading-[30px] relative shrink-0 text-[#4b5565] text-[20px]" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-family: 'DM Sans', sans-serif;">Response Details</p>
                      
                      <!-- Response Box -->
                      <div 
                        :class="[
                          'rounded-[8px] border-2 relative shrink-0 w-full',
                          connectionStatus === 'success' ? 'border-[#17b26a] bg-[#dcfae6]' : 'border-[#f04438] bg-[#fee4e2]'
                        ]"
                      >
                        <div class="content-stretch flex flex-col p-[16px] relative w-full">
                          <!-- Status Badge -->
                          <div class="flex items-center gap-[8px] mb-[12px]">
                            <div 
                              :class="[
                                'px-[8px] py-[4px] rounded-[4px] font-bold text-[12px] text-white',
                                connectionStatus === 'success' ? 'bg-[#17b26a]' : 'bg-[#f04438]'
                              ]"
                              style="font-family: 'DM Sans', sans-serif;"
                            >
                              {{ connectionStatus === 'success' ? '200' : 'ERROR' }}
                            </div>
                            <p 
                              :class="[
                                'font-semibold text-[14px]',
                                connectionStatus === 'success' ? 'text-[#17b26a]' : 'text-[#f04438]'
                              ]"
                              style="font-family: 'DM Sans', sans-serif;"
                            >
                              {{ connectionStatus === 'success' ? 'SUCCESS' : 'ERROR' }}
                            </p>
                          </div>
                          
                          <!-- JSON Response -->
                          <div class="bg-white/50 rounded-[4px] p-[12px] font-mono text-[12px] overflow-x-auto">
                            <pre v-if="connectionStatus === 'success'" class="text-[#4b5565]">{
  "success": true,
  "message": "Connection successful",
  "data": {
    "connector": "BambooHR",
    "identifier": "{{ formData.uniqueIdentifier || 'bamboo_hr' }}",
    "status": "active"
  }
}</pre>
                            <pre v-else class="text-[#f04438]">{
  "error": "Unauthorized",
  "message": "Invalid API credentials. Please check your API key and domain.",
  "details": {
    "code": "INVALID_CREDENTIALS",
    "hint": "Ensure your API key has not expired and has the necessary permissions.",
    "documentation": "https://documentation.bamboohr.com/docs/getting-started"
  }
}</pre>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- Action Button -->
                    <div class="relative shrink-0 w-full">
                      <div class="flex flex-col items-center justify-center size-full">
                        <div class="content-stretch flex flex-col items-center justify-center px-[74px] py-0 relative w-full">
                          <button
                            v-if="connectionStatus === 'success'"
                            @click="handleContinue"
                            class="bg-[#1570ef] relative rounded-[8px] shrink-0 w-full cursor-pointer hover:bg-[#1366d6] transition-colors"
                          >
                            <div class="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                              <div class="content-stretch flex gap-[6px] items-center justify-center px-[16px] py-[10px] relative w-full">
                                <div class="content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0">
                                  <p class=" leading-[24px] not-italic relative shrink-0 text-[16px] text-nowrap text-white">
                                    Continue
                                  </p>
                                </div>
                              </div>
                            </div>
                          </button>
                          <button
                            v-else
                            @click="handleEditConnection"
                            class="bg-white relative rounded-[8px] shrink-0 w-full cursor-pointer hover:bg-[#f8fafc] transition-colors"
                          >
                            <div aria-hidden="true" class="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[8px]" />
                            <div class="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                              <div class="content-stretch flex gap-[6px] items-center justify-center px-[16px] py-[10px] relative w-full">
                                <div class="content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0">
                                  <p class=" leading-[24px] not-italic relative shrink-0 text-[16px] text-nowrap text-[#4b5565]">
                                    Edit Connection
                                  </p>
                                </div>
                              </div>
                            </div>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Form State -->
              <template v-else>
                <!-- Form -->
                <div class="content-stretch flex flex-col gap-[24px] items-center relative shrink-0">
                  <div class="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[364px]">
                    <!-- Name Field -->
                    <div class="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full">
                      <p class=" font-medium leading-[18px] relative shrink-0 text-[#4b5565] text-[12px] w-full" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-variation-settings: 'opsz' 14">
                        Name
                      </p>
                      <div class="bg-white h-[34px] relative rounded-[8px] shrink-0 w-full">
                        <div aria-hidden="true" class="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[8px]" />
                        <input
                          type="text"
                          :value="formData.name"
                          @input="(e) => handleInputChange('name', (e.target as HTMLInputElement).value)"
                          class="content-stretch flex items-start px-[12px] py-[8px] relative size-full bg-transparent  font-medium leading-[20px] text-[#4b5565] text-[14px] outline-none" style="font-family: 'DM Sans', sans-serif; font-weight: 500; font-variation-settings: 'opsz' 14"
                        />
                      </div>
                    </div>

                    <!-- Unique Identifier Field -->
                    <div class="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                      <div class="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full">
                        <p class=" font-medium leading-[18px] relative shrink-0 text-[#4b5565] text-[12px] w-full" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-variation-settings: 'opsz' 14">
                          Unique Identifier
                        </p>
                        <div
                          :class="[
                            'h-[34px] relative rounded-[8px] shrink-0 w-full',
                            isIdentifierTaken ? 'bg-[#fee4e2]' : 'bg-white'
                          ]"
                        >
                          <div
                            aria-hidden="true"
                            :class="[
                              'absolute border border-solid inset-0 pointer-events-none rounded-[8px]',
                              isIdentifierTaken ? 'border-[#d92d20]' : 'border-[#dde6f1]'
                            ]"
                          />
                          <input
                            type="text"
                            :value="formData.uniqueIdentifier"
                            @input="(e) => handleInputChange('uniqueIdentifier', (e.target as HTMLInputElement).value)"
                            :class="[
                              'content-stretch flex items-start px-[12px] py-[8px] relative size-full bg-transparent font-[\'DM_Sans:Medium\',sans-serif] font-medium leading-[20px] text-[14px] outline-none',
                              isIdentifierTaken ? 'text-[#d92d20]' : 'text-[#4b5565]'
                            ]" style="font-family: 'DM Sans', sans-serif; font-weight: 500; font-variation-settings: 'opsz' 14"
                          />
                        </div>
                      </div>
                      <div v-if="isIdentifierTaken" class="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-end leading-[0] not-italic relative shrink-0 text-[#f04438] text-[12px] w-full" style="font-family: 'DM Sans', sans-serif; font-weight: 600; ">
                        <p class="leading-[1.5]">Another application already uses this identifier</p>
                      </div>
                    </div>

                    <!-- API Key Field -->
                    <div class="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full">
                      <p class=" font-medium leading-[18px] relative shrink-0 text-[#4b5565] text-[12px] w-full" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-variation-settings: 'opsz' 14">
                        api_key
                      </p>
                      <div class="bg-white h-[34px] relative rounded-[8px] shrink-0 w-full">
                        <div aria-hidden="true" class="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[8px]" />
                        <input
                          type="text"
                          :value="formData.apiKey"
                          @input="(e) => handleInputChange('apiKey', (e.target as HTMLInputElement).value)"
                          class="content-stretch flex items-start px-[12px] py-[8px] relative size-full bg-transparent  font-medium leading-[20px] text-[#4b5565] text-[14px] outline-none" style="font-family: 'DM Sans', sans-serif; font-weight: 500; font-variation-settings: 'opsz' 14"
                        />
                      </div>
                    </div>

                    <!-- Bamboo Domain Field -->
                    <div class="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full">
                      <p class=" font-medium leading-[18px] relative shrink-0 text-[#4b5565] text-[12px] w-full" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-variation-settings: 'opsz' 14">
                        bamboo_domain
                      </p>
                      <div class="bg-white h-[34px] relative rounded-[8px] shrink-0 w-full">
                        <div aria-hidden="true" class="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[8px]" />
                        <input
                          type="text"
                          :value="formData.bambooDomain"
                          @input="(e) => handleInputChange('bambooDomain', (e.target as HTMLInputElement).value)"
                          class="content-stretch flex items-start px-[12px] py-[8px] relative size-full bg-transparent  font-medium leading-[20px] text-[#4b5565] text-[14px] outline-none" style="font-family: 'DM Sans', sans-serif; font-weight: 500; font-variation-settings: 'opsz' 14"
                        />
                      </div>
                    </div>

                    <!-- Access Via Dropdown -->
                    <div class="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
                      <div class="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
                        <p class=" font-medium leading-[18px] relative shrink-0 text-[#4b5565] text-[12px] text-nowrap" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-variation-settings: 'opsz' 14">
                          Access Via
                        </p>
                      </div>
                      <div class="bg-white min-h-[34px] relative rounded-[8px] shrink-0 w-full">
                        <div aria-hidden="true" class="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[8px]" />
                        <div class="flex flex-col justify-center min-h-[inherit] size-full">
                          <div class="content-stretch flex flex-col items-start justify-center min-h-[inherit] px-[12px] py-[4px] relative w-full">
                            <div class="content-stretch flex items-center relative shrink-0 w-full">
                              <select
                                :value="formData.accessVia"
                                @change="(e) => handleInputChange('accessVia', (e.target as HTMLSelectElement).value)"
                                class="basis-0 flex flex-col  font-medium grow h-full justify-center leading-[20px] min-h-px min-w-px relative shrink-0 text-[#4b5565] text-[14px] bg-transparent outline-none appearance-none w-full" style="font-family: 'DM Sans', sans-serif; font-weight: 500; font-variation-settings: 'opsz' 14"
                              >
                                <option value="">Select...</option>
                                <option value="api">API</option>
                                <option value="oauth">OAuth</option>
                              </select>
                              <div class="relative shrink-0 size-[18px] pointer-events-none">
                                <div class="absolute inset-[36.56%_29.12%_36.54%_29.23%]">
                                  <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.49766 4.84219">
                                    <g>
                                      <path :d="svgPaths.p31207a00" fill="var(--fill-0, #4B5565)" />
                                    </g>
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Help Link -->
                  <div class="content-stretch flex gap-[4px] items-center relative shrink-0 cursor-pointer">
                    <p class=" font-medium leading-[20px] relative shrink-0 text-[#1570ef] text-[14px] text-center text-nowrap" style="font-family: 'DM Sans', sans-serif; font-weight: 700; font-variation-settings: 'opsz' 14">
                      Need help finding your credentials?
                    </p>
                    <div class="relative shrink-0 size-[12px]">
                      <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                        <g>
                          <path d="M7.5 1.5H10.5V4.5" stroke="var(--stroke-0, #1570EF)" stroke-linecap="round" stroke-linejoin="round" />
                          <path d="M5 7L10.5 1.5" stroke="var(--stroke-0, #1570EF)" stroke-linecap="round" stroke-linejoin="round" />
                          <path :d="svgPaths.pc1a2200" stroke="var(--stroke-0, #1570EF)" stroke-linecap="round" stroke-linejoin="round" />
                        </g>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- Next Button -->
                <div class="relative shrink-0 w-full">
                  <div class="flex flex-col items-center justify-center size-full">
                    <div class="content-stretch flex flex-col items-center justify-center px-[74px] py-0 relative w-full">
                      <button
                        @click="handleNext"
                        :disabled="!isFormValid"
                        :class="[
                          'relative rounded-[8px] shrink-0 w-full transition-colors',
                          isFormValid
                            ? 'bg-[#1570ef] cursor-pointer hover:bg-[#1366d6]'
                            : 'bg-[#f8fafc] cursor-not-allowed'
                        ]"
                      >
                        <div class="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                          <div class="content-stretch flex gap-[6px] items-center justify-center px-[16px] py-[10px] relative w-full">
                            <div class="content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0">
                              <p
                                :class="[
                                  'font-semibold leading-[24px] not-italic relative shrink-0 text-[16px] text-nowrap',
                                  isFormValid ? 'text-white' : 'text-[#cdd5df]'
                                ]"
                                style="font-family: 'DM Sans', sans-serif;"
                              >
                                Next
                              </p>
                            </div>
                          </div>
                        </div>
                        <div v-if="!isFormValid" aria-hidden="true" class="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]" />
                      </button>
                    </div>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
