<template>
  <li :class="cn('flex', props.class)">
    <slot />
  </li>
</template>

<script setup lang="ts">
import { cn } from '@/lib/utils'

interface Props {
  class?: string
}

const props = defineProps<Props>()
</script>
