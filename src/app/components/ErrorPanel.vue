<script setup lang="ts">
interface ErrorPanelProps {
  appName: string
  errorType: 'authentication' | 'authorization' | 'network' | 'invalid_credentials'
}

defineProps<ErrorPanelProps>()

const emit = defineEmits<{
  retry: []
  viewDocs: []
}>()

const errorDetails = {
  authentication: {
    title: 'Authentication Failed',
    message: 'We couldn\'t authenticate with your credentials. This usually means the API key or credentials are incorrect.',
    suggestions: [
      'Verify your API key is copied correctly with no extra spaces',
      'Check if your API key has expired or been revoked',
      'Ensure you\'re using the correct type of API key (some apps have multiple types)',
    ],
  },
  authorization: {
    title: 'Authorization Error',
    message: 'Your credentials are valid, but they don\'t have the necessary permissions.',
    suggestions: [
      'Verify your account has admin or API access permissions',
      'Check if your API key has the required scopes enabled',
      'Contact your administrator to grant the necessary permissions',
    ],
  },
  network: {
    title: 'Connection Failed',
    message: 'We couldn\'t establish a connection to the service.',
    suggestions: [
      'Check if the service is currently experiencing downtime',
      'Verify your network connection is stable',
      'Try again in a few moments',
    ],
  },
  invalid_credentials: {
    title: 'Invalid Credentials Format',
    message: 'The credentials provided don\'t match the expected format.',
    suggestions: [
      'Make sure you\'re entering the full API key, not a truncated version',
      'Check for any special characters that may have been copied incorrectly',
      'Refer to the documentation for the correct credential format',
    ],
  },
}
</script>

<template>
  <div class="bg-white rounded-[12px] border border-solid border-[#fef0ef] p-[32px] max-w-[700px] mx-auto">
    <div class="flex flex-col gap-[24px]">
      <!-- Error Header -->
      <div class="flex items-start gap-[16px]">
        <div class="relative shrink-0 size-[48px] flex items-center justify-center bg-[#fef0ef] rounded-[12px]">
          <svg class="size-[24px]" fill="none" viewBox="0 0 24 24">
            <path
              d="M12 8V12M12 16H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
              stroke="#F04438"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <div class="flex-1">
          <h3
            class="mb-[4px]"
            style="font-family: var(--font-dm-sans); font-size: var(--text-lg); font-weight: var(--font-weight-semibold); line-height: 28px; color: #4b5565"
          >
            {{ errorDetails[errorType].title }}
          </h3>
          <p
            style="font-family: var(--font-dm-sans); font-size: var(--text-base); font-weight: var(--font-weight-regular); line-height: 24px; color: #9aa4b2"
          >
            {{ errorDetails[errorType].message }}
          </p>
        </div>
      </div>

      <!-- App Context -->
      <div class="bg-[#f8fafc] rounded-[8px] p-[16px]">
        <p
          class="mb-[4px]"
          style="font-family: var(--font-dm-sans); font-size: var(--text-sm); font-weight: var(--font-weight-semibold); line-height: 20px; color: #4b5565"
        >
          Connection Details
        </p>
        <div class="flex items-center gap-[8px]">
          <p
            style="font-family: var(--font-dm-sans); font-size: var(--text-sm); font-weight: var(--font-weight-regular); line-height: 20px; color: #9aa4b2"
          >
            App:
          </p>
          <p
            style="font-family: var(--font-dm-sans); font-size: var(--text-sm); font-weight: var(--font-weight-semibold); line-height: 20px; color: #4b5565"
          >
            {{ appName }}
          </p>
        </div>
      </div>

      <!-- Troubleshooting Steps -->
      <div>
        <p
          class="mb-[12px]"
          style="font-family: var(--font-dm-sans); font-size: var(--text-sm); font-weight: var(--font-weight-semibold); line-height: 20px; color: #4b5565"
        >
          Troubleshooting Steps
        </p>
        <ul class="list-none space-y-[8px]">
          <li
            v-for="(suggestion, index) in errorDetails[errorType].suggestions"
            :key="index"
            class="flex items-start gap-[12px]"
          >
            <div class="relative shrink-0 size-[20px] flex items-center justify-center bg-[#eef2f6] rounded-full mt-[2px]">
              <p
                style="font-family: var(--font-dm-sans); font-size: 11px; font-weight: var(--font-weight-semibold); color: #9aa4b2"
              >
                {{ index + 1 }}
              </p>
            </div>
            <p
              class="flex-1"
              style="font-family: var(--font-dm-sans); font-size: var(--text-sm); font-weight: var(--font-weight-regular); line-height: 20px; color: #4b5565"
            >
              {{ suggestion }}
            </p>
          </li>
        </ul>
      </div>

      <!-- Actions -->
      <div class="flex gap-[12px] justify-end pt-[8px] border-t border-solid border-[#eef2f6]">
        <button
          @click="emit('viewDocs')"
          class="bg-white content-stretch flex items-center justify-center px-[20px] py-[10px] relative rounded-[6px] border border-solid border-[#dde6f1] hover:bg-[#f8fafc] transition-colors"
          style="font-family: var(--font-dm-sans); font-size: var(--text-base); font-weight: var(--font-weight-semibold); line-height: 24px; color: #4b5565"
        >
          View Documentation
        </button>
        <button
          @click="emit('retry')"
          class="bg-[#1570ef] content-stretch flex items-center justify-center px-[20px] py-[10px] relative rounded-[6px] hover:bg-[#1161d5] transition-colors"
          style="font-family: var(--font-dm-sans); font-size: var(--text-base); font-weight: var(--font-weight-semibold); line-height: 24px; color: white"
        >
          Try Again
        </button>
      </div>
    </div>
  </div>
</template>
