<template>
  <Sidebar collapsible="icon">
    <SidebarContent>
      <!-- Logo Section -->
      <div class="p-4 border-b border-sidebar-border">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <BarChart3 class="w-5 h-5 text-primary-foreground" />
          </div>
          <div v-if="!isCollapsed" class="flex flex-col">
            <span class="text-sm font-semibold text-sidebar-foreground">
              แดชบอร์ด
            </span>
            <span class="text-xs text-muted-foreground">ผู้ดูแลระบบ</span>
          </div>
        </div>
      </div>

      <!-- Menu Items -->
      <SidebarGroup>
        <SidebarGroupLabel>เมนูหลัก</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="item in menuItems" :key="item.title">
              <RouterLink
                :to="item.url"
                v-slot="{ isActive, navigate }"
                custom
              >
                <a
                  :href="item.url"
                  @click="navigate"
                  :class="[
                    'flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors',
                    isActive
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
                      : 'hover:bg-sidebar-accent/50'
                  ]"
                >
                  <component :is="item.icon" class="h-4 w-4" />
                  <span>{{ item.title }}</span>
                </a>
              </RouterLink>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>

    <!-- Logout Button in Footer -->
    <SidebarFooter class="border-t border-sidebar-border">
      <div class="p-2">
        <Button
          variant="ghost"
          class="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
          @click="handleLogout"
        >
          <LogOut class="h-4 w-4" />
          <span v-if="!isCollapsed" class="ml-2">ออกจากระบบ</span>
        </Button>
      </div>
    </SidebarFooter>
  </Sidebar>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import {
  LayoutDashboard,
  Calendar,
  Users,
  UtensilsCrossed,
  Clock,
  Shield,
  MessageSquare,
  FileText,
  LogOut,
  BarChart3,
} from 'lucide-vue-next'
import { useSidebar } from '@/composables/useSidebar'
import { useToast } from '@/composables/useToast'
import Sidebar from '@/components/ui/sidebar.vue'
import SidebarContent from '@/components/ui/sidebar-content.vue'
import SidebarGroup from '@/components/ui/sidebar-group.vue'
import SidebarGroupContent from '@/components/ui/sidebar-group-content.vue'
import SidebarGroupLabel from '@/components/ui/sidebar-group-label.vue'
import SidebarMenu from '@/components/ui/sidebar-menu.vue'
import SidebarMenuButton from '@/components/ui/sidebar-menu-button.vue'
import SidebarMenuItem from '@/components/ui/sidebar-menu-item.vue'
import SidebarFooter from '@/components/ui/sidebar-footer.vue'
import Button from '@/components/ui/button.vue'

const menuItems = [
  {
    title: 'แดชบอร์ด',
    url: '/overview',
    icon: LayoutDashboard,
  },
  {
    title: 'ช่วงเวลาและวันหยุด',
    url: '/time-slots',
    icon: Clock,
  },
  {
    title: 'จัดการการจอง',
    url: '/bookings',
    icon: Calendar,
  },
  {
    title: 'จัดการเมนู',
    url: '/menu',
    icon: UtensilsCrossed,
  },
  {
    title: 'จัดการผู้ใช้งาน',
    url: '/users',
    icon: Users,
  },
  {
    title: 'จัดการรายชื่อลงทะเบียน',
    url: '/quality-list',
    icon: Shield,
  },
  {
    title: 'รีวิว',
    url: '/reviews',
    icon: MessageSquare,
  },
  {
    title: 'รายงาน',
    url: '/reports',
    icon: FileText,
  },
]

const sidebar = useSidebar()
const router = useRouter()
const { toast } = useToast()

const isCollapsed = computed(() => sidebar.state === 'collapsed')

const handleLogout = () => {
  toast({
    title: 'ออกจากระบบสำเร็จ',
    description: 'กำลังนำคุณกลับไปหน้าเข้าสู่ระบบ',
  })
  setTimeout(() => {
    router.push('/')
  }, 1000)
}
</script>
