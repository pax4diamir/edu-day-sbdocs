<script setup lang="ts">
import { useClipboard } from '@vueuse/core'

const route = useRoute()
const toast = useToast()
const { copy, copied } = useClipboard()
const isCopying = ref(false)

async function copyPage() {
  isCopying.value = true
  copy(await $fetch<string>(`/raw${route.path}.md`))
  isCopying.value = false
}
</script>

<template>
  <UButton label="Copy page" :icon="copied ? 'i-lucide-copy-check' : 'i-lucide-copy'" color="neutral" variant="outline"
    :loading="isCopying" :ui="{
      leadingIcon: [copied ? 'text-primary' : 'text-neutral', 'size-3.5']
    }" @click="copyPage" />
</template>
