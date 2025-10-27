<template>
  <ul :class="cn('flex flex-col gap-1', props.class)">
    <slot />
  </ul>
</template>

<script setup lang="ts">
import { cn } from '@/lib/utils'

interface Props {
  class?: string
}

const props = defineProps<Props>()
</script>
