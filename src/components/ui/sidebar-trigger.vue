<template>
  <button
    type="button"
    @click="sidebar.toggleSidebar"
    :class="cn('inline-flex items-center justify-center rounded-md p-2 hover:bg-accent', props.class)"
  >
    <PanelLeft class="h-4 w-4" />
  </button>
</template>

<script setup lang="ts">
import { PanelLeft } from 'lucide-vue-next'
import { cn } from '@/lib/utils'
import { useSidebar } from '@/composables/useSidebar'

interface Props {
  class?: string
}

const props = defineProps<Props>()
const sidebar = useSidebar()
</script>
