<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-3xl font-bold text-foreground">ตั้งค่า</h1>
      <p class="text-muted-foreground mt-1">
        จัดการการตั้งค่าระบบและบัญชีผู้ใช้
      </p>
    </div>

    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card class="shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer">
        <CardContent class="pt-6">
          <div class="flex flex-col items-center text-center space-y-2">
            <div class="p-3 rounded-full bg-primary/10">
              <User class="h-6 w-6 text-primary" />
            </div>
            <h3 class="font-semibold">โปรไฟล์</h3>
            <p class="text-sm text-muted-foreground">
              จัดการข้อมูลส่วนตัวของคุณ
            </p>
          </div>
        </CardContent>
      </Card>

      <Card class="shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer">
        <CardContent class="pt-6">
          <div class="flex flex-col items-center text-center space-y-2">
            <div class="p-3 rounded-full bg-primary/10">
              <Settings class="h-6 w-6 text-primary" />
            </div>
            <h3 class="font-semibold">ตั้งค่าทั่วไป</h3>
            <p class="text-sm text-muted-foreground">
              กำหนดค่าระบบและการแจ้งเตือน
            </p>
          </div>
        </CardContent>
      </Card>

      <Card class="shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer">
        <CardContent class="pt-6">
          <div class="flex flex-col items-center text-center space-y-2">
            <div class="p-3 rounded-full bg-primary/10">
              <Lock class="h-6 w-6 text-primary" />
            </div>
            <h3 class="font-semibold">ความปลอดภัย</h3>
            <p class="text-sm text-muted-foreground">
              รหัสผ่านและการยืนยันตัวตน
            </p>
          </div>
        </CardContent>
      </Card>

      <Card class="shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer">
        <CardContent class="pt-6">
          <div class="flex flex-col items-center text-center space-y-2">
            <div class="p-3 rounded-full bg-primary/10">
              <Bell class="h-6 w-6 text-primary" />
            </div>
            <h3 class="font-semibold">การแจ้งเตือน</h3>
            <p class="text-sm text-muted-foreground">
              กำหนดการแจ้งเตือนและอีเมล
            </p>
          </div>
        </CardContent>
      </Card>

      <Card class="shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer">
        <CardContent class="pt-6">
          <div class="flex flex-col items-center text-center space-y-2">
            <div class="p-3 rounded-full bg-primary/10">
              <Palette class="h-6 w-6 text-primary" />
            </div>
            <h3 class="font-semibold">ธีม</h3>
            <p class="text-sm text-muted-foreground">
              เปลี่ยนรูปแบบและสีของระบบ
            </p>
          </div>
        </CardContent>
      </Card>

      <Card class="shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer">
        <CardContent class="pt-6">
          <div class="flex flex-col items-center text-center space-y-2">
            <div class="p-3 rounded-full bg-primary/10">
              <Database class="h-6 w-6 text-primary" />
            </div>
            <h3 class="font-semibold">ข้อมูลและการสำรองข้อมูล</h3>
            <p class="text-sm text-muted-foreground">
              จัดการข้อมูลและสำรองข้อมูล
            </p>
          </div>
        </CardContent>
      </Card>
    </div>

    <Card class="shadow-sm">
      <CardHeader>
        <CardTitle>ข้อมูลระบบ</CardTitle>
        <CardDescription>รายละเอียดเวอร์ชันและสถานะระบบ</CardDescription>
      </CardHeader>
      <CardContent>
        <div class="space-y-2 text-sm">
          <div class="flex justify-between">
            <span class="text-muted-foreground">เวอร์ชัน</span>
            <span class="font-medium">v1.0.0</span>
          </div>
          <div class="flex justify-between">
            <span class="text-muted-foreground">สถานะระบบ</span>
            <span class="flex items-center gap-2">
              <div class="h-2 w-2 rounded-full bg-success animate-pulse"></div>
              <span class="font-medium text-success">ทำงานปกติ</span>
            </span>
          </div>
          <div class="flex justify-between">
            <span class="text-muted-foreground">อัปเดตล่าสุด</span>
            <span class="font-medium">21 ต.ค. 2568</span>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { User, Settings, Lock, Bell, Palette, Database } from 'lucide-vue-next'
import Card from '@/components/ui/card.vue'
import CardHeader from '@/components/ui/card-header.vue'
import CardTitle from '@/components/ui/card-title.vue'
import CardDescription from '@/components/ui/card-description.vue'
import CardContent from '@/components/ui/card-content.vue'
</script>
