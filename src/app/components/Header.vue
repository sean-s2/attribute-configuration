<script setup lang="ts">
import { computed } from 'vue'
import svgPaths from '../../imports/svg-o00vin2vtk'

interface BreadcrumbItem {
  label: string
  active?: boolean
  onClick?: () => void
}

interface Props {
  currentStep?: string
}

const props = withDefaults(defineProps<Props>(), {
  currentStep: 'marketplace'
})

const emit = defineEmits<{
  navigateToMarketplace: []
  navigateToCredentials: []
}>()

const breadcrumbItems = computed<BreadcrumbItem[]>(() => {
  const isMarketplace = props.currentStep === 'marketplace'
  const isInConfigFlow = ['credentials-landing', 'app-settings-landing', 'app-settings-success', 'user-settings-landing', 'credentials', 'credentials-form', 'testing', 'error', 'success'].includes(props.currentStep)
  
  return [
    { 
      label: 'Applications', 
      active: isMarketplace,
      onClick: !isMarketplace ? () => emit('navigateToMarketplace') : undefined
    },
    { 
      label: 'Configure Connected Apps', 
      active: isInConfigFlow,
      onClick: isMarketplace ? undefined : (isInConfigFlow ? undefined : () => emit('navigateToCredentials'))
    }
  ]
})
</script>

<template>
  <div class="bg-white h-[80px] relative shadow-[0px_2px_6px_0px_rgba(81,88,112,0.08),0px_4px_5.8px_0px_rgba(181,201,225,0.06)] shrink-0 w-full">
    <div class="flex flex-row items-center size-full">
      <div class="content-stretch flex items-center justify-between p-[24px] relative size-full">
        <!-- Breadcrumbs -->
        <div class="content-stretch flex items-center relative shrink-0">
          <div class="content-stretch flex gap-[4px] items-center relative shrink-0">
            <!-- Home Icon -->
            <div class="relative shrink-0 size-[20px]">
              <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                <path :d="svgPaths.p12dcda00" stroke="#9AA4B2" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.66667" />
              </svg>
            </div>
            <!-- Angle Right -->
            <div class="relative shrink-0 size-[16px]">
              <path :d="svgPaths.p163280" fill="#9AA4B2" />
            </div>
            <!-- Breadcrumb Items -->
              <div
                v-for="(item, index) in breadcrumbItems"
                :key="index"
                class="content-stretch flex gap-[4px] items-center"
              >
              <!-- Chevron Right (for items after first) -->
              <div v-if="index > 0" class="relative shrink-0 size-[16px]">
                <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                  <path d="M6 12L10 8L6 4" stroke="#D5D7DA" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.33333" />
                </svg>
              </div>
              <div
                class="content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[6px] shrink-0"
                :class="{ 'bg-[#fafcff]': item.active, 'cursor-pointer hover:bg-[#f8fafc]': item.onClick && !item.active }"
                @click="item.onClick?.()"
              >
                <p
                  style="font-family: var(--font-dm-sans); font-size: var(--text-sm); font-weight: var(--font-weight-semibold); line-height: 20px"
                  :style="{ color: item.active ? '#1570ef' : '#717680' }"
                >
                  {{ item.label }}
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Right Section -->
        <div class="content-stretch flex flex-col gap-[4px] items-end relative shrink-0 w-[287px]">
          <div class="content-stretch flex gap-[12px] h-[32px] items-center justify-end relative shrink-0 w-full">
            <!-- Comment Question Icon -->
            <div class="content-stretch flex gap-[8px] h-full items-center relative shrink-0">
              <div class="relative shrink-0 size-[20px]">
                <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                  <path :d="svgPaths.p2265bd00" fill="#9AA4B2" />
                </svg>
              </div>
            </div>
            <!-- User Section -->
            <div class="content-stretch flex gap-[8px] h-full items-center relative shrink-0">
              <div class="content-stretch flex gap-[4px] items-center relative shrink-0" style="font-family: var(--font-dm-sans); font-size: var(--text-xs); font-weight: var(--font-weight-semibold); line-height: 18px; color: #9aa4b2">
                <p class="relative shrink-0">Welcome</p>
                <p class="relative shrink-0">[User Name]</p>
              </div>
              <div class="content-stretch flex items-center relative shrink-0">
                <!-- Avatar -->
                <div class="content-stretch flex flex-col items-center justify-center relative rounded-[999px] shrink-0 size-[32px]" style="background-image: linear-gradient(142.117deg, rgb(246, 118, 153) 14.532%, rgb(36, 151, 255) 85.707%)">
                  <div class="flex flex-col justify-center leading-[0] relative shrink-0 text-center" style="font-family: var(--font-inter); font-size: var(--text-xs); font-weight: var(--font-weight-semibold); color: #f9fafb">
                    <p class="leading-[12px]">CS</p>
                  </div>
                </div>
                <!-- Angle Down -->
                <div class="flex flex-row items-center self-stretch">
                  <div class="content-stretch flex h-full items-center relative shrink-0">
                    <div class="relative shrink-0 size-[20px]">
                      <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.33073 5.38023">
                        <path :d="svgPaths.p358e8480" fill="#9AA4B2" />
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
</template>
