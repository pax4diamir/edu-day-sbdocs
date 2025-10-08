<script setup lang="ts">

const props = defineProps<{
  icon?: string
}>()
</script>

<template>
  <ul class="space-y-2 my-4">
    <slot />
  </ul>
</template>
