<script setup lang="ts">
import svgPaths from '../../imports/svg-dw1ralju8u'

interface AppSettingsSuccessProps {
  appName: string
  appIcon: string
  appDescription: string
}

defineProps<AppSettingsSuccessProps>()

const emit = defineEmits<{
  back: []
  next: []
  edit: []
}>()
</script>

<template>
  <div style="width: 100%">
    <div class="relative h-[511px] w-full overflow-hidden" style="width: 100%">
      <!-- Background Group -->
      <div class="absolute contents left-[-234px] top-[-201px]">
        <div class="absolute bg-[#f8fafc] h-[511px] left-0 right-0 rounded-[16px] top-0" />
        
        <!-- Grouped and centered circles container -->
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
          
          <!-- Gradient shaders -->
          <div class="absolute bg-gradient-to-b from-[rgba(248,250,252,0)] h-[409px] left-[506px] rounded-[16px] to-[#f8fafc] to-[73.716%] top-[295px] w-[729px]" />
          <div class="absolute bg-gradient-to-b from-[rgba(248,250,252,0)] h-[311px] left-[138px] rounded-[16px] to-[#f8fafc] to-[73.716%] top-[553px] w-[572px]" />
          <div class="absolute bg-gradient-to-b from-[rgba(248,250,252,0)] h-[311px] left-[1227px] rounded-[16px] to-[#f8fafc] to-[73.716%] top-[553px] w-[572px]" />
        </div>
      </div>

      <!-- Content Group -->
      <div class="absolute content-stretch flex flex-col gap-[24px] items-center left-1/2 top-[111px] -translate-x-1/2 w-[510px]">
        <div class="h-[83px] relative shrink-0 w-[84px]">
          <div class="absolute inset-0 overflow-hidden pointer-events-none">
            <img :alt="appName" class="absolute h-full left-[-37.92%] max-w-none top-0 w-[174.86%]" :src="appIcon" />
          </div>
        </div>
        <div class="content-stretch flex flex-col gap-[40px] items-center relative shrink-0 w-full">
          <div class="content-stretch flex flex-col items-center relative shrink-0 text-center w-[510px]">
            <p class="font-bold leading-[44px] not-italic relative shrink-0 text-[#4b5565] text-[36px] w-full">{{ appName }}</p>
            <p class="font-medium font-medium leading-[20px] relative shrink-0 text-[#9aa4b2] text-[14px] w-full" style="font-variation-settings: 'opsz' 14">
              {{ appDescription }}
            </p>
          </div>
          <div class="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full">
            <!-- Alert Banner -->
            <div class="bg-[#f6fef9] content-stretch flex flex-col items-center p-[16px] relative rounded-[12px] shrink-0">
              <div aria-hidden="true" class="absolute border border-[#17b26a] border-solid inset-0 pointer-events-none rounded-[12px]" />
              <div class="content-stretch flex gap-[4px] items-start relative shrink-0">
                <div class="relative shrink-0 size-[24px]">
                  <div class="absolute inset-[17.71%]">
                    <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.5 15.5">
                      <g>
                        <path clip-rule="evenodd" :d="svgPaths.p17483d00" fill="var(--fill-0, #17B26A)" fill-rule="evenodd" />
                      </g>
                    </svg>
                  </div>
                </div>
                <div class="content-stretch flex flex-col gap-[4px] items-start pb-0 pt-[2px] px-0 relative shrink-0">
                  <p class="font-medium font-medium leading-[20px] relative shrink-0 text-[#17b26a] text-[14px] text-nowrap" style="font-variation-settings: 'opsz' 14">
                    App Settings Configured
                  </p>
                </div>
              </div>
            </div>
            <button
              @click="emit('edit')"
              class="bg-white relative rounded-[8px] shrink-0 w-full cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <div class="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                <div class="content-stretch flex gap-[6px] items-center justify-center px-[18px] py-[12px] relative w-full">
                  <div class="content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0">
                    <p class="font-semibold leading-[24px] not-italic relative shrink-0 text-[#4b5565] text-[16px] text-nowrap">Edit App Settings</p>
                  </div>
                </div>
              </div>
              <div aria-hidden="true" class="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[8px]" />
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <div class="content-stretch flex items-center justify-between relative shrink-0 w-full" style="margin-top: 16px">
      <button
        @click="emit('back')"
        class="bg-white relative rounded-[8px] shrink-0 cursor-pointer hover:bg-gray-50 transition-colors"
      >
        <div class="content-stretch flex gap-[6px] items-center justify-center overflow-clip px-[18px] py-[12px] relative rounded-[inherit]">
          <div class="content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0">
            <p class="font-semibold leading-[24px] not-italic relative shrink-0 text-[#4b5565] text-[16px] text-nowrap">Back</p>
          </div>
        </div>
        <div aria-hidden="true" class="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </button>
      <button
        @click="emit('next')"
        class="bg-[#1570ef] content-stretch flex gap-[6px] items-center justify-center overflow-clip px-[18px] py-[12px] relative rounded-[8px] shrink-0 cursor-pointer hover:bg-[#1570ef]/90 transition-colors"
      >
        <div class="content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0">
          <p class="font-semibold leading-[24px] not-italic relative shrink-0 text-[16px] text-nowrap text-white">Save App Configuration</p>
        </div>
      </button>
    </div>
  </div>
</template>
