<script setup lang="ts">
import { ref, computed } from 'vue'
import svgPaths from '../../imports/svg-z2chdzgwol'

interface AppSettingsModalProps {
  isOpen: boolean
  appName: string
  appIcon: string
  appDescription: string
}

const props = defineProps<AppSettingsModalProps>()

const emit = defineEmits<{
  close: []
  continue: []
}>()

const syncOptions = ref('')
const appOwners = ref('')
const trustRelationship = ref('')
const trustPermission = ref('')

// Check if all required fields are filled
const isFormValid = computed(() => {
  return syncOptions.value !== '' && trustRelationship.value !== '' && trustPermission.value !== ''
})

const handleContinue = () => {
  if (!syncOptions.value || !trustRelationship.value || !trustPermission.value) {
    alert('Please fill in all required fields')
    return
  }
  emit('continue')
}

const handleBackdropClick = (e: MouseEvent) => {
  if (e.target === e.currentTarget) {
    emit('close')
  }
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      @click="handleBackdropClick"
    >
      <div class="bg-[#fcfcfd] content-stretch flex flex-col items-start pb-[24px] pt-0 px-px relative rounded-[20px] w-[510px] max-h-[90vh] overflow-y-auto">
        <div aria-hidden="true" class="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[20px] shadow-[0px_12px_16px_0px_rgba(81,88,112,0.08),0px_4px_6px_0px_rgba(142,172,208,0.1),0px_2px_2px_0px_rgba(181,201,225,0.04)]" />
        
        <!-- Header -->
        <div class="h-[48px] relative shrink-0 w-full">
          <div class="flex flex-row items-center size-full">
            <div class="content-stretch flex items-center justify-between px-[24px] py-0 relative size-full">
              <div class="relative shrink-0 w-[298.5px]">
                <div class="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative w-full">
                  <div class="bg-[#e3e8ef] content-stretch flex items-center justify-center px-[8px] py-[2px] relative rounded-[20px] shrink-0">
                    <p class="font-semibold leading-[18px] not-italic relative shrink-0 text-[#4b5565] text-[12px] text-center text-nowrap">Step 2 of 3</p>
                  </div>
                  <p class="font-bold leading-[20px] not-italic relative shrink-0 text-[#4b5565] text-[14px] text-nowrap">Connect App</p>
                </div>
              </div>
              <div
                class="relative shrink-0 size-[16px] cursor-pointer hover:opacity-70 transition-opacity"
                @click="emit('close')"
              >
                <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                  <g>
                    <path :d="svgPaths.p1162be00" fill="var(--fill-0, #9AA4B2)" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
        
        <div class="content-stretch flex items-center relative shrink-0 w-full px-[24px]">
          <div class="content-stretch flex flex-col gap-[40px] items-center relative shrink-0 w-full">
            <!-- App Info -->
            <div class="content-stretch flex flex-col gap-[25px] items-center relative shrink-0 w-full">
              <div class="h-[63px] relative shrink-0 w-[64px]">
                <div class="absolute inset-0 overflow-hidden pointer-events-none">
                  <img :alt="appName" class="absolute h-full left-[-37.92%] max-w-none top-0 w-[174.86%]" :src="appIcon" />
                </div>
              </div>
              <div class="content-stretch flex flex-col items-center relative shrink-0 text-center w-full">
                <p class="font-bold leading-[44px] not-italic relative shrink-0 text-[#4b5565] text-[36px] w-full">{{ appName }}</p>
                <p class="font-medium font-medium leading-[20px] relative shrink-0 text-[#9aa4b2] text-[14px] w-full" style="font-variation-settings: 'opsz' 14">
                  {{ appDescription }}
                </p>
              </div>
            </div>

            <!-- Form Section -->
            <div class="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full">
              <p class="font-semibold leading-[24px] not-italic relative shrink-0 text-[#4b5565] text-[16px] text-center text-nowrap">Configure App Settings</p>
              
              <div class="content-stretch flex flex-col items-center relative shrink-0 w-full">
                <div class="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
                  <!-- Sync Options -->
                  <div class="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
                    <div class="content-stretch flex font-medium gap-[8px] items-start relative shrink-0 text-nowrap w-full">
                      <p class="font-medium leading-[18px] relative shrink-0 text-[#4b5565] text-[12px]" style="font-variation-settings: 'opsz' 14">
                        Sync Options
                      </p>
                      <p class="font-['Inter:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#e02424] text-[16px]">*</p>
                    </div>
                    <div class="bg-white min-h-[34px] relative rounded-[8px] shrink-0 w-full">
                      <div aria-hidden="true" class="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[8px]" />
                      <div class="flex flex-col justify-center min-h-[inherit] size-full">
                        <div class="content-stretch flex flex-col items-start justify-center min-h-[inherit] px-[12px] py-[4px] relative w-full">
                          <div class="content-stretch flex items-center relative shrink-0 w-full">
                            <select
                              v-model="syncOptions"
                              class="basis-0 flex flex-col font-medium font-medium grow h-full justify-center leading-[20px] min-h-px min-w-px relative shrink-0 text-[#9aa4b2] text-[14px] bg-transparent border-0 outline-none appearance-none w-full cursor-pointer"
                              style="font-variation-settings: 'opsz' 14"
                            >
                              <option value=""></option>
                              <option value="option1">Option 1</option>
                              <option value="option2">Option 2</option>
                              <option value="option3">Option 3</option>
                            </select>
                            <div class="relative shrink-0 size-[18px]">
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

                  <!-- App Owners -->
                  <div class="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
                    <div class="content-stretch flex font-medium gap-[8px] items-start relative shrink-0 text-nowrap w-full">
                      <p class="font-medium leading-[18px] relative shrink-0 text-[#4b5565] text-[12px]" style="font-variation-settings: 'opsz' 14">
                        App Owners
                      </p>
                    </div>
                    <div class="bg-white min-h-[34px] relative rounded-[8px] shrink-0 w-full">
                      <div aria-hidden="true" class="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[8px]" />
                      <div class="flex flex-col justify-center min-h-[inherit] size-full">
                        <div class="content-stretch flex flex-col items-start justify-center min-h-[inherit] px-[12px] py-[4px] relative w-full">
                          <div class="content-stretch flex items-center relative shrink-0 w-full">
                            <select
                              v-model="appOwners"
                              class="basis-0 flex flex-col font-medium font-medium grow h-full justify-center leading-[20px] min-h-px min-w-px relative shrink-0 text-[#9aa4b2] text-[14px] bg-transparent border-0 outline-none appearance-none w-full cursor-pointer"
                              style="font-variation-settings: 'opsz' 14"
                            >
                              <option value=""></option>
                              <option value="option1">Option 1</option>
                              <option value="option2">Option 2</option>
                              <option value="option3">Option 3</option>
                            </select>
                            <div class="relative shrink-0 size-[18px]">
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

                  <!-- Trust Relationship -->
                  <div class="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
                    <div class="content-stretch flex font-medium gap-[8px] items-start relative shrink-0 text-nowrap w-full">
                      <p class="font-medium leading-[18px] relative shrink-0 text-[#4b5565] text-[12px]" style="font-variation-settings: 'opsz' 14">
                        Trust Relationship
                      </p>
                      <p class="font-['Inter:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#e02424] text-[16px]">*</p>
                    </div>
                    <div class="bg-white min-h-[34px] relative rounded-[8px] shrink-0 w-full">
                      <div aria-hidden="true" class="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[8px]" />
                      <div class="flex flex-col justify-center min-h-[inherit] size-full">
                        <div class="content-stretch flex flex-col items-start justify-center min-h-[inherit] px-[12px] py-[4px] relative w-full">
                          <div class="content-stretch flex items-center relative shrink-0 w-full">
                            <select
                              v-model="trustRelationship"
                              class="basis-0 flex flex-col font-medium font-medium grow h-full justify-center leading-[20px] min-h-px min-w-px relative shrink-0 text-[#9aa4b2] text-[14px] bg-transparent border-0 outline-none appearance-none w-full cursor-pointer"
                              style="font-variation-settings: 'opsz' 14"
                            >
                              <option value=""></option>
                              <option value="option1">Option 1</option>
                              <option value="option2">Option 2</option>
                              <option value="option3">Option 3</option>
                            </select>
                            <div class="relative shrink-0 size-[18px]">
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

                  <!-- Trust Permission -->
                  <div class="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
                    <div class="content-stretch flex font-medium gap-[8px] items-start relative shrink-0 text-nowrap w-full">
                      <p class="font-medium leading-[18px] relative shrink-0 text-[#4b5565] text-[12px]" style="font-variation-settings: 'opsz' 14">
                        Trust Permission
                      </p>
                      <p class="font-['Inter:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#e02424] text-[16px]">*</p>
                    </div>
                    <div class="bg-white min-h-[34px] relative rounded-[8px] shrink-0 w-full">
                      <div aria-hidden="true" class="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[8px]" />
                      <div class="flex flex-col justify-center min-h-[inherit] size-full">
                        <div class="content-stretch flex flex-col items-start justify-center min-h-[inherit] px-[12px] py-[4px] relative w-full">
                          <div class="content-stretch flex items-center relative shrink-0 w-full">
                            <select
                              v-model="trustPermission"
                              class="basis-0 flex flex-col font-medium font-medium grow h-full justify-center leading-[20px] min-h-px min-w-px relative shrink-0 text-[#9aa4b2] text-[14px] bg-transparent border-0 outline-none appearance-none w-full cursor-pointer"
                              style="font-variation-settings: 'opsz' 14"
                            >
                              <option value=""></option>
                              <option value="option1">Option 1</option>
                              <option value="option2">Option 2</option>
                              <option value="option3">Option 3</option>
                            </select>
                            <div class="relative shrink-0 size-[18px]">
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
              </div>
            </div>

            <!-- Continue Button -->
            <div class="relative shrink-0 w-full">
              <div class="flex flex-col items-center justify-center size-full">
                <div class="content-stretch flex flex-col items-center justify-center px-[74px] py-0 relative w-full">
                  <button
                    @click="handleContinue"
                    :disabled="!isFormValid"
                    :class="[
                      'relative rounded-[8px] shrink-0 w-full transition-colors',
                      isFormValid 
                        ? 'bg-[#1570ef] cursor-pointer hover:bg-[#1570ef]/90' 
                        : 'bg-[#f8fafc] cursor-not-allowed'
                    ]"
                  >
                    <div class="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                      <div class="content-stretch flex gap-[6px] items-center justify-center px-[16px] py-[10px] relative w-full">
                        <div class="content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0">
                          <p
                            :class="[
                              'font-[\'DM_Sans:Semibold\',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-nowrap',
                              isFormValid ? 'text-white' : 'text-[#cdd5df]'
                            ]"
                          >
                            Continue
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
  </Teleport>
</template>
