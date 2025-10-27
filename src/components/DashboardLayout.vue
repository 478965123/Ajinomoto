<template>
  <SidebarProvider>
    <div class="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <div class="flex-1 flex flex-col">
        <!-- Header -->
        <header class="h-14 border-b border-border bg-card flex items-center px-6 gap-4">
          <SidebarTrigger />
          <h2 class="text-sm font-medium text-muted-foreground">
            ระบบจัดการการจองอาหาร
          </h2>
        </header>

        <!-- Main Content -->
        <main class="flex-1 p-6 overflow-auto">
          <RouterView />
        </main>
      </div>
    </div>
  </SidebarProvider>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import SidebarProvider from '@/components/ui/sidebar-provider.vue'
import SidebarTrigger from '@/components/ui/sidebar-trigger.vue'
import AppSidebar from '@/components/AppSidebar.vue'
</script>
