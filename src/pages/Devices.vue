<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-foreground">จัดการอุปกรณ์</h1>
        <p class="text-muted-foreground mt-1">
          จัดการอุปกรณ์และเครื่องมือในระบบ
        </p>
      </div>
      <Button variant="default">
        <Plus class="mr-2 h-4 w-4" />
        เพิ่มอุปกรณ์
      </Button>
    </div>

    <div class="grid gap-4 md:grid-cols-4">
      <Card class="shadow-sm hover:shadow-md transition-all duration-200">
        <CardHeader class="pb-2">
          <CardDescription>อุปกรณ์ทั้งหมด</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <Monitor class="h-5 w-5 text-primary" />
            <div class="text-2xl font-bold">24</div>
          </div>
        </CardContent>
      </Card>

      <Card class="shadow-sm hover:shadow-md transition-all duration-200">
        <CardHeader class="pb-2">
          <CardDescription>ออนไลน์</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <div class="h-2 w-2 rounded-full bg-success animate-pulse"></div>
            <div class="text-2xl font-bold">22</div>
          </div>
        </CardContent>
      </Card>

      <Card class="shadow-sm hover:shadow-md transition-all duration-200">
        <CardHeader class="pb-2">
          <CardDescription>ออฟไลน์</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <div class="h-2 w-2 rounded-full bg-destructive"></div>
            <div class="text-2xl font-bold">2</div>
          </div>
        </CardContent>
      </Card>

      <Card class="shadow-sm hover:shadow-md transition-all duration-200">
        <CardHeader class="pb-2">
          <CardDescription>ต้องบำรุงรักษา</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <AlertCircle class="h-5 w-5 text-warning" />
            <div class="text-2xl font-bold">1</div>
          </div>
        </CardContent>
      </Card>
    </div>

    <Card class="shadow-sm">
      <CardHeader>
        <CardTitle>รายการอุปกรณ์</CardTitle>
        <CardDescription>แสดงอุปกรณ์ทั้งหมดในระบบ</CardDescription>
      </CardHeader>
      <CardContent>
        <div class="flex items-center justify-center h-64 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border-2 border-dashed border-border">
          <div class="text-center">
            <Monitor class="h-16 w-16 text-primary/40 mx-auto mb-2" />
            <p class="text-muted-foreground text-sm font-medium">
              รายการอุปกรณ์
            </p>
            <p class="text-muted-foreground text-xs mt-1">
              จัดการและติดตามสถานะอุปกรณ์
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { Monitor, AlertCircle, Plus } from 'lucide-vue-next'
import Card from '@/components/ui/card.vue'
import CardHeader from '@/components/ui/card-header.vue'
import CardTitle from '@/components/ui/card-title.vue'
import CardDescription from '@/components/ui/card-description.vue'
import CardContent from '@/components/ui/card-content.vue'
import Button from '@/components/ui/button.vue'
</script>
