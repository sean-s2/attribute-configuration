<script setup lang="ts">
interface PageHeaderProps {
  title: string
  description: string
}

defineProps<PageHeaderProps>()
</script>

<template>
  <div class="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
    <div class="content-center flex flex-wrap gap-[20px_16px] items-center relative shrink-0 w-full">
      <div class="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-[320px] relative shrink-0">
        <h1
          class="min-w-full relative shrink-0 w-[min-content]"
          style="font-family: var(--font-dm-sans); font-size: var(--text-xl); font-weight: 700; line-height: 44px; color: #4b5565"
        >
          {{ title }}
        </h1>
        <div class="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
          <p
            style="font-family: var(--font-dm-sans); font-size: var(--text-base); font-weight: var(--font-weight-regular); line-height: 24px; color: #9aa4b2"
          >
            {{ description }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
