<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-start justify-between">
      <div>
        <h1 class="text-3xl font-bold text-foreground">ภาพรวมแดชบอร์ด</h1>
        <p class="text-muted-foreground mt-1">
          การวิเคราะห์การจองและการเข้าร่วมแบบเรียลไทม์
        </p>
      </div>
      <div class="flex items-center gap-4">
        <div class="flex items-center gap-2">
          <div class="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span class="text-sm text-muted-foreground">อัปเดตล่าสุด: {{ currentTime }}</span>
        </div>
        <Button variant="outline" size="sm">
          <RefreshCw class="h-4 w-4 mr-2" />
          สด
        </Button>
        <Button variant="outline" size="sm">
          รีเฟรช
        </Button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card
        v-for="(stat, index) in stats"
        :key="index"
        class="shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1"
      >
        <CardHeader class="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle class="text-sm font-medium text-muted-foreground">
            {{ stat.title }}
          </CardTitle>
          <div class="p-2 rounded-lg bg-primary/10">
            <component :is="stat.icon" class="h-4 w-4 text-primary" />
          </div>
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold">{{ stat.value }}</div>
          <div class="flex items-center gap-1 mt-1">
            <span
              :class="[
                'text-xs font-medium',
                stat.changeType === 'up' ? 'text-success' :
                stat.changeType === 'down' ? 'text-destructive' :
                'text-muted-foreground'
              ]"
            >
              {{ stat.change }}
            </span>
            <span class="text-xs text-muted-foreground">
              {{ stat.description }}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- Charts -->
    <div class="grid gap-4 md:grid-cols-2">
      <!-- Bar Chart -->
      <Card class="shadow-sm hover:shadow-md transition-shadow">
        <CardHeader>
          <div class="flex flex-col gap-4">
            <div>
              <CardTitle>สถานะการจองตามช่วงเวลา</CardTitle>
              <CardDescription>การกระจายสถานะแบบเรียลไทม์ในแต่ละช่วงเวลา</CardDescription>
            </div>
            <select
              v-model="selectedSlot"
              class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option
                v-for="option in slotOptions"
                :key="option"
                :value="option"
              >
                {{ option }}
              </option>
            </select>
          </div>
        </CardHeader>
        <CardContent>
          <div class="space-y-4">
            <div class="h-[240px] rounded-xl border border-dashed border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10 p-6">
              <div class="flex items-center justify-between mb-4">
                <span class="text-sm font-semibold text-foreground">{{ selectedSlot }}</span>
                <span class="text-xs text-muted-foreground">อัปเดต: {{ currentTime }}</span>
              </div>
              <div class="flex h-[170px] items-end justify-center gap-8">
                <div
                  v-for="category in barCategories"
                  :key="category.key"
                  class="flex flex-col items-center gap-2 flex-1 max-w-[80px]"
                >
                  <div
                    class="w-full h-[140px] flex items-end justify-center rounded-md bg-muted/50"
                  >
                    <div
                      class="w-full rounded-md transition-all duration-300"
                      :style="{
                        height: `${category.height}%`,
                        backgroundColor: category.color
                      }"
                    ></div>
                  </div>
                  <span class="text-xs font-semibold text-foreground">{{ category.value }}</span>
                  <span class="text-xs text-muted-foreground text-center">{{ category.label }}</span>
                </div>
              </div>
            </div>

            <div class="grid gap-3 md:grid-cols-3">
              <div class="rounded-lg border border-border bg-card p-4 shadow-sm">
                <p class="text-xs text-muted-foreground">การจองทั้งหมด</p>
                <p class="mt-2 text-lg font-semibold text-foreground">{{ slotSummary.totalBookings }}</p>
              </div>
              <div class="rounded-lg border border-border bg-card p-4 shadow-sm">
                <p class="text-xs text-muted-foreground">ความจุ</p>
                <p class="mt-2 text-lg font-semibold text-foreground">{{ slotSummary.capacity }}</p>
              </div>
              <div class="rounded-lg border border-border bg-card p-4 shadow-sm">
                <p class="text-xs text-muted-foreground">อัตราการใช้งาน</p>
                <p class="mt-2 text-lg font-semibold text-foreground">{{ slotSummary.utilization }}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <!-- Pie Chart -->
      <Card class="shadow-sm hover:shadow-md transition-shadow">
        <CardHeader>
          <CardTitle>การกระจายสถานะโดยรวม</CardTitle>
          <CardDescription>การแบ่งสถานะการจองของวันนี้</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex flex-col items-center gap-6">
            <div class="relative flex h-48 w-48 items-center justify-center">
              <div
                class="h-48 w-48 rounded-full shadow-inner"
                :style="{ background: donutGradient }"
              ></div>
              <div class="absolute h-24 w-24 rounded-full bg-background shadow-inner"></div>
            </div>

            <div class="grid grid-cols-3 gap-4 w-full">
              <div
                v-for="item in statusOverview"
                :key="item.name"
                class="flex items-center gap-2 rounded-md border border-border p-2"
              >
                <div class="h-3 w-3 rounded-full" :style="{ backgroundColor: item.color }"></div>
                <div class="flex flex-col">
                  <span class="text-xs font-semibold text-foreground">{{ item.label }}</span>
                  <span class="text-xs text-muted-foreground">{{ item.value }} รายการ</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { Users, Clock, TrendingUp, TrendingDown, RefreshCw, BarChart3 } from 'lucide-vue-next'
