<template>
  <div :class="cn('flex min-h-screen', props.class)">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { cn } from '@/lib/utils'
import { provideSidebar } from '@/composables/useSidebar'

interface Props {
  defaultOpen?: boolean
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  defaultOpen: true
})

// Provide sidebar context immediately, not in onMounted
provideSidebar(props.defaultOpen)
</script>
