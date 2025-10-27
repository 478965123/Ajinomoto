<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-foreground">รีวิว</h1>
        <p class="text-muted-foreground mt-1">
          จัดการรีวิวและความคิดเห็นจากลูกค้า
        </p>
      </div>
    </div>

    <div class="grid gap-4 md:grid-cols-3">
      <Card class="shadow-sm hover:shadow-md transition-all duration-200">
        <CardHeader class="pb-2">
          <CardDescription>รีวิวทั้งหมด</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <MessageSquare class="h-5 w-5 text-primary" />
            <div class="text-2xl font-bold">{{ totalReviews }}</div>
          </div>
        </CardContent>
      </Card>

      <Card class="shadow-sm hover:shadow-md transition-all duration-200">
        <CardHeader class="pb-2">
          <CardDescription>คะแนนเฉลี่ย</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <Star class="h-5 w-5 text-warning fill-warning" />
            <div class="text-2xl font-bold">{{ averageRating.toFixed(1) }}</div>
          </div>
          <p class="text-xs text-muted-foreground mt-1">จาก 5 ดาว</p>
        </CardContent>
      </Card>

      <Card class="shadow-sm hover:shadow-md transition-all duration-200">
        <CardHeader class="pb-2">
          <CardDescription>รีวิวใหม่</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <MessageSquare class="h-5 w-5 text-success" />
            <div class="text-2xl font-bold">{{ newReviewsToday }}</div>
          </div>
          <p class="text-xs text-muted-foreground mt-1">วันนี้</p>
        </CardContent>
      </Card>
    </div>

    <Card class="shadow-sm">
      <CardHeader>
        <CardTitle>รายการรีวิว</CardTitle>
        <CardDescription>แสดงรีวิวและความคิดเห็นทั้งหมด</CardDescription>
      </CardHeader>
      <CardContent>
        <div class="relative overflow-x-auto">
          <table v-if="reviews.length" class="w-full text-sm text-left">
            <thead class="text-xs uppercase bg-muted">
              <tr>
                <th scope="col" class="px-6 py-3">ชื่อ - นามสกุล</th>
                <th scope="col" class="px-6 py-3">รอบอาหาร</th>
                <th scope="col" class="px-6 py-3">วันที่ใช้บริการ</th>
                <th scope="col" class="px-6 py-3">ดาว (คะแนน)</th>
                <th scope="col" class="px-6 py-3">ประเภท</th>
                <th scope="col" class="px-6 py-3">ความคิดเห็น</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="review in reviews"
                :key="review.id"
                class="border-b bg-background hover:bg-muted/40 transition-colors"
              >
                <td class="px-6 py-4 font-medium text-foreground">
                  {{ review.firstName }} {{ review.lastName }}
                </td>
                <td class="px-6 py-4 text-muted-foreground">
                  {{ review.mealRound }}
                </td>
                <td class="px-6 py-4 text-muted-foreground">
                  {{ formatDate(review.serviceDate) }}
                </td>
                <td class="px-6 py-4">
                  <div class="flex items-center gap-1">
                    <component
                      v-for="i in 5"
                      :key="`${review.id}-star-${i}`"
                      :is="resolveStarComponent(review.rating, i)"
                      class="h-4 w-4 transition-colors"
                      :class="resolveStarColorClass(review.rating, i)"
                      :fill="resolveStarFill(review.rating, i)"
                      :stroke="resolveStarStroke(review.rating, i)"
                    />
                    <span class="ml-2 text-xs text-muted-foreground">
                      {{ review.rating.toFixed(1) }}
                    </span>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <span
                    :class="[
                      'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium',
                      review.type === 'Walk-in'
                        ? 'bg-success/10 text-success'
                        : 'bg-primary/10 text-primary'
                    ]"
                  >
                    {{ review.type }}
                  </span>
                </td>
                <td class="px-6 py-4 text-muted-foreground">
                  {{ review.comment }}
                </td>
              </tr>
            </tbody>
          </table>

          <div
            v-else
            class="flex items-center justify-center h-64 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border-2 border-dashed border-border"
          >
            <div class="text-center">
              <MessageSquare class="h-16 w-16 text-primary/40 mx-auto mb-2" />
              <p class="text-muted-foreground text-sm font-medium">
                รายการรีวิว
              </p>
              <p class="text-muted-foreground text-xs mt-1">
                อ่านและตอบกลับรีวิวจากลูกค้า
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { MessageSquare, Star, StarHalf } from 'lucide-vue-next'
import Card from '@/components/ui/card.vue'
import CardHeader from '@/components/ui/card-header.vue'
import CardTitle from '@/components/ui/card-title.vue'
import CardDescription from '@/components/ui/card-description.vue'
import CardContent from '@/components/ui/card-content.vue'

interface ReviewEntry {
  id: string
  firstName: string
  lastName: string
  mealRound: string
  serviceDate: string
  rating: number
  type: 'Walk-in' | 'Booked'
  comment: string
  responded: boolean
}

const todayIso = new Date().toISOString().split('T')[0]

const reviews = ref<ReviewEntry[]>([
  {
    id: 'REV001',
    firstName: 'บุญมี',
    lastName: 'ตั้งธรรม',
    mealRound: 'เช้า',
    serviceDate: todayIso,
    rating: 5,
    type: 'Walk-in',
    comment: 'อาหารอร่อยและบริการดีมาก',
    responded: true
  },
  {
    id: 'REV002',
    firstName: 'ศศิธร',
    lastName: 'วัฒนะชัย',
    mealRound: 'กลางวัน',
    serviceDate: '2025-10-21',
    rating: 4,
    type: 'Booked',
    comment: 'บรรยากาศดี แต่อาหารออกช้าหน่อย',
    responded: false
  },
  {
    id: 'REV003',
    firstName: 'สมชาย',
    lastName: 'มีศรี',
    mealRound: 'เย็น',
    serviceDate: '2025-10-22',
    rating: 4.5,
    type: 'Walk-in',
    comment: 'ชอบเมนูพิเศษรอบเย็นมากครับ',
    responded: true
  },
  {
    id: 'REV004',
    firstName: 'จิราภา',
    lastName: 'บุญญา',
    mealRound: 'เย็น',
    serviceDate: '2025-10-22',
    rating: 3.5,
    type: 'Booked',
    comment: 'แนะนำให้เพิ่มทางเลือกสำหรับคนแพ้อาหาร',
    responded: false
  }
])

const totalReviews = computed(() => reviews.value.length)

const averageRating = computed(() => {
  if (!reviews.value.length) return 0
  const sum = reviews.value.reduce((acc, review) => acc + review.rating, 0)
  return sum / reviews.value.length
})

const newReviewsToday = computed(() => reviews.value.filter(review => review.serviceDate === todayIso).length)

const formatDate = (dateString: string) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

const resolveStarState = (rating: number, position: number) => {
  if (rating >= position) return 'full'
  if (rating >= position - 0.5) return 'half'
  return 'empty'
}

const resolveStarComponent = (rating: number, position: number) => {
  return resolveStarState(rating, position) === 'half' ? StarHalf : Star
}

const resolveStarColorClass = (rating: number, position: number) => {
  return resolveStarState(rating, position) === 'empty'
    ? 'text-muted-foreground'
    : 'text-yellow-400'
}

const resolveStarFill = (rating: number, position: number) => {
  return resolveStarState(rating, position) === 'empty' ? 'none' : 'currentColor'
}

const resolveStarStroke = (_rating: number, _position: number) => 'currentColor'
</script>
