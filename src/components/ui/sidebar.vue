<template>
  <aside
    :class="cn(
      'flex h-full flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-300',
      sidebarState === 'collapsed' ? 'w-12' : 'w-64',
      props.class
    )"
    :data-state="sidebarState"
  >
    <slot />
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/lib/utils'
import { useSidebar } from '@/composables/useSidebar'

interface Props {
  collapsible?: 'icon' | 'none'
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  collapsible: 'none'
})

const sidebar = useSidebar()
const sidebarState = computed(() => sidebar.state)
</script>
