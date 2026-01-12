<script setup lang="ts">
import { ref } from 'vue'
import svgPaths from '../../imports/svg-vzvl0nf2j7'

interface UserSettingsModalProps {
  isOpen: boolean
  appName: string
  appIcon: string
  appDescription: string
}

defineProps<UserSettingsModalProps>()

const emit = defineEmits<{
  close: []
  continue: []
}>()

const allowAutoAccountCreation = ref(false)
const issSSOProvider = ref(false)
const allowExternalIdentity = ref(false)

const handleContinue = () => {
  console.log('User Settings:', {
    allowAutoAccountCreation: allowAutoAccountCreation.value,
    issSSOProvider: issSSOProvider.value,
    allowExternalIdentity: allowExternalIdentity.value,
  })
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
      <div class="bg-[#fcfcfd] content-stretch flex flex-col items-start pb-[24px] pt-0 px-px relative rounded-[20px] w-full max-w-[580px] max-h-[90vh] overflow-y-auto">
        <div aria-hidden="true" class="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[20px] shadow-[0px_12px_16px_0px_rgba(81,88,112,0.08),0px_4px_6px_0px_rgba(142,172,208,0.1),0px_2px_2px_0px_rgba(181,201,225,0.04)]" />
        
        <!-- Header -->
        <div class="h-[48px] relative shrink-0 w-full">
          <div class="flex flex-row items-center size-full">
            <div class="content-stretch flex items-center justify-between px-[24px] py-0 relative size-full">
              <div class="relative shrink-0 w-[298.5px]">
                <div class="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative w-full">
                  <div class="bg-[#e3e8ef] content-stretch flex items-center justify-center px-[8px] py-[2px] relative rounded-[20px] shrink-0">
                    <p class="font-semibold leading-[18px] not-italic relative shrink-0 text-[#4b5565] text-[12px] text-center text-nowrap">Step 3 of 3</p>
                  </div>
                  <p class="font-bold leading-[20px] not-italic relative shrink-0 text-[#4b5565] text-[14px] text-nowrap">Connect App</p>
                </div>
              </div>
              <div class="relative shrink-0 size-[16px] cursor-pointer" @click="emit('close')">
                <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                  <g>
                    <path :d="svgPaths.p1162be00" fill="var(--fill-0, #9AA4B2)" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <!-- Content -->
        <div class="content-stretch flex items-center relative shrink-0 w-full px-[35px]">
          <div class="content-stretch flex flex-col gap-[40px] items-center relative shrink-0 w-[510px]">
            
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
            <div class="content-stretch flex flex-col gap-[24px] items-center relative shrink-0">
              <p class="font-semibold leading-[24px] not-italic relative shrink-0 text-[#4b5565] text-[16px] text-center text-nowrap">Configure User Settings</p>
              
              <div class="content-stretch flex flex-col items-center relative shrink-0">
                <div class="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-[364px]">
                  
                  <!-- Toggle 1: Allow automatic account creation -->
                  <div class="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                    <div class="content-stretch flex h-[20px] items-center justify-between relative shrink-0 w-full">
                      <p class="font-medium font-medium leading-[20px] relative shrink-0 text-[#4b5565] text-[14px] text-nowrap" style="font-variation-settings: 'opsz' 14">
                        Allow automatic account creation
                      </p>
                      <!-- Toggle Switch -->
                      <button
                        type="button"
                        @click="allowAutoAccountCreation = !allowAutoAccountCreation"
                        class="h-[20px] relative shrink-0 w-[36px] transition-colors"
                      >
                        <div class="absolute inset-0">
                          <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 20">
                            <g>
                              <g clip-path="url(#clip0_toggle1)">
                                <path
                                  :d="svgPaths.p33ace500"
                                  :fill="allowAutoAccountCreation ? '#1570ef' : '#E3E8EF'"
                                  class="transition-colors"
                                />
                                <g filter="url(#filter0_dd_toggle1)">
                                  <circle
                                    :cx="allowAutoAccountCreation ? '26' : '10'"
                                    cy="10"
                                    fill="white"
                                    r="8"
                                    class="transition-all"
                                  />
                                </g>
                              </g>
                            </g>
                            <defs>
                              <filter color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" height="34" id="filter0_dd_toggle1" width="34" :x="allowAutoAccountCreation ? '9' : '-7'" y="-3">
                                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                                <feOffset dy="2" />
                                <feGaussianBlur stdDeviation="2" />
                                <feColorMatrix type="matrix" values="0 0 0 0 0.709804 0 0 0 0 0.788235 0 0 0 0 0.882353 0 0 0 0.1 0" />
                                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_7_3995" />
                                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                                <feMorphology in="SourceAlpha" operator="dilate" radius="1" result="effect2_dropShadow_7_3995" />
                                <feOffset dy="4" />
                                <feGaussianBlur stdDeviation="4" />
                                <feColorMatrix type="matrix" values="0 0 0 0 0.317647 0 0 0 0 0.345098 0 0 0 0 0.439216 0 0 0 0.1 0" />
                                <feBlend in2="effect1_dropShadow_7_3995" mode="normal" result="effect2_dropShadow_7_3995" />
                                <feBlend in="SourceGraphic" in2="effect2_dropShadow_7_3995" mode="normal" result="shape" />
                              </filter>
                              <clipPath id="clip0_toggle1">
                                <path :d="svgPaths.p33ace500" fill="white" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                      </button>
                    </div>
                    <div class="content-stretch flex h-[16px] items-start relative shrink-0 w-full">
                      <p class="basis-0 font-medium font-medium grow leading-[18px] min-h-px min-w-px relative shrink-0 text-[#9aa4b2] text-[12px]" style="font-variation-settings: 'opsz' 14">
                        This would happen through self-service portal
                      </p>
                    </div>
                  </div>

                  <!-- Divider -->
                  <div class="h-0 relative shrink-0 w-full">
                    <div class="absolute inset-[-1px_0_0_0]">
                      <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 364 1">
                        <line stroke="#DDE6F1" x2="364" y1="0.5" y2="0.5" />
                      </svg>
                    </div>
                  </div>

                  <!-- Toggle 2: SSO Provider -->
                  <div class="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                    <div class="content-stretch flex items-start justify-between relative shrink-0 w-full">
                      <p class="basis-0 font-medium font-medium grow leading-[20px] min-h-px min-w-px relative shrink-0 text-[#4b5565] text-[14px]" style="font-variation-settings: 'opsz' 14">
                        This application is the SSO provider for your organization
                      </p>
                      <button
                        type="button"
                        @click="issSSOProvider = !issSSOProvider"
                        class="h-[20px] relative shrink-0 w-[36px] transition-colors"
                      >
                        <div class="absolute inset-0">
                          <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 20">
                            <g>
                              <g clip-path="url(#clip0_toggle2)">
                                <path
                                  :d="svgPaths.p33ace500"
                                  :fill="issSSOProvider ? '#1570ef' : '#E3E8EF'"
                                  class="transition-colors"
                                />
                                <g filter="url(#filter0_dd_toggle2)">
                                  <circle
                                    :cx="issSSOProvider ? '26' : '10'"
                                    cy="10"
                                    fill="white"
                                    r="8"
                                    class="transition-all"
                                  />
                                </g>
                              </g>
                            </g>
                            <defs>
                              <filter color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" height="34" id="filter0_dd_toggle2" width="34" :x="issSSOProvider ? '9' : '-7'" y="-3">
                                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                                <feOffset dy="2" />
                                <feGaussianBlur stdDeviation="2" />
                                <feColorMatrix type="matrix" values="0 0 0 0 0.709804 0 0 0 0 0.788235 0 0 0 0 0.882353 0 0 0 0.1 0" />
                                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_7_3995" />
                                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                                <feMorphology in="SourceAlpha" operator="dilate" radius="1" result="effect2_dropShadow_7_3995" />
                                <feOffset dy="4" />
                                <feGaussianBlur stdDeviation="4" />
                                <feColorMatrix type="matrix" values="0 0 0 0 0.317647 0 0 0 0 0.345098 0 0 0 0 0.439216 0 0 0 0.1 0" />
                                <feBlend in2="effect1_dropShadow_7_3995" mode="normal" result="effect2_dropShadow_7_3995" />
                                <feBlend in="SourceGraphic" in2="effect2_dropShadow_7_3995" mode="normal" result="shape" />
                              </filter>
                              <clipPath id="clip0_toggle2">
                                <path :d="svgPaths.p33ace500" fill="white" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                      </button>
                    </div>
                    <div class="content-stretch flex h-[16px] items-start relative shrink-0 w-full">
                      <p class="basis-0 font-medium font-medium grow leading-[18px] min-h-px min-w-px relative shrink-0 text-[#9aa4b2] text-[12px]" style="font-variation-settings: 'opsz' 14">
                        Available for AAD and Okta
                      </p>
                    </div>
                  </div>

                  <!-- Divider -->
                  <div class="h-0 relative shrink-0 w-full">
                    <div class="absolute inset-[-1px_0_0_0]">
                      <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 364 1">
                        <line stroke="#DDE6F1" x2="364" y1="0.5" y2="0.5" />
                      </svg>
                    </div>
                  </div>

                  <!-- Toggle 3: External Identity Provider -->
                  <div class="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                    <div class="content-stretch flex items-start justify-between relative shrink-0 w-full">
                      <p class="basis-0 font-medium font-medium grow leading-[20px] min-h-px min-w-px relative shrink-0 text-[#4b5565] text-[14px]" style="font-variation-settings: 'opsz' 14">
                        Allow user login through external identity provider
                      </p>
                      <button
                        type="button"
                        @click="allowExternalIdentity = !allowExternalIdentity"
                        class="h-[20px] relative shrink-0 w-[36px] transition-colors"
                      >
                        <div class="absolute inset-0">
                          <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 20">
                            <g>
                              <g clip-path="url(#clip0_toggle3)">
                                <path
                                  :d="svgPaths.p33ace500"
                                  :fill="allowExternalIdentity ? '#1570ef' : '#E3E8EF'"
                                  class="transition-colors"
                                />
                                <g filter="url(#filter0_dd_toggle3)">
                                  <circle
                                    :cx="allowExternalIdentity ? '26' : '10'"
                                    cy="10"
                                    fill="white"
                                    r="8"
                                    class="transition-all"
                                  />
                                </g>
                              </g>
                            </g>
                            <defs>
                              <filter color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" height="34" id="filter0_dd_toggle3" width="34" :x="allowExternalIdentity ? '9' : '-7'" y="-3">
                                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                                <feOffset dy="2" />
                                <feGaussianBlur stdDeviation="2" />
                                <feColorMatrix type="matrix" values="0 0 0 0 0.709804 0 0 0 0 0.788235 0 0 0 0 0.882353 0 0 0 0.1 0" />
                                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_7_3995" />
                                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                                <feMorphology in="SourceAlpha" operator="dilate" radius="1" result="effect2_dropShadow_7_3995" />
                                <feOffset dy="4" />
                                <feGaussianBlur stdDeviation="4" />
                                <feColorMatrix type="matrix" values="0 0 0 0 0.317647 0 0 0 0 0.345098 0 0 0 0 0.439216 0 0 0 0.1 0" />
                                <feBlend in2="effect1_dropShadow_7_3995" mode="normal" result="effect2_dropShadow_7_3995" />
                                <feBlend in="SourceGraphic" in2="effect2_dropShadow_7_3995" mode="normal" result="shape" />
                              </filter>
                              <clipPath id="clip0_toggle3">
                                <path :d="svgPaths.p33ace500" fill="white" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                      </button>
                    </div>
                    <div class="content-stretch flex h-[16px] items-start relative shrink-0 w-full">
                      <p class="basis-0 font-medium font-medium grow leading-[18px] min-h-px min-w-px relative shrink-0 text-[#9aa4b2] text-[12px]" style="font-variation-settings: 'opsz' 14">
                        Okta, Azure SSO, etc...
                      </p>
                    </div>
                  </div>

                  <!-- Divider -->
                  <div class="h-0 relative shrink-0 w-full">
                    <div class="absolute inset-[-1px_0_0_0]">
                      <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 364 1">
                        <line stroke="#DDE6F1" x2="364" y1="0.5" y2="0.5" />
                      </svg>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            <!-- Button -->
            <div class="relative shrink-0 w-full">
              <div class="flex flex-col items-center justify-center size-full">
                <div class="content-stretch flex flex-col items-center justify-center px-[74px] py-0 relative w-full">
                  <button
                    @click="handleContinue"
                    class="bg-[#1570ef] relative rounded-[8px] shrink-0 w-full hover:bg-[#1570ef]/90 transition-colors cursor-pointer"
                  >
                    <div class="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                      <div class="content-stretch flex gap-[6px] items-center justify-center px-[16px] py-[10px] relative w-full">
                        <div class="content-stretch flex items-center justify-center px-[2px] py-0 relative shrink-0">
                          <p class="font-semibold leading-[24px] not-italic relative shrink-0 text-[16px] text-nowrap text-white">Continue</p>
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