import Card from '@/components/ui/card.vue'
import CardHeader from '@/components/ui/card-header.vue'
import CardTitle from '@/components/ui/card-title.vue'
import CardDescription from '@/components/ui/card-description.vue'
import CardContent from '@/components/ui/card-content.vue'
import Button from '@/components/ui/button.vue'

const currentTime = ref('')

const updateTime = () => {
  currentTime.value = new Date().toLocaleTimeString('th-TH', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

let interval: number

onMounted(() => {
  updateTime()
  interval = setInterval(updateTime, 1000) as unknown as number
})

onUnmounted(() => {
  if (interval) {
    clearInterval(interval)
  }
})

const stats = [
  {
    title: 'การจองทั้งหมด',
    value: '3',
    change: '+N/A%',
    changeType: 'up',
    description: 'จากเมื่อวาน',
    icon: Users,
  },
  {
    title: 'อัตราการใช้งาน',
    value: '66.7%',
    change: '+N/A%',
    changeType: 'up',
    description: 'จากเมื่อวาน',
    icon: TrendingUp,
  },
  {
    title: 'ช่วงเวลาที่เปิดใช้งาน',
    value: '5',
    change: 'Breakfast',
    changeType: 'neutral',
    description: 'จุดสูงสุด:',
    icon: Clock,
  },
  {
    title: 'อัตราการไม่มาตามนัด',
    value: '33.33%',
    change: '+N/A%',
    changeType: 'down',
    description: 'จากเมื่อวาน',
    icon: TrendingDown,
  },
]

const timeSlotSummary = [
  {
    name: 'Breakfast',
    booked: 0,
    walkIn: 0,
    waiting: 0,
    noShow: 2,
    capacity: 130,
    statusLevel: 'high',
    statusText: 'ความต้องการสูง'
  },
  {
    name: 'Power Lunch',
    booked: 24,
    walkIn: 8,
    waiting: 5,
    noShow: 2,
    capacity: 140,
    statusLevel: 'medium',
    statusText: 'สมดุล'
  },
  {
    name: 'Dinner 1',
    booked: 22,
    walkIn: 4,
    waiting: 3,
    noShow: 3,
    capacity: 150,
    statusLevel: 'medium',
    statusText: 'ควรติดตาม'
  },
  {
    name: 'Dinner 2',
    booked: 18,
    walkIn: 5,
    waiting: 4,
    noShow: 2,
    capacity: 150,
    statusLevel: 'low',
    statusText: 'มีช่องว่าง'
  }
]

const statusOverview = [
  { name: 'booked', value: 58, label: 'จองแล้ว', color: '#1D4ED8' },
  { name: 'walkin', value: 14, label: 'เดินเข้ามา', color: '#10B981' },
  { name: 'noshow', value: 6, label: 'ไม่มาตามนัด', color: '#EF4444' }
]

const timeView = ref<'slot' | 'daily'>('slot')
const slotOptions = timeSlotSummary.map(slot => slot.name)
const selectedSlot = ref(slotOptions[0])

const currentSlot = computed(() => timeSlotSummary.find(slot => slot.name === selectedSlot.value) ?? timeSlotSummary[0])

const maxValue = computed(() => {
  const values = [currentSlot.value.booked, currentSlot.value.walkIn, currentSlot.value.waiting, currentSlot.value.noShow]
  return Math.max(...values, 1)
})

const barCategories = computed(() => [
  {
    key: 'booked',
    label: 'จองแล้ว',
    value: currentSlot.value.booked,
    color: '#1D4ED8',
    height: (currentSlot.value.booked / maxValue.value) * 100
  },
  {
    key: 'walkIn',
    label: 'เดินเข้ามา',
    value: currentSlot.value.walkIn,
    color: '#10B981',
    height: (currentSlot.value.walkIn / maxValue.value) * 100
  },
  {
    key: 'waiting',
    label: 'รอการเช็คอิน',
    value: currentSlot.value.waiting,
    color: '#F59E0B',
    height: (currentSlot.value.waiting / maxValue.value) * 100
  },
  {
    key: 'noShow',
    label: 'ไม่มาตามนัด',
    value: currentSlot.value.noShow,
    color: '#EF4444',
    height: (currentSlot.value.noShow / maxValue.value) * 100
  }
])

const slotSummary = computed(() => {
  const totalBookings = currentSlot.value.booked + currentSlot.value.walkIn
  const capacity = currentSlot.value.capacity
  const utilization = capacity > 0 ? `${((totalBookings / capacity) * 100).toFixed(1)}%` : '0%'

  return {
    totalBookings,
    capacity,
    utilization
  }
})

const donutGradient = computed(() => {
  const total = statusOverview.reduce((sum, item) => sum + item.value, 0)
  if (total === 0) {
    return '#F3F4F6'
  }
  let current = 0
  const segments = statusOverview.map(item => {
    const start = current / total * 100
    current += item.value
    const end = current / total * 100
    return `${item.color} ${start}% ${end}%`
  })
  return `conic-gradient(${segments.join(', ')})`
})
</script>
