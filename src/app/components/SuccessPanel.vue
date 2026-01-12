<script setup lang="ts">
interface SuccessPanelProps {
  appName: string
  appIcon: string
}

defineProps<SuccessPanelProps>()

const emit = defineEmits<{
  continue: []
  viewSettings: []
}>()
</script>

<template>
  <div class="bg-white rounded-[12px] border border-solid border-[#eef2f6] p-[32px] max-w-[600px] mx-auto">
    <div class="flex flex-col gap-[24px] items-center text-center">
      <!-- Success Icon -->
      <div class="relative size-[80px] flex items-center justify-center bg-[#ecfdf3] rounded-full">
        <svg class="size-[40px]" fill="none" viewBox="0 0 24 24">
          <path
            d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
            stroke="#17b26a"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>

      <!-- Success Message -->
      <div class="flex flex-col gap-[8px] items-center">
        <h3
          style="font-family: var(--font-dm-sans); font-size: var(--text-lg); font-weight: var(--font-weight-semibold); line-height: 28px; color: #4b5565"
        >
          Connection Successful!
        </h3>
        <p
          style="font-family: var(--font-dm-sans); font-size: var(--text-base); font-weight: var(--font-weight-regular); line-height: 24px; color: #9aa4b2"
        >
          Your credentials have been verified and saved successfully.
        </p>
      </div>

      <!-- App Info -->
      <div class="bg-[#f8fafc] rounded-[8px] p-[20px] w-full">
        <div class="flex items-center gap-[12px]">
          <div class="relative shrink-0 size-[48px] flex items-center justify-center bg-white rounded-[8px]">
            <img :src="appIcon" :alt="appName" class="size-[36px] object-contain" />
          </div>
          <div class="flex-1 text-left">
            <p
              class="mb-[2px]"
              style="font-family: var(--font-dm-sans); font-size: var(--text-base); font-weight: var(--font-weight-semibold); line-height: 24px; color: #4b5565"
            >
              {{ appName }}
            </p>
            <p
              style="font-family: var(--font-dm-sans); font-size: var(--text-sm); font-weight: var(--font-weight-regular); line-height: 20px; color: #17b26a"
            >
              Connected
            </p>
          </div>
          <div class="relative shrink-0 size-[24px] flex items-center justify-center bg-[#ecfdf3] rounded-full">
            <svg class="size-[14px]" fill="none" viewBox="0 0 14 14">
              <path
                d="M4 7L6 9L10 5"
                stroke="#17b26a"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      <!-- Next Steps -->
      <div class="w-full text-left">
        <p
          class="mb-[12px]"
          style="font-family: var(--font-dm-sans); font-size: var(--text-sm); font-weight: var(--font-weight-semibold); line-height: 20px; color: #4b5565"
        >
          Next Steps
        </p>
        <ul class="list-none space-y-[8px]">
          <li class="flex items-start gap-[12px]">
            <div class="relative shrink-0 size-[20px] flex items-center justify-center bg-[#eef2f6] rounded-full mt-[2px]">
              <p
                style="font-family: var(--font-dm-sans); font-size: 11px; font-weight: var(--font-weight-semibold); color: #9aa4b2"
              >
                1
              </p>
            </div>
            <p
              class="flex-1"
              style="font-family: var(--font-dm-sans); font-size: var(--text-sm); font-weight: var(--font-weight-regular); line-height: 20px; color: #4b5565"
            >
              Configure app settings and permissions
            </p>
          </li>
          <li class="flex items-start gap-[12px]">
            <div class="relative shrink-0 size-[20px] flex items-center justify-center bg-[#eef2f6] rounded-full mt-[2px]">
              <p
                style="font-family: var(--font-dm-sans); font-size: 11px; font-weight: var(--font-weight-semibold); color: #9aa4b2"
              >
                2
              </p>
            </div>
            <p
              class="flex-1"
              style="font-family: var(--font-dm-sans); font-size: var(--text-sm); font-weight: var(--font-weight-regular); line-height: 20px; color: #4b5565"
            >
              Set up user access and visibility
            </p>
          </li>
        </ul>
      </div>

      <!-- Actions -->
      <div class="flex gap-[12px] w-full">
        <button
          @click="emit('viewSettings')"
          class="flex-1 bg-white content-stretch flex items-center justify-center px-[20px] py-[10px] relative rounded-[6px] border border-solid border-[#dde6f1] hover:bg-[#f8fafc] transition-colors"
          style="font-family: var(--font-dm-sans); font-size: var(--text-base); font-weight: var(--font-weight-semibold); line-height: 24px; color: #4b5565"
        >
          View Settings
        </button>
        <button
          @click="emit('continue')"
          class="flex-1 bg-[#1570ef] content-stretch flex items-center justify-center px-[20px] py-[10px] relative rounded-[6px] hover:bg-[#1161d5] transition-colors"
          style="font-family: var(--font-dm-sans); font-size: var(--text-base); font-weight: var(--font-weight-semibold); line-height: 24px; color: white"
        >
          Continue Setup
        </button>
      </div>
    </div>
  </div>
</template>
