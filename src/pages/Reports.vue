<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-foreground">รายงานและการวิเคราะห์</h1>
        <p class="text-muted-foreground mt-1">
          รายงานเกี่ยวคุณภาพและการวิเคราะห์ข้อมูล
        </p>
      </div>
      <button
        @click="exportReport"
        class="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-input bg-background hover:bg-accent transition-colors"
      >
        <Download class="h-4 w-4" />
        ส่งออกรายงาน
      </button>
    </div>

    <!-- Report Settings Card -->
    <Card>
      <CardHeader>
        <div class="flex items-center gap-2">
          <CardTitle>การตั้งค่ารายงาน</CardTitle>
          <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-success/10 text-success">
            ข้อมูลล่า
          </span>
        </div>
        <CardDescription>ปรับแต่งพารามิเตอร์และตัวกรองรายงานของคุณ</CardDescription>
      </CardHeader>
      <CardContent class="space-y-6">
        <!-- Report Types -->
        <div>
          <h3 class="text-sm font-medium mb-3">ประเภทรายงาน</h3>
          <div class="grid gap-3 md:grid-cols-4">
            <button
              v-for="type in reportTypes"
              :key="type.id"
              @click="selectedReportType = type.id"
              :class="[
                'flex items-center gap-3 px-4 py-3 rounded-lg border text-left transition-all',
                selectedReportType === type.id
                  ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                  : 'bg-background border-input hover:bg-accent'
              ]"
            >
              <component :is="type.icon" class="h-5 w-5 flex-shrink-0" />
              <span class="text-sm font-medium">{{ type.label }}</span>
            </button>
          </div>
        </div>

        <!-- Date Range -->
        <div>
          <h3 class="text-sm font-medium mb-3">ช่วงวันที่</h3>
          <div class="flex items-center gap-2">
            <Input
              v-model="dateRange.start"
              type="date"
              class="flex-1"
            />
            <span class="text-muted-foreground">-</span>
            <Input
              v-model="dateRange.end"
              type="date"
              class="flex-1"
            />
            <button
              class="p-2 hover:bg-accent rounded-md transition-colors"
              title="เลือกช่วงวันที่"
            >
              <Calendar class="h-5 w-5" />
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { FileText, Clock, Users, BarChart3, Download, Calendar } from 'lucide-vue-next'
import Card from '@/components/ui/card.vue'
import CardHeader from '@/components/ui/card-header.vue'
import CardTitle from '@/components/ui/card-title.vue'
import CardDescription from '@/components/ui/card-description.vue'
import CardContent from '@/components/ui/card-content.vue'
import Input from '@/components/ui/input.vue'
import { useToast } from '@/composables/useToast'

const { toast } = useToast()

// Report types
const reportTypes = [
  {
    id: 'booking-summary',
    label: 'รายงานสรุปการจอง',
    icon: FileText,
    description: 'สรุปยอดการจองและการใช้บริการทั้งหมด'
  },
  {
    id: 'booking-details',
    label: 'รายงานรายละเอียดจองเวลา',
    icon: Clock,
    description: 'รายละเอียดการจองเวลาแต่ละรายการ'
  },
  {
    id: 'new-users',
    label: 'รายงานผู้ใช้ใหม่วันนี้',
    icon: Users,
    description: 'รายชื่อผู้ใช้ใหม่ที่ลงทะเบียนวันนี้'
  },
  {
    id: 'service-usage',
    label: 'รายงานสรุปการใช้บริการ',
    icon: BarChart3,
    description: 'สรุปการใช้บริการทั้งหมดในระบบ'
  }
]

const selectedReportType = ref('booking-summary')

// Date range
const dateRange = ref({
  start: '2025-10-24',
  end: '2025-10-30'
})

// Export function
const exportReport = () => {
  toast({
    title: 'กำลังส่งออกรายงาน',
    description: 'กำลังเตรียมไฟล์รายงานสำหรับดาวน์โหลด...'
  })
}
</script>
