<script setup lang="ts">
interface CredentialField {
  name: string
  label: string
  type: 'text' | 'password'
  placeholder: string
  helpText?: string
}

interface CredentialsFormProps {
  appName: string
  appIcon: string
  fields: CredentialField[]
  isLoading?: boolean
}

const props = withDefaults(defineProps<CredentialsFormProps>(), {
  isLoading: false
})

const emit = defineEmits<{
  submit: [values: Record<string, string>]
  cancel: []
}>()

import { ref } from 'vue'

const values = ref<Record<string, string>>(
  props.fields.reduce((acc, field) => ({ ...acc, [field.name]: '' }), {})
)

const handleSubmit = (e: Event) => {
  e.preventDefault()
  emit('submit', values.value)
}
</script>

<template>
  <div class="bg-white rounded-[12px] border border-solid border-[#eef2f6] p-[32px] max-w-[600px] mx-auto">
    <div class="flex flex-col gap-[24px]">
      <!-- App Header -->
      <div class="flex items-center gap-[16px]">
        <div class="relative shrink-0 size-[64px] flex items-center justify-center bg-[#f8fafc] rounded-[12px]">
          <img :src="appIcon" :alt="appName" class="size-[48px] object-contain" />
        </div>
        <div>
          <h3
            style="font-family: var(--font-dm-sans); font-size: var(--text-lg); font-weight: var(--font-weight-semibold); line-height: 28px; color: #4b5565"
          >
            {{ appName }}
          </h3>
          <p
            style="font-family: var(--font-dm-sans); font-size: var(--text-sm); font-weight: var(--font-weight-regular); line-height: 20px; color: #9aa4b2"
          >
            Enter your credentials to connect
          </p>
        </div>
      </div>

      <!-- Form -->
      <form @submit="handleSubmit" class="flex flex-col gap-[20px]">
        <div v-for="field in fields" :key="field.name" class="flex flex-col gap-[8px]">
          <label
            :for="field.name"
            style="font-family: var(--font-dm-sans); font-size: var(--text-sm); font-weight: var(--font-weight-semibold); line-height: 20px; color: #4b5565"
          >
            {{ field.label }}
          </label>
          <input
            :type="field.type"
            :id="field.name"
            v-model="values[field.name]"
            :placeholder="field.placeholder"
            class="bg-white border border-solid border-[#dde6f1] rounded-[6px] px-[12px] py-[10px] outline-none focus:border-[#1570ef] focus:ring-2 focus:ring-[#1570ef] focus:ring-opacity-20 transition-all"
            style="font-family: var(--font-dm-sans); font-size: var(--text-base); font-weight: var(--font-weight-regular); line-height: 24px; color: #4b5565"
          />
          <p
            v-if="field.helpText"
            style="font-family: var(--font-dm-sans); font-size: var(--text-xs); font-weight: var(--font-weight-regular); line-height: 16px; color: #9aa4b2"
          >
            {{ field.helpText }}
          </p>
        </div>

        <!-- Actions -->
        <div class="flex gap-[12px] justify-end mt-[8px]">
          <button
            type="button"
            @click="emit('cancel')"
            class="bg-white content-stretch flex items-center justify-center px-[20px] py-[10px] relative rounded-[6px] border border-solid border-[#dde6f1] hover:bg-[#f8fafc] transition-colors"
            style="font-family: var(--font-dm-sans); font-size: var(--text-base); font-weight: var(--font-weight-semibold); line-height: 24px; color: #4b5565"
          >
            Cancel
          </button>
          <button
            type="submit"
            :disabled="isLoading"
            class="bg-[#1570ef] content-stretch flex items-center justify-center px-[20px] py-[10px] relative rounded-[6px] hover:bg-[#1161d5] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            style="font-family: var(--font-dm-sans); font-size: var(--text-base); font-weight: var(--font-weight-semibold); line-height: 24px; color: white"
          >
            {{ isLoading ? 'Testing Connection...' : 'Test & Save Credentials' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
