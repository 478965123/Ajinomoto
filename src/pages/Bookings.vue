<template>
  <div class="space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-bold text-foreground">จัดการการจอง</h1>
      <p class="text-muted-foreground mt-1">
        จัดการและยกเลิกตารางการจองอาหารทั้งหมดในระบบ
      </p>
    </div>

    <!-- Edit Modal -->
    <div
      v-if="isEditModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      @click.self="closeEditModal"
    >
      <div class="bg-background rounded-lg shadow-lg w-full max-w-2xl mx-4">
        <div class="px-6 py-4 border-b">
          <h2 class="text-xl font-semibold">แก้ไขการจอง</h2>
          <p class="text-sm text-muted-foreground mt-1">รหัสการจอง: {{ editingBooking?.id }}</p>
        </div>

        <div class="px-6 py-4 space-y-4">
          <!-- User Name -->
          <div>
            <label class="block text-sm font-medium mb-2">ชื่อผู้จอง</label>
            <Input
              v-model="editForm.userName"
              type="text"
              placeholder="ชื่อผู้จอง"
            />
          </div>

          <!-- Email -->
          <div>
            <label class="block text-sm font-medium mb-2">อีเมล</label>
            <Input
              v-model="editForm.email"
              type="email"
              placeholder="อีเมล"
            />
          </div>

          <!-- Phone -->
          <div>
            <label class="block text-sm font-medium mb-2">เบอร์โทร</label>
            <Input
              v-model="editForm.phone"
              type="tel"
              placeholder="เบอร์โทรศัพท์"
            />
          </div>

          <!-- Date -->
          <div>
            <label class="block text-sm font-medium mb-2">วันที่จอง</label>
            <Input
              v-model="editForm.date"
              type="text"
              placeholder="DD/MM/YYYY"
            />
          </div>

          <!-- Time Slot -->
          <div>
            <label class="block text-sm font-medium mb-2">ช่วงเวลา</label>
            <select
              v-model="editForm.timeSlot"
              class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="Breakfast">Breakfast</option>
              <option value="Dinner 1">Dinner 1</option>
              <option value="Dinner 2">Dinner 2</option>
            </select>
          </div>

          <!-- Time Range -->
          <div>
            <label class="block text-sm font-medium mb-2">เวลา</label>
            <Input
              v-model="editForm.timeRange"
              type="text"
              placeholder="HH:MM-HH:MM"
            />
          </div>

          <!-- Status -->
          <div>
            <label class="block text-sm font-medium mb-2">สถานะ</label>
            <select
              v-model="editForm.status"
              class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="booked">Booked</option>
              <option value="cancelled">Cancelled</option>
              <option value="completed">Completed</option>
              <option value="no-show">No-show</option>
            </select>
          </div>
        </div>

        <div class="px-6 py-4 border-t flex justify-end gap-3">
          <button
            @click="closeEditModal"
            class="px-4 py-2 rounded-md border border-input hover:bg-accent transition-colors"
          >
            ยกเลิก
          </button>
          <button
            @click="saveBooking"
            class="px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            บันทึก
          </button>
        </div>
      </div>
    </div>

    <!-- Search and Filter Card -->
    <Card>
      <CardHeader>
        <CardTitle>ตัวกรองและการค้นหา</CardTitle>
      </CardHeader>
      <CardContent>
        <div class="space-y-4">
          <!-- Search Input -->
          <div class="relative">
            <Search class="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              v-model="searchQuery"
              type="text"
              placeholder="ค้นหาด้วยชื่อ อีเมล หรือรหัสการจอง..."
              class="pl-10"
            />
          </div>

          <!-- Filters Row -->
          <div class="grid gap-4 md:grid-cols-3">
            <!-- Status Filter -->
            <select
              v-model="selectedStatus"
              class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">สถานะทั้งหมด</option>
              <option value="booked">จองแล้ว (Booked)</option>
              <option value="cancelled">ยกเลิกแล้ว (Cancelled)</option>
              <option value="completed">เสร็จสิ้น (Completed)</option>
              <option value="no-show">ไม่มาตามนัด (No-show)</option>
            </select>

            <!-- Time Slot Filter -->
            <select
              v-model="selectedTimeSlot"
              class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">ช่วงเวลาทั้งหมด</option>
              <option value="breakfast">Breakfast</option>
              <option value="dinner1">Dinner 1</option>
              <option value="dinner2">Dinner 2</option>
            </select>

            <!-- Date Filter -->
            <Input
              v-model="selectedDate"
              type="date"
              class="h-10"
              placeholder="วันที่"
            />
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Bookings Table -->
    <Card>
      <CardHeader>
        <div class="flex items-center justify-between">
          <div>
            <CardTitle>ข้อมูลการจอง</CardTitle>
            <CardDescription>แสดง {{ filteredBookings.length }} จาก {{ mockBookings.length }} การจอง</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div class="relative overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="text-xs uppercase bg-muted">
              <tr>
                <th scope="col" class="px-6 py-3">รหัสการจอง</th>
                <th scope="col" class="px-6 py-3">รายละเอียด</th>
                <th scope="col" class="px-6 py-3">ช่วงเวลา</th>
                <th scope="col" class="px-6 py-3">สถานะ</th>
                <th scope="col" class="px-6 py-3">ไทม์ไลน์</th>
                <th scope="col" class="px-6 py-3">การดำเนินการ</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="booking in filteredBookings"
                :key="booking.id"
                class="bg-background border-b hover:bg-muted/50 transition-colors"
              >
                <!-- Booking ID -->
                <td class="px-6 py-4 font-medium">
                  {{ booking.id }}
                </td>

                <!-- Details -->
                <td class="px-6 py-4">
                  <div class="space-y-1">
                    <div class="font-medium">{{ booking.userName }}</div>
                    <div class="text-xs text-muted-foreground">{{ booking.email }}</div>
                    <div class="text-xs text-muted-foreground">วันที่: {{ booking.date }}</div>
                    <div class="inline-flex items-center px-2 py-1 rounded-full text-xs bg-primary/10 text-primary">
                      {{ booking.type }}
                    </div>
                  </div>
                </td>

                <!-- Time Slot -->
                <td class="px-6 py-4">
                  <div class="space-y-1">
                    <div class="font-medium text-primary">{{ booking.timeSlot }}</div>
                    <div class="text-xs text-muted-foreground">{{ booking.timeRange }}</div>
                  </div>
                </td>

                <!-- Status -->
                <td class="px-6 py-4">
                  <span
                    :class="[
                      'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium',
                      booking.status === 'booked' ? 'bg-primary/10 text-primary' :
                      booking.status === 'cancelled' ? 'bg-muted text-muted-foreground' :
                      booking.status === 'completed' ? 'bg-success/10 text-success' :
                      'bg-destructive/10 text-destructive'
                    ]"
                  >
                    <component
                      :is="booking.status === 'booked' ? CheckCircle :
                           booking.status === 'cancelled' ? XCircle :
                           booking.status === 'completed' ? CheckCircle : AlertCircle"
                      class="h-3 w-3"
                    />
                    {{ getStatusText(booking.status) }}
                  </span>
                </td>

                <!-- Timeline -->
                <td class="px-6 py-4">
                  <div class="space-y-1 text-xs">
                    <div class="text-muted-foreground">
                      จองแล้ว: {{ booking.bookedAt }}
                    </div>
                    <div
                      v-if="booking.status === 'cancelled'"
                      class="text-destructive"
                    >
                      ยกเลิก: {{ booking.cancelledAt }}
                    </div>
                  </div>
                </td>

                <!-- Actions -->
                <td class="px-6 py-4">
                  <div class="flex items-center gap-2">
                    <button
                      @click="editBooking(booking)"
                      class="p-2 hover:bg-primary/10 rounded-md transition-colors"
                      title="แก้ไข"
                    >
                      <Edit class="h-4 w-4 text-primary" />
                    </button>
                    <button
                      @click="confirmDelete(booking)"
                      class="p-2 hover:bg-destructive/10 rounded-md transition-colors"
                      title="ลบ"
                    >
                      <Trash2 class="h-4 w-4 text-destructive" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>

          <!-- Empty State -->
          <div
            v-if="filteredBookings.length === 0"
            class="flex flex-col items-center justify-center py-12 text-center"
          >
            <Calendar class="h-16 w-16 text-muted-foreground/40 mb-4" />
            <p class="text-muted-foreground font-medium">ไม่พบข้อมูลการจอง</p>
            <p class="text-sm text-muted-foreground mt-1">ลองเปลี่ยนตัวกรองหรือคำค้นหา</p>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Calendar, Search, Edit, Trash2, CheckCircle, XCircle, AlertCircle } from 'lucide-vue-next'
