<script setup lang="ts">
import { ref } from 'vue'
import ConnectModal from './ConnectModalWrapper.vue'

interface CredentialsLandingProps {
  appName: string
  appIcon: string
  appDescription: string
  isConnected?: boolean
}

const props = withDefaults(defineProps<CredentialsLandingProps>(), {
  isConnected: false
})

const emit = defineEmits<{
  addCredentials: []
  back: []
  next: []
  editCredentials: []
  retestConnection: []
}>()

const isModalOpen = ref(false)
const localIsConnected = ref(props.isConnected)
const formData = ref<{ bambooDomain?: string }>({})

const handleAddCredentials = () => {
  isModalOpen.value = true
}

const handleCloseModal = () => {
  isModalOpen.value = false
}

const handleContinue = (data?: any) => {
  isModalOpen.value = false
  localIsConnected.value = true
  if (data?.bambooDomain) {
    formData.value.bambooDomain = data.bambooDomain
  }
  emit('addCredentials')
}

const handleEditCredentials = () => {
  isModalOpen.value = true
}

const handleRetestConnection = () => {
  emit('retestConnection')
}
</script>

<template>
  <div class="w-full" style="width: 100%">
    <!-- Main Content Area -->
    <div class="h-[511px] overflow-clip relative w-full" style="width: 100%">
      <!-- Background -->
      <div class="absolute bg-[#f8fafc] inset-0 rounded-[16px] z-0" />
      
      <!-- Background circles -->
      <div class="absolute inset-0 z-[1]" style="mask-image: linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,1) 20%, rgba(0,0,0,1) 70%, rgba(0,0,0,0.3) 100%); -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,1) 20%, rgba(0,0,0,1) 70%, rgba(0,0,0,0.3) 100%);">
        <!-- Top center circles -->
        <div class="absolute left-[48px] top-[-402px]">
          <!-- Outermost circle -->
          <div class="absolute left-[282px] size-[704px] top-[-201px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 704 704" fill="none">
              <circle cx="352" cy="352" r="351.5" stroke="#8EACD0" stroke-width="0.5" opacity="0.5" />
            </svg>
          </div>
          <!-- Second circle -->
          <div class="absolute left-[328.93px] size-[610.133px] top-[-154.07px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 610 610" fill="none">
              <circle cx="305" cy="305" r="304.5" stroke="#8EACD0" stroke-width="0.5" opacity="0.6" />
            </svg>
          </div>
          <!-- Third circle -->
          <div class="absolute left-[375.87px] size-[516.267px] top-[-107.13px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 516 516" fill="none">
              <circle cx="258" cy="258" r="257.5" stroke="#8EACD0" stroke-width="0.5" opacity="0.7" />
            </svg>
          </div>
          <!-- Fourth circle -->
          <div class="absolute left-[422.8px] size-[422.4px] top-[-60.2px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 422 422" fill="none">
              <circle cx="211" cy="211" r="210.5" stroke="#8EACD0" stroke-width="0.5" opacity="0.8" />
            </svg>
          </div>
          <!-- Fifth circle -->
          <div class="absolute left-[469.73px] size-[328.533px] top-[-13.27px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 329 329" fill="none">
              <circle cx="164.5" cy="164.5" r="164" stroke="#8EACD0" stroke-width="0.5" opacity="0.9" />
            </svg>
          </div>
          <!-- Sixth circle -->
          <div class="absolute left-[516.67px] size-[234.667px] top-[33.67px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 235 235" fill="none">
              <circle cx="117.5" cy="117.5" r="117" stroke="#8EACD0" stroke-width="0.5" />
            </svg>
          </div>
          <!-- Innermost circle -->
          <div class="absolute left-[563.6px] size-[140.8px] top-[80.6px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 141 141" fill="none">
              <circle cx="70.5" cy="70.5" r="70" stroke="#8EACD0" stroke-width="0.5" />
            </svg>
          </div>
        </div>
        
        <!-- Bottom left circles -->
        <div class="absolute left-[-468px] top-[-37px]">
          <div class="absolute left-[-234px] size-[704px] top-[164px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 704 704" fill="none">
              <circle cx="352" cy="352" r="351.5" stroke="#8EACD0" stroke-width="0.5" opacity="0.5" />
            </svg>
          </div>
          <div class="absolute left-[-187.07px] size-[610.133px] top-[210.93px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 610 610" fill="none">
              <circle cx="305" cy="305" r="304.5" stroke="#8EACD0" stroke-width="0.5" opacity="0.6" />
            </svg>
          </div>
          <div class="absolute left-[-140.13px] size-[516.267px] top-[257.87px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 516 516" fill="none">
              <circle cx="258" cy="258" r="257.5" stroke="#8EACD0" stroke-width="0.5" opacity="0.7" />
            </svg>
          </div>
          <div class="absolute left-[-93.2px] size-[422.4px] top-[304.8px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 422 422" fill="none">
              <circle cx="211" cy="211" r="210.5" stroke="#8EACD0" stroke-width="0.5" opacity="0.8" />
            </svg>
          </div>
          <div class="absolute left-[-46.27px] size-[328.533px] top-[351.73px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 329 329" fill="none">
              <circle cx="164.5" cy="164.5" r="164" stroke="#8EACD0" stroke-width="0.5" opacity="0.9" />
            </svg>
          </div>
          <div class="absolute left-[0.67px] size-[234.667px] top-[398.67px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 235 235" fill="none">
              <circle cx="117.5" cy="117.5" r="117" stroke="#8EACD0" stroke-width="0.5" />
            </svg>
          </div>
          <div class="absolute left-[47.6px] size-[140.8px] top-[445.6px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 141 141" fill="none">
              <circle cx="70.5" cy="70.5" r="70" stroke="#8EACD0" stroke-width="0.5" />
            </svg>
          </div>
        </div>
        
        <!-- Bottom right circles -->
        <div class="absolute left-[621px] top-[-37px]">
          <div class="absolute left-[855px] size-[704px] top-[164px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 704 704" fill="none">
              <circle cx="352" cy="352" r="351.5" stroke="#8EACD0" stroke-width="0.5" opacity="0.5" />
            </svg>
          </div>
          <div class="absolute left-[901.93px] size-[610.133px] top-[210.93px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 610 610" fill="none">
              <circle cx="305" cy="305" r="304.5" stroke="#8EACD0" stroke-width="0.5" opacity="0.6" />
            </svg>
          </div>
          <div class="absolute left-[948.87px] size-[516.267px] top-[257.87px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 516 516" fill="none">
              <circle cx="258" cy="258" r="257.5" stroke="#8EACD0" stroke-width="0.5" opacity="0.7" />
            </svg>
          </div>
          <div class="absolute left-[995.8px] size-[422.4px] top-[304.8px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 422 422" fill="none">
              <circle cx="211" cy="211" r="210.5" stroke="#8EACD0" stroke-width="0.5" opacity="0.8" />
            </svg>
          </div>
          <div class="absolute left-[1042.73px] size-[328.533px] top-[351.73px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 329 329" fill="none">
              <circle cx="164.5" cy="164.5" r="164" stroke="#8EACD0" stroke-width="0.5" opacity="0.9" />
            </svg>
          </div>
          <div class="absolute left-[1089.67px] size-[234.667px] top-[398.67px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 235 235" fill="none">
              <circle cx="117.5" cy="117.5" r="117" stroke="#8EACD0" stroke-width="0.5" />
            </svg>
          </div>
          <div class="absolute left-[1136.6px] size-[140.8px] top-[445.6px]">
            <svg class="absolute inset-0 w-full h-full" viewBox="0 0 141 141" fill="none">
              <circle cx="70.5" cy="70.5" r="70" stroke="#8EACD0" stroke-width="0.5" />
            </svg>
          </div>
        </div>
      </div>
      
      <!-- Content -->
      <div class="absolute content-stretch flex flex-col gap-[24px] items-center left-[382px] top-[111px] w-[510px] z-10">
        <!-- App Icon -->
        <div class="h-[83px] relative shrink-0 w-[84px]">
          <img :alt="appName" class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-full w-auto object-contain" :src="appIcon" />
        </div>
        
        <!-- App Info and Actions -->
        <div class="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full">
          <!-- App Name and Description -->
          <div class="content-stretch flex flex-col items-center relative shrink-0 text-center w-full">
            <p class="relative shrink-0 w-full text-center font-bold text-[36px] leading-[44px] text-[#4b5565]" style="font-family: 'DM Sans', sans-serif; font-weight: 700;">
              {{ appName }}
            </p>
            <p class="font-medium leading-[20px] relative shrink-0 text-[#9aa4b2] text-[14px] w-full" style="font-family: 'DM Sans', sans-serif;">
              {{ appDescription }}
            </p>
          </div>
          
          <!-- Action Section - Not Connected State -->
          <div v-if="!localIsConnected" class="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full">
            <p class="font-medium leading-[30px] relative shrink-0 text-[#4b5565] text-[20px] text-center text-nowrap" style="font-family: 'DM Sans', sans-serif;">
              Add and then test your app credentials
            </p>
            <button
              @click="handleAddCredentials"
              class="bg-[#1570ef] content-stretch flex gap-[6px] items-center justify-center overflow-clip px-[18px] py-[12px] relative rounded-[8px] shrink-0 w-full cursor-pointer hover:bg-[#1554c0] transition-colors"
            >
              <div class="content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0">
                <p class="font-semibold leading-[24px] not-italic relative shrink-0 text-[16px] text-nowrap text-white" style="font-family: 'DM Sans', sans-serif;">
                  Add Credentials
                </p>
              </div>
            </button>
          </div>

          <!-- Action Section - Connected State -->
          <div v-else class="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full">
            <!-- Success Banner -->
            <div class="bg-[#f6fef9] border border-[#17b26a] rounded-[12px] flex items-center p-[16px] w-full">
              <div class="flex items-start gap-[4px] w-full">
                <!-- Info Icon -->
                <svg width="24" height="24" class="w-[24px] h-[24px] shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#17B26A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M12 16V12" stroke="#17B26A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M12 8H12.01" stroke="#17B26A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <!-- Text -->
                <div class="flex flex-col items-start pt-[2px]">
                  <p class="font-medium leading-[20px] text-[#17b26a] text-[14px]" style="font-family: 'DM Sans', sans-serif;">
                    Connected to {{ formData?.bambooDomain || 'company.bamboohr.co' }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="content-stretch flex items-start gap-[16px] relative shrink-0 w-full">
              <!-- Edit Credentials Button -->
              <button
                @click="handleEditCredentials"
                class="flex-1 bg-white border border-[#dde6f1] rounded-[8px] overflow-clip flex items-center justify-center px-[18px] py-[12px] cursor-pointer hover:bg-[#f8fafc] transition-colors"
              >
                <div class="flex items-center justify-center px-[2px] py-0">
                  <p class="font-semibold leading-[24px] text-[16px] text-[#4b5565]" style="font-family: 'DM Sans', sans-serif;">
                    Edit Credentials
                  </p>
                </div>
              </button>

              <!-- Retest Connection Button -->
              <button
                @click="handleRetestConnection"
                class="flex-1 bg-[#1570ef] rounded-[8px] overflow-clip flex items-center justify-center px-[18px] py-[12px] cursor-pointer hover:bg-[#1366d6] transition-colors"
              >
                <div class="flex items-center justify-center px-[2px] py-0">
                  <p class="font-semibold leading-[24px] text-[16px] text-white" style="font-family: 'DM Sans', sans-serif;">
                    Retest Connection
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Navigation Buttons (for connected state) -->
    <div v-if="isConnected" class="flex items-center justify-between w-full mt-4">
      <button
        @click="emit('back')"
        class="bg-[#f8fafc] px-[18px] py-[12px] rounded-[8px] cursor-pointer hover:bg-[#eef2f6] transition-colors border border-[#dde6f1]"
      >
        <p class="font-semibold text-[16px] leading-[24px] text-[#cdd5df]">Back</p>
      </button>
      <button
        @click="emit('next')"
        class="bg-[#1570ef] px-[18px] py-[12px] rounded-[8px] cursor-pointer hover:bg-[#1570ef]/90 transition-colors"
      >
        <p class="font-semibold text-[16px] leading-[24px] text-white">Next</p>
      </button>
    </div>
    
    <!-- Modal -->
    <ConnectModal
      :is-open="isModalOpen"
      :app-name="appName"
      :app-icon="appIcon"
      :app-description="appDescription"
      @close="handleCloseModal"
      @continue="handleContinue"
    />
  </div>
</template>
