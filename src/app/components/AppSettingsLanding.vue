<script setup lang="ts">
import { ref } from 'vue'
import AppSettingsModal from './AppSettingsModal.vue'

interface AppSettingsLandingProps {
  appName: string
  appIcon: string
  appDescription: string
  isConfigured?: boolean
}

const props = withDefaults(defineProps<AppSettingsLandingProps>(), {
  isConfigured: false
})

const emit = defineEmits<{
  back: []
  next: []
  configure: []
  edit: []
}>()

const isModalOpen = ref(false)
const localIsConfigured = ref(props.isConfigured)

const handleConfigure = () => {
  isModalOpen.value = true
}

const handleCloseModal = () => {
  isModalOpen.value = false
}

const handleContinue = () => {
  isModalOpen.value = false
  localIsConfigured.value = true
  emit('configure')
}

const handleEdit = () => {
  isModalOpen.value = true
}
</script>

<template>
  <div class="w-full" style="width: 100%">
    <div class="relative h-[511px] w-full overflow-clip" style="width: 100%">
      <!-- Background -->
      <div class="absolute bg-[#f8fafc] inset-0 rounded-[16px] z-0" />
      
      <!-- Background circles (same positioning as CredentialsLanding) -->
      <div class="absolute inset-0 z-[1]">
        <div class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1793px] h-[1069px]">
          <div class="absolute left-[516px] size-[704px] top-0">
            <div class="absolute inset-[-0.03%]">
              <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 704.469 704.469">
                <g>
                  <circle cx="352.235" cy="352.235" r="117.333" stroke="#8EACD0" stroke-width="0.469333" />
                  <circle cx="352.235" cy="352.235" r="70.4" stroke="#8EACD0" stroke-width="0.469333" />
                  <circle cx="352.235" cy="352.235" opacity="0.9" r="164.267" stroke="#8EACD0" stroke-width="0.469333" />
                  <circle cx="352.235" cy="352.235" opacity="0.8" r="211.2" stroke="#8EACD0" stroke-width="0.469333" />
                  <circle cx="352.235" cy="352.234" opacity="0.7" r="258.133" stroke="#8EACD0" stroke-width="0.469333" />
                  <circle cx="352.235" cy="352.235" opacity="0.6" r="305.067" stroke="#8EACD0" stroke-width="0.469333" />
                  <circle cx="352.235" cy="352.235" opacity="0.5" r="352" stroke="#8EACD0" stroke-width="0.469333" />
                </g>
              </svg>
            </div>
          </div>
          
          <div class="absolute left-0 size-[704px] top-[365px]">
            <div class="absolute inset-[-0.03%]">
              <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 704.469 704.469">
                <g>
                  <circle cx="352.235" cy="352.235" r="117.333" stroke="#8EACD0" stroke-width="0.469333" />
                  <circle cx="352.235" cy="352.235" r="70.4" stroke="#8EACD0" stroke-width="0.469333" />
                  <circle cx="352.235" cy="352.235" opacity="0.9" r="164.267" stroke="#8EACD0" stroke-width="0.469333" />
                  <circle cx="352.235" cy="352.235" opacity="0.8" r="211.2" stroke="#8EACD0" stroke-width="0.469333" />
                  <circle cx="352.235" cy="352.234" opacity="0.7" r="258.133" stroke="#8EACD0" stroke-width="0.469333" />
                  <circle cx="352.235" cy="352.235" opacity="0.6" r="305.067" stroke="#8EACD0" stroke-width="0.469333" />
                  <circle cx="352.235" cy="352.235" opacity="0.5" r="352" stroke="#8EACD0" stroke-width="0.469333" />
                </g>
              </svg>
            </div>
          </div>
          
          <div class="absolute left-[1089px] size-[704px] top-[365px]">
            <div class="absolute inset-[-0.03%]">
              <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 704.469 704.469">
                <g>
                  <circle cx="352.235" cy="352.235" r="117.333" stroke="#8EACD0" stroke-width="0.469333" />
                  <circle cx="352.235" cy="352.235" r="70.4" stroke="#8EACD0" stroke-width="0.469333" />
                  <circle cx="352.235" cy="352.235" opacity="0.9" r="164.267" stroke="#8EACD0" stroke-width="0.469333" />
                  <circle cx="352.235" cy="352.235" opacity="0.8" r="211.2" stroke="#8EACD0" stroke-width="0.469333" />
                  <circle cx="352.235" cy="352.234" opacity="0.7" r="258.133" stroke="#8EACD0" stroke-width="0.469333" />
                  <circle cx="352.235" cy="352.235" opacity="0.6" r="305.067" stroke="#8EACD0" stroke-width="0.469333" />
                  <circle cx="352.235" cy="352.235" opacity="0.5" r="352" stroke="#8EACD0" stroke-width="0.469333" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Content -->
      <div class="absolute content-stretch flex flex-col gap-[24px] items-center left-1/2 top-[111px] -translate-x-1/2 w-[510px] z-10">
        <div class="h-[83px] relative shrink-0 w-[84px]">
          <img :alt="appName" class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-full w-auto object-contain" :src="appIcon" />
        </div>
        <div class="content-stretch flex flex-col gap-[40px] items-center relative shrink-0 w-full">
          <div class="content-stretch flex flex-col items-center relative shrink-0 text-center w-[510px]">
            <p class="font-bold text-[36px] leading-[44px] text-[#4b5565] w-full" style="font-family: 'DM Sans', sans-serif;">{{ appName }}</p>
            <p class="font-medium text-[14px] leading-[20px] text-[#9aa4b2] w-full" style="font-family: 'DM Sans', sans-serif;">
              {{ appDescription }}
            </p>
          </div>
          
          <!-- Not Configured State -->
          <div v-if="!localIsConfigured" class="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full">
            <div class="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center text-nowrap">
              <p class="font-medium text-[20px] leading-[30px] text-[#4b5565]" style="font-family: 'DM Sans', sans-serif;">
                Configure sync options and app ownership
              </p>
              <p class="text-[14px] leading-[20px] text-[#9aa4b2]" style="font-family: 'DM Sans', sans-serif;">Configure application settings before proceeding</p>
            </div>
            <div class="content-stretch flex flex-col items-center justify-center px-[74px] py-0 relative w-full">
              <button
                @click="handleConfigure"
                class="bg-[#1570ef] relative rounded-[8px] shrink-0 w-full cursor-pointer hover:bg-[#1570ef]/90 transition-colors"
              >
                <div class="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                  <div class="content-stretch flex gap-[6px] items-center justify-center px-[18px] py-[12px] relative w-full">
                    <div class="content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0">
                      <p class="font-semibold text-[16px] leading-[24px] text-white" style="font-family: 'DM Sans', sans-serif;">
                        Configure App Settings
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>

          <!-- Configured State -->
          <div v-else class="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full">
            <!-- Success Banner -->
            <div class="bg-[#f6fef9] border border-[#17b26a] rounded-[12px] flex flex-col items-center p-[16px] w-full">
              <div class="flex items-start gap-[4px]">
                <!-- Info Icon -->
                <svg width="24" height="24" class="w-[24px] h-[24px] shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#17B26A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M12 16V12" stroke="#17B26A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M12 8H12.01" stroke="#17B26A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <!-- Text -->
                <div class="flex flex-col items-start pt-[2px]">
                  <p class="font-medium text-[14px] leading-[20px] text-[#17b26a]" style="font-family: 'DM Sans', sans-serif;">
                    App Settings Configured
                  </p>
                </div>
              </div>
            </div>

            <!-- Edit Button -->
            <button
              @click="handleEdit"
              class="w-full bg-white border border-[#dde6f1] rounded-[8px] overflow-clip flex items-center justify-center px-[18px] py-[12px] cursor-pointer hover:bg-[#f8fafc] transition-colors"
            >
              <div class="flex items-center justify-center px-[2px] py-0">
                <p class="font-semibold text-[16px] leading-[24px] text-[#4b5565]" style="font-family: 'DM Sans', sans-serif;">
                  Edit App Settings
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <div class="content-stretch flex items-center justify-between relative shrink-0 w-full" style="margin-top: 16px">
      <button
        @click="emit('back')"
        class="bg-[#f8fafc] px-[18px] py-[12px] rounded-[8px] cursor-pointer hover:bg-[#eef2f6] transition-colors border border-[#dde6f1]"
      >
        <p class="font-semibold text-[16px] leading-[24px] text-[#4b5565]" style="font-family: 'DM Sans', sans-serif;">Back</p>
      </button>
      <button
        v-if="localIsConfigured"
        @click="emit('next')"
        class="bg-[#1570ef] px-[18px] py-[12px] rounded-[8px] cursor-pointer hover:bg-[#1570ef]/90 transition-colors"
      >
        <p class="font-semibold text-[16px] leading-[24px] text-white" style="font-family: 'DM Sans', sans-serif;">Next</p>
      </button>
      <button
        v-else
        disabled
        class="bg-[#f8fafc] px-[18px] py-[12px] rounded-[8px] cursor-not-allowed border border-[#dde6f1]"
      >
        <p class="font-semibold text-[16px] leading-[24px] text-[#cdd5df]" style="font-family: 'DM Sans', sans-serif;">Next</p>
      </button>
    </div>

    <AppSettingsModal
      :is-open="isModalOpen"
      :app-name="appName"
      :app-icon="appIcon"
      :app-description="appDescription"
      @close="handleCloseModal"
      @continue="handleContinue"
    />
  </div>
</template>
