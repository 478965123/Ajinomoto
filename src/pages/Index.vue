<template>
  <div class="min-h-screen flex items-center justify-center bg-background p-4">
    <div class="w-full max-w-md space-y-6">
      <!-- Header with Icon -->
      <div class="text-center space-y-2">
        <div class="flex justify-center">
          <div class="w-14 h-14 bg-primary rounded-xl flex items-center justify-center">
            <BarChart3 class="w-8 h-8 text-primary-foreground" />
          </div>
        </div>
        <h1 class="text-2xl font-bold text-foreground">
          แดชบอร์ดผู้ดูแลระบบ
        </h1>
        <p class="text-sm text-muted-foreground">
          ระบบจัดการการจองอาหาร
        </p>
      </div>

      <!-- Login Card -->
      <Card class="shadow-lg">
        <CardHeader class="space-y-1">
          <CardTitle class="text-lg font-semibold">
            เข้าสู่ระบบผู้ดูแล
          </CardTitle>
          <CardDescription>
            เข้าสู่ระบบเพื่อเข้าถึงแดชบอร์ด
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form @submit.prevent="handleLogin" class="space-y-4">
            <div class="space-y-2">
              <Label for="email">ที่อยู่อีเมล</Label>
              <div class="relative">
                <Mail class="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@company.com"
                  v-model="email"
                  class="pl-10"
                  required
                />
              </div>
            </div>

            <div class="space-y-2">
              <Label for="password">รหัสผ่าน</Label>
              <div class="relative">
                <Lock class="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="ใส่รหัสผ่านของคุณ"
                  v-model="password"
                  class="pl-10"
                  required
                />
              </div>
            </div>

            <Button type="submit" class="w-full">
              เข้าสู่ระบบ
            </Button>
          </form>
        </CardContent>
      </Card>

      <!-- Info Alert -->
      <Alert class="bg-info border-info-foreground/20">
        <Info class="h-4 w-4 text-info-foreground" />
        <AlertDescription class="text-sm text-info-foreground">
          <p class="font-medium mb-1">
            ต้องมีสิทธิ์ผู้ดูแลระบบเพื่อใช้แดชบอร์ด
          </p>
          <p class="text-xs opacity-90">
            <strong>ข้อมูลเข้าสู่ระบบเริ่มต้น:</strong>
          </p>
          <p class="text-xs opacity-90 mt-1">
            อีเมล: admin@aji-winning-meal.com
          </p>
          <p class="text-xs opacity-90">
            รหัสผ่าน: admin123
          </p>
        </AlertDescription>
      </Alert>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { BarChart3, Mail, Lock, Info } from 'lucide-vue-next'
import { useToast } from '@/composables/useToast'
import Button from '@/components/ui/button.vue'
import Input from '@/components/ui/input.vue'
import Label from '@/components/ui/label.vue'
import Card from '@/components/ui/card.vue'
import CardHeader from '@/components/ui/card-header.vue'
import CardTitle from '@/components/ui/card-title.vue'
import CardDescription from '@/components/ui/card-description.vue'
import CardContent from '@/components/ui/card-content.vue'
import Alert from '@/components/ui/alert.vue'
import AlertDescription from '@/components/ui/alert-description.vue'

const email = ref('')
const password = ref('')
const router = useRouter()
const { toast } = useToast()

const handleLogin = () => {
  if (email.value === 'admin@aji-winning-meal.com' && password.value === 'admin123') {
    toast({
      title: 'เข้าสู่ระบบสำเร็จ',
      description: 'ยินดีต้อนรับเข้าสู่แดชบอร์ดผู้ดูแลระบบ',
    })
    setTimeout(() => {
      router.push('/overview')
    }, 1000)
  } else {
    toast({
      title: 'เข้าสู่ระบบไม่สำเร็จ',
      description: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง',
      variant: 'destructive',
    })
  }
}
</script>
