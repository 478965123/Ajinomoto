<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-foreground">จัดการสาขา</h1>
        <p class="text-muted-foreground mt-1">
          จัดการข้อมูลสาขาทั้งหมด
        </p>
      </div>
      <Button variant="default">
        <Plus class="mr-2 h-4 w-4" />
        เพิ่มสาขาใหม่
      </Button>
    </div>

    <div class="grid gap-4 md:grid-cols-4">
      <Card class="shadow-sm hover:shadow-md transition-all duration-200">
        <CardHeader class="pb-2">
          <CardDescription>สาขาทั้งหมด</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <Building class="h-5 w-5 text-primary" />
            <div class="text-2xl font-bold">8</div>
          </div>
        </CardContent>
      </Card>

      <Card class="shadow-sm hover:shadow-md transition-all duration-200">
        <CardHeader class="pb-2">
          <CardDescription>เปิดให้บริการ</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <div class="h-2 w-2 rounded-full bg-success animate-pulse"></div>
            <div class="text-2xl font-bold">7</div>
          </div>
        </CardContent>
      </Card>

      <Card class="shadow-sm hover:shadow-md transition-all duration-200">
        <CardHeader class="pb-2">
          <CardDescription>ปิดชั่วคราว</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <div class="h-2 w-2 rounded-full bg-warning"></div>
            <div class="text-2xl font-bold">1</div>
          </div>
        </CardContent>
      </Card>

      <Card class="shadow-sm hover:shadow-md transition-all duration-200">
        <CardHeader class="pb-2">
          <CardDescription>พนักงานทั้งหมด</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <Users class="h-5 w-5 text-primary" />
            <div class="text-2xl font-bold">156</div>
          </div>
        </CardContent>
      </Card>
    </div>

    <Card class="shadow-sm">
      <CardHeader>
        <CardTitle>รายชื่อสาขา</CardTitle>
        <CardDescription>แสดงสาขาทั้งหมดในระบบ</CardDescription>
      </CardHeader>
      <CardContent>
        <div class="flex items-center justify-center h-64 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border-2 border-dashed border-border">
          <div class="text-center">
            <Building class="h-16 w-16 text-primary/40 mx-auto mb-2" />
            <p class="text-muted-foreground text-sm font-medium">
              รายการสาขา
            </p>
            <p class="text-muted-foreground text-xs mt-1">
              จัดการข้อมูลและสถานะสาขา
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { Building, Users, Plus } from 'lucide-vue-next'
import Card from '@/components/ui/card.vue'
import CardHeader from '@/components/ui/card-header.vue'
import CardTitle from '@/components/ui/card-title.vue'
import CardDescription from '@/components/ui/card-description.vue'
import CardContent from '@/components/ui/card-content.vue'
import Button from '@/components/ui/button.vue'
</script>
