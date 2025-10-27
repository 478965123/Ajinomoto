<template>
  <component
    :is="asChild ? 'div' : 'button'"
    :class="cn(
      'flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors',
      'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
      props.class
    )"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
import { cn } from '@/lib/utils'

interface Props {
  asChild?: boolean
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  asChild: false
})
</script>