import Card from '@/components/ui/card.vue'
import CardHeader from '@/components/ui/card-header.vue'
import CardTitle from '@/components/ui/card-title.vue'
import CardDescription from '@/components/ui/card-description.vue'
import CardContent from '@/components/ui/card-content.vue'
import Input from '@/components/ui/input.vue'
import { useToast } from '@/composables/useToast'

const { toast } = useToast()

// Search and Filter States
const searchQuery = ref('')
const selectedStatus = ref('')
const selectedTimeSlot = ref('')
const selectedDate = ref('')

// Edit Modal States
const isEditModalOpen = ref(false)
const editingBooking = ref<any>(null)
const editForm = ref({
  userName: '',
  email: '',
  phone: '',
  date: '',
  type: '',
  timeSlot: '',
  timeRange: '',
  status: ''
})

// Mock Data
const mockBookings = ref([
  {
    id: 'BK176102793944326YH',
    userName: 'Test User 2',
    email: 'fafa2543fafa@gmail.com',
    phone: '081-234-5678',
    date: '21/10/2025',
    type: 'อื่นๆ',
    timeSlot: 'Breakfast',
    timeRange: '07:00-09:06',
    status: 'cancelled',
    bookedAt: '21/10/2025',
    cancelledAt: '21/10/2025'
  },
  {
    id: 'BK176096086223306P17',
    userName: 'Test User 2',
    email: 'fafa2543fafa@gmail.com',
    phone: '081-234-5678',
    date: '20/10/2025',
    type: 'อื่นๆ',
    timeSlot: 'Dinner 2',
    timeRange: '19:00-19:59',
    status: 'booked',
    bookedAt: '20/10/2025',
    cancelledAt: null
  },
  {
    id: 'BK176096085940195RH',
    userName: 'Test User 2',
    email: 'fafa2543fafa@gmail.com',
    phone: '081-234-5678',
    date: '20/10/2025',
    type: 'อื่นๆ',
    timeSlot: 'Dinner 1',
    timeRange: '17:45-18:59',
    status: 'booked',
    bookedAt: '20/10/2025',
    cancelledAt: null
  },
  {
    id: 'BK176095086522450YH',
    userName: 'John Doe',
    email: 'john@example.com',
    phone: '082-345-6789',
    date: '19/10/2025',
    type: 'ทั่วไป',
    timeSlot: 'Breakfast',
    timeRange: '07:00-09:00',
    status: 'completed',
    bookedAt: '19/10/2025',
    cancelledAt: null
  },
  {
    id: 'BK176094086523451ZH',
    userName: 'Jane Smith',
    email: 'jane@example.com',
    phone: '083-456-7890',
    date: '18/10/2025',
    type: 'VIP',
    timeSlot: 'Dinner 2',
    timeRange: '19:00-20:00',
    status: 'no-show',
    bookedAt: '18/10/2025',
    cancelledAt: null
  }
])

