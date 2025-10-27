<template>
  <div :class="cn('relative w-full rounded-lg border p-4', props.class)" role="alert">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { cn } from '@/lib/utils'

interface Props {
  class?: string
}

const props = defineProps<Props>()
</script>
