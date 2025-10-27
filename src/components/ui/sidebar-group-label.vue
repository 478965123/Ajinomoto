<template>
  <div :class="cn('px-4 py-2 text-xs font-medium text-muted-foreground', props.class)">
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