// Helper function to parse DD/MM/YYYY date string to Date object
const parseDate = (dateStr: string): Date | null => {
  if (!dateStr) return null
  const parts = dateStr.split('/')
  if (parts.length !== 3) return null
  const day = parseInt(parts[0])
  const month = parseInt(parts[1]) - 1 // Month is 0-indexed
  const year = parseInt(parts[2])
  return new Date(year, month, day)
}

// Helper function to convert YYYY-MM-DD to Date object
const parseDateFilter = (dateStr: string): Date | null => {
  if (!dateStr) return null
  return new Date(dateStr)
}

// Computed filtered bookings
const filteredBookings = computed(() => {
  let filtered = mockBookings.value

  // Filter by search query
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(booking =>
      booking.id.toLowerCase().includes(query) ||
      booking.userName.toLowerCase().includes(query) ||
      booking.email.toLowerCase().includes(query)
    )
  }

  // Filter by status
  if (selectedStatus.value) {
    filtered = filtered.filter(booking => booking.status === selectedStatus.value)
  }

  // Filter by time slot
  if (selectedTimeSlot.value) {
    const slotMap: Record<string, string> = {
      'breakfast': 'Breakfast',
      'dinner1': 'Dinner 1',
      'dinner2': 'Dinner 2'
    }
    filtered = filtered.filter(booking => booking.timeSlot === slotMap[selectedTimeSlot.value])
  }

  // Filter by date
  if (selectedDate.value) {
    const selected = parseDateFilter(selectedDate.value)

    filtered = filtered.filter(booking => {
      const bookingDate = parseDate(booking.date)
      if (!bookingDate || !selected) return false

      // Compare dates (same day)
      return bookingDate.toDateString() === selected.toDateString()
    })
  }

  return filtered
})

// Helper function to get status text
const getStatusText = (status: string) => {
  const statusMap: Record<string, string> = {
    'booked': 'Booked',
    'cancelled': 'Cancelled',
    'completed': 'Completed',
    'no-show': 'No-show'
  }
  return statusMap[status] || status
}

// Edit booking
const editBooking = (booking: any) => {
  editingBooking.value = booking
  editForm.value = {
    userName: booking.userName,
    email: booking.email,
    phone: booking.phone || '',
    date: booking.date,
    type: booking.type,
    timeSlot: booking.timeSlot,
    timeRange: booking.timeRange,
    status: booking.status
  }
  isEditModalOpen.value = true
}

// Close edit modal
const closeEditModal = () => {
  isEditModalOpen.value = false
  editingBooking.value = null
  editForm.value = {
    userName: '',
    email: '',
    date: '',
    type: '',
    timeSlot: '',
    timeRange: '',
    status: ''
  }
}

// Save edited booking
const saveBooking = () => {
  if (editingBooking.value) {
    const index = mockBookings.value.findIndex(b => b.id === editingBooking.value.id)
    if (index > -1) {
      mockBookings.value[index] = {
        ...mockBookings.value[index],
        ...editForm.value
      }
      toast({
        title: 'บันทึกสำเร็จ',
        description: `แก้ไขการจอง ${editingBooking.value.id} เรียบร้อยแล้ว`,
      })
      closeEditModal()
    }
  }
}

// Delete booking
const confirmDelete = (booking: any) => {
  if (confirm(`ต้องการลบการจอง ${booking.id} ใช่หรือไม่?`)) {
    const index = mockBookings.value.findIndex(b => b.id === booking.id)
    if (index > -1) {
      mockBookings.value.splice(index, 1)
      toast({
        title: 'ลบสำเร็จ',
        description: `ลบการจอง ${booking.id} เรียบร้อยแล้ว`,
      })
    }
  }
}
</script>
