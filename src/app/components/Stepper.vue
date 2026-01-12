<script setup lang="ts">
interface Step {
  number: number
  label: string
  active?: boolean
  completed?: boolean
}

interface StepperProps {
  steps: Step[]
}

defineProps<StepperProps>()
</script>

<template>
  <div class="content-stretch flex flex-col h-[70px] items-start p-[4px] relative shrink-0 w-full">
    <div class="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <div class="absolute h-0 left-[136px] top-[19px] right-[136px]">
        <div class="absolute inset-[-1px_0_0_0]">
          <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1024 1">
            <line stroke="#CDD5DF" stroke-dasharray="4 4" x1="0" x2="100%" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div
        v-for="step in steps"
        :key="step.number"
        class="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[302px]"
      >
        <!-- Badge -->
        <div
          v-if="step.completed"
          class="bg-[#b2ddff] content-stretch flex items-center justify-center px-[18px] py-[3.6px] relative rounded-[144px] shrink-0 size-[36px]"
        >
          <div class="relative shrink-0 size-[24px]">
            <div class="absolute inset-[25.14%_16.67%]">
              <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 11.9314">
                <g>
                  <path d="M5.44049 11.9314C5.22286 11.9314 5.00526 11.8537 4.83474 11.6976L0.232653 7.49326C-0.0775511 7.21254 -0.0775511 6.75608 0.232653 6.47545L1.25474 5.54322C1.56495 5.26258 2.06474 5.26258 2.37495 5.54322L5.44049 8.33429L13.625 0.732955C13.9352 0.452318 14.435 0.452318 14.7453 0.732955L15.7673 1.66518C16.0776 1.9459 16.0776 2.40236 15.7673 2.68299L6.04632 11.6976C5.87579 11.8537 5.65819 11.9314 5.44049 11.9314Z" fill="white" />
                </g>
              </svg>
            </div>
          </div>
        </div>
        <div
          v-else
          class="content-stretch flex items-center justify-center px-[18px] py-[3.6px] relative rounded-[144px] shrink-0 size-[36px]"
          :style="{ backgroundColor: step.active ? '#1570ef' : '#cdd5df' }"
        >
          <p
            class="relative shrink-0 text-center text-nowrap text-white"
            style="font-family: var(--font-dm-sans); font-size: 21.6px; font-weight: var(--font-weight-semibold); line-height: 32.4px"
          >
            {{ step.number }}
          </p>
        </div>
        <p
          class="min-w-full relative shrink-0 text-center w-[min-content]"
          style="font-family: var(--font-dm-sans); font-size: var(--text-xs); font-weight: var(--font-weight-semibold); line-height: 18px; color: #9aa4b2"
        >
          {{ step.label }}
        </p>
      </div>
    </div>
  </div>
</template>
