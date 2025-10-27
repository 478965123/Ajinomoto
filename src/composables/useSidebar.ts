import { ref, computed, provide, inject, type InjectionKey } from 'vue'

export type SidebarState = 'expanded' | 'collapsed'

export interface SidebarContext {
  state: SidebarState
  open: boolean
  setOpen: (open: boolean) => void
  toggleSidebar: () => void
  isMobile: boolean
}

const SidebarKey: InjectionKey<SidebarContext> = Symbol('sidebar')

export function provideSidebar(defaultOpen = true) {
  const open = ref(defaultOpen)
  const isMobile = ref(false)

  const state = computed<SidebarState>(() => open.value ? 'expanded' : 'collapsed')

  const setOpen = (value: boolean) => {
    open.value = value
  }

  const toggleSidebar = () => {
    open.value = !open.value
  }

  const context: SidebarContext = {
    get state() { return state.value },
    get open() { return open.value },
    setOpen,
    toggleSidebar,
    get isMobile() { return isMobile.value }
  }

  provide(SidebarKey, context)

  return context
}

export function useSidebar() {
  const context = inject(SidebarKey)
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider')
  }
  return context
}
