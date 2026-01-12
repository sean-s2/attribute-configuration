<script setup lang="ts">
interface AppCardProps {
  name: string
  description: string
  icon: string
  requiresApproval?: boolean
}

defineProps<AppCardProps>()

const emit = defineEmits<{
  connect: []
}>()
</script>

<template>
  <div class="bg-white relative rounded-[12px] shrink-0 border border-solid border-[#eef2f6] overflow-hidden">
    <div class="flex flex-col p-[24px] gap-[16px]">
      <div class="flex items-start gap-[12px]">
        <div class="relative shrink-0 size-[48px] flex items-center justify-center rounded-[8px]" style="box-sizing: content-box">
          <img :src="icon" :alt="name" class="size-[32px] object-contain" style="box-sizing: content-box" />
        </div>
        <div class="flex-1 min-w-0">
          <h3
            class="mb-[4px]"
            style="font-family: var(--font-dm-sans); font-size: var(--text-base); font-weight: var(--font-weight-semibold); line-height: 24px; color: #4b5565"
          >
            {{ name }}
          </h3>
          <p
            class="mb-[4px]"
            style="font-family: var(--font-dm-sans); font-size: var(--text-sm); font-weight: var(--font-weight-regular); line-height: 20px; color: #9aa4b2"
          >
            {{ description }}
          </p>
          <p
            v-if="requiresApproval"
            style="font-family: var(--font-dm-sans); font-size: var(--text-xs); font-weight: var(--font-weight-regular); line-height: 16px; color: #9aa4b2"
          >
            Requires Approval
          </p>
        </div>
      </div>
      <div class="flex justify-end">
        <button
          @click="emit('connect')"
          class="bg-white content-stretch flex items-center justify-center px-[16px] py-[8px] relative rounded-[6px] border border-solid border-[#dde6f1] hover:bg-[#f8fafc] transition-colors"
          style="font-family: var(--font-dm-sans); font-size: var(--text-sm); font-weight: var(--font-weight-semibold); line-height: 20px; color: #4b5565"
        >
          Connect
        </button>
      </div>
    </div>
  </div>
</template>
