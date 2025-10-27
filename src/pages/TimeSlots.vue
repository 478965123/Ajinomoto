<template>
  <div class="space-y-6">
    <!-- Add / Edit Modal -->
    <div
      v-if="isModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm px-4 py-8"
      @click.self="closeModal"
    >
      <div class="flex w-full max-w-[420px] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
        <header class="flex items-center justify-between gap-4 border-b px-6 py-6">
          <div>
            <h2 class="text-xl font-semibold">
              {{ editingSlot ? 'แก้ไขช่วงเวลา' : 'เพิ่มช่วงเวลาใหม่' }}
            </h2>
            <p class="text-sm text-muted-foreground mt-1">
              สร้างช่วงเวลาใหม่สำหรับการจอง
            </p>
          </div>
          <button
            class="text-muted-foreground hover:text-foreground transition-colors"
            @click="closeModal"
            type="button"
          >
            <XCircle class="h-5 w-5" />
          </button>
        </header>

        <form @submit.prevent="saveTimeSlot" class="px-6 py-6 space-y-6">
          <div class="grid gap-4 md:grid-cols-2">
            <div class="space-y-2">
              <label class="block text-sm font-medium">ชื่อช่วงเวลา</label>
              <Input
                v-model="slotForm.name"
                placeholder="เช่น อาหารกลางวัน, อาหารเย็น"
                required
              />
            </div>
            <div class="space-y-2">
              <label class="block text-sm font-medium">มื้ออาหาร</label>
              <select
                v-model="slotForm.meal"
                class="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option
                  v-for="option in mealDropdownOptions"
                  :key="option"
                  :value="option"
                >
                  {{ option }}
                </option>
              </select>
            </div>
          </div>

          <div class="space-y-4">
            <div class="space-y-2">
              <label class="block text-sm font-medium">เวลาเริ่มต้น</label>
              <Input v-model="slotForm.startTime" type="time" class="h-11" required />
            </div>
            <div class="space-y-2">
              <label class="block text-sm font-medium">เวลาสิ้นสุด</label>
              <Input v-model="slotForm.endTime" type="time" class="h-11" required />
            </div>
            <div class="space-y-2">
              <label class="block text-sm font-medium">ความจุ</label>
              <Input v-model="slotForm.capacity" type="number" min="0" class="h-11" placeholder="เช่น 70" required />
            </div>
            <div class="space-y-2">
              <label class="block text-sm font-medium">ชั่วโมงตัดรอบ</label>
              <Input v-model="slotForm.bufferHours" type="number" min="0" class="h-11" placeholder="เช่น 2" required />
            </div>
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium">คำอธิบาย</label>
            <textarea
              v-model="slotForm.description"
              class="flex min-h-[90px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              placeholder="คำอธิบายเพิ่มเติมสำหรับช่วงเวลานี้"
            />
          </div>

          <div class="flex items-center justify-between border-t pt-6">
            <div class="flex items-center gap-3 text-sm font-medium text-muted-foreground">
              <button
                type="button"
                :class="[
                  'relative inline-flex h-6 w-12 items-center rounded-full bg-muted transition-colors',
                  slotForm.isActive ? 'bg-primary' : 'bg-muted-foreground/30'
                ]"
                @click="slotForm.isActive = !slotForm.isActive"
              >
                <span
                  :class="[
                    'inline-block h-5 w-5 transform rounded-full bg-background transition-transform',
                    slotForm.isActive ? 'translate-x-6' : 'translate-x-1'
                  ]"
                />
              </button>
              <span>เปิดใช้งาน</span>
            </div>

            <div class="flex items-center gap-3">
              <button
                type="button"
                class="rounded-md border border-input px-5 py-2 text-sm font-medium hover:bg-accent transition-colors"
                @click="closeModal"
              >
                ยกเลิก
              </button>
              <Button type="submit" class="px-5">
                {{ editingSlot ? 'บันทึกช่วงเวลา' : 'เพิ่มช่วงเวลา' }}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>

    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-foreground">ตั้งค่าช่วงเวลาและวันหยุด</h1>
        <p class="text-muted-foreground mt-1">
          กำหนดค่าช่วงเวลาการจอง ขีดจำกัดความจุ และตารางวันหยุด
        </p>
      </div>
      <Button
        variant="default"
        class="flex items-center gap-2"
        @click="openAddModal"
      >
        <Plus class="h-4 w-4" />
        เพิ่มช่วงเวลา
      </Button>
    </div>

    <div class="rounded-2xl border border-border bg-card shadow-sm">
      <div class="flex flex-col gap-4 border-b px-6 py-4 md:flex-row md:items-center md:justify-between">
        <div class="flex flex-1 flex-col gap-3 md:flex-row md:items-center">
          <div class="relative w-full md:w-80 lg:w-[420px]">
            <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              v-model="searchQuery"
              type="text"
              placeholder="ค้นหาชื่อช่วงเวลา หรือเวลาทำการ..."
              class="pl-10 pr-4 rounded-full"
            />
          </div>
        </div>
      </div>

      <div class="px-6 py-6 space-y-4">
        <div class="flex items-center justify-between text-sm text-muted-foreground flex-wrap gap-3">
          <div class="font-medium text-foreground">การกำหนดค่าช่วงเวลา</div>
          <span>แสดง {{ filteredTimeSlots.length }} จาก {{ timeSlots.length }} รายการ</span>
        </div>

        <div class="relative overflow-x-auto rounded-xl border border-border">
          <table class="w-full text-sm text-left">
            <thead class="text-xs uppercase bg-muted/60">
              <tr>
                <th scope="col" class="px-6 py-3">ช่วงเวลา</th>
                <th scope="col" class="px-6 py-3">มื้ออาหาร</th>
                <th scope="col" class="px-6 py-3">ระยะเวลา</th>
                <th scope="col" class="px-6 py-3">ความจุ</th>
                <th scope="col" class="px-6 py-3">เวลาตัดรอบ</th>
                <th scope="col" class="px-6 py-3">สถานะ</th>
                <th scope="col" class="px-6 py-3 text-right">การดำเนินการ</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="slot in filteredTimeSlots"
                :key="slot.id"
                class="bg-background transition-colors hover:bg-muted/40"
              >
                <td class="px-6 py-4">
                  <div class="flex flex-col gap-1">
                    <div class="font-semibold text-foreground">{{ slot.name }}</div>
                    <p v-if="slot.description" class="text-xs text-muted-foreground">
                      {{ slot.description }}
                    </p>
                  </div>
                </td>
                <td class="px-6 py-4 text-muted-foreground">
                  <span class="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs font-medium">
                    {{ slot.meal || 'ไม่ระบุ' }}
                  </span>
                </td>
                <td class="px-6 py-4 text-muted-foreground">
                  {{ slot.startTime }} - {{ slot.endTime }}
                </td>
                <td class="px-6 py-4 text-muted-foreground">
                  <div class="flex items-center gap-2">
                    <Users class="h-4 w-4" />
                    {{ slot.capacity.toLocaleString('th-TH') }} ที่นั่ง
                  </div>
                </td>
                <td class="px-6 py-4 text-muted-foreground">
                  {{ formatBuffer(slot.bufferMinutes) }}
                </td>
                <td class="px-6 py-4">
                  <span
                    :class="[
                      'inline-flex items-center gap-2 rounded-full px-4 py-1 text-xs font-semibold',
                      slot.isActive ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                    ]"
                  >
                    <component :is="slot.isActive ? CheckCircle : XCircle" class="h-3 w-3" />
                    {{ slot.isActive ? 'เปิดใช้งาน' : 'ปิดใช้งาน' }}
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex items-center justify-end gap-3">
                    <button
                      type="button"
                      :class="[
                        'relative inline-flex h-6 w-12 items-center rounded-full transition-colors',
                        slot.isActive ? 'bg-primary' : 'bg-muted-foreground/30'
                      ]"
                      @click="toggleStatus(slot)"
                    >
                      <span
                        :class="[
                          'inline-block h-5 w-5 transform rounded-full bg-background transition-transform',
                          slot.isActive ? 'translate-x-6' : 'translate-x-1'
                        ]"
                      />
                    </button>
                    <button
                      class="rounded-md border border-border p-2 hover:bg-primary/10 transition-colors"
                      @click="openEditModal(slot)"
                      title="แก้ไข"
                    >
                      <Edit class="h-4 w-4 text-primary" />
                    </button>
                    <button
                      class="rounded-md border border-border p-2 hover:bg-destructive/10 transition-colors"
                      @click="confirmDelete(slot)"
                      title="ลบ"
                    >
                      <Trash2 class="h-4 w-4 text-destructive" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>

          <div
            v-if="filteredTimeSlots.length === 0"
            class="flex flex-col items-center justify-center py-12 text-center"
          >
            <Clock class="h-16 w-16 text-muted-foreground/40 mb-4" />
            <p class="text-muted-foreground font-medium">ไม่พบข้อมูลช่วงเวลา</p>
            <p class="text-sm text-muted-foreground mt-1">
              ลองค้นหาด้วยคำสำคัญอื่นหรือรีเซ็ตตัวกรอง
            </p>
          </div>
        </div>

        <div class="flex flex-col gap-4 border-t pt-4 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <div>
            Showing 1 to {{ Math.min(pageSize, filteredTimeSlots.length) }} of {{ filteredTimeSlots.length }} entries
          </div>
          <div class="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
            <label class="flex items-center gap-2">
              Show:
              <select
                v-model.number="pageSize"
                class="h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option :value="10">10</option>
                <option :value="25">25</option>
                <option :value="50">50</option>
              </select>
              per page
            </label>
            <div class="flex items-center gap-4">
              <button class="text-muted-foreground" disabled>&lt; Previous</button>
              <span class="rounded-md border border-border px-3 py-1 text-foreground">1</span>
              <button class="text-muted-foreground" disabled>Next &gt;</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  Clock,
  Plus,
  XCircle,
  CheckCircle,
  Users,
  Search,
  Edit,
  Trash2
} from 'lucide-vue-next'
import Button from '@/components/ui/button.vue'
import Input from '@/components/ui/input.vue'
import { useToast } from '@/composables/useToast'
import { timeSlots, timeSlotNameOptions, mealOptions, type TimeSlot } from '@/store/time-slots'

interface SlotForm {
  name: string
  startTime: string
  endTime: string
  capacity: string
  bufferHours: string
  isActive: boolean
  description: string
  meal: 'เช้า' | 'กลางวัน' | 'เย็น'
}

const { toast } = useToast()

const pageSize = ref(10)

const searchQuery = ref('')
const selectedStatus = ref<'all' | 'active' | 'inactive'>('all')
const specialFilter = ref<'all' | 'special' | 'regular'>('all')

const isModalOpen = ref(false)
const editingSlot = ref<TimeSlot | null>(null)

const createEmptyForm = (): SlotForm => ({
  name: '',
  startTime: '07:00',
  endTime: '09:00',
  capacity: '120',
  bufferHours: '1',
  isActive: true,
  description: '',
  meal: 'เช้า'
})

const slotForm = ref<SlotForm>(createEmptyForm())

const mealDropdownOptions = [...mealOptions]

const toHoursString = (minutes: number) => {
  const hours = minutes / 60
  return Number.isInteger(hours) ? String(hours) : hours.toFixed(1)
}

const formatBuffer = (minutes: number) => {
  const hours = minutes / 60
  return Number.isInteger(hours)
    ? `${hours} ชั่วโมง`
    : `${hours.toFixed(1)} ชั่วโมง`
}

const filteredTimeSlots = computed(() => {
  let slots = [...timeSlots.value]

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    slots = slots.filter(slot =>
      slot.name.toLowerCase().includes(query) ||
      slot.meal?.toLowerCase().includes(query) ||
      `${slot.startTime}-${slot.endTime}`.includes(query)
    )
  }

  if (selectedStatus.value === 'active') {
    slots = slots.filter(slot => slot.isActive)
  } else if (selectedStatus.value === 'inactive') {
    slots = slots.filter(slot => !slot.isActive)
  }

  if (specialFilter.value === 'special') {
    slots = slots.filter(slot => slot.isSpecial)
  } else if (specialFilter.value === 'regular') {
    slots = slots.filter(slot => !slot.isSpecial)
  }

  return slots
})

const openAddModal = () => {
  editingSlot.value = null
  slotForm.value = createEmptyForm()
  isModalOpen.value = true
}

const openEditModal = (slot: TimeSlot) => {
  editingSlot.value = slot
  slotForm.value = {
    name: slot.name,
    startTime: slot.startTime,
    endTime: slot.endTime,
    capacity: String(slot.capacity),
    bufferHours: toHoursString(slot.bufferMinutes),
    isActive: slot.isActive,
    description: slot.description ?? '',
    meal: slot.meal ?? 'เช้า'
  }
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
  editingSlot.value = null
  slotForm.value = createEmptyForm()
}

const validateForm = () => {
  if (!slotForm.value.name || !slotForm.value.startTime || !slotForm.value.endTime) {
    toast({
      title: 'ข้อมูลไม่ครบ',
      description: 'กรุณากรอกชื่อช่วงเวลาและเวลาทำการให้ครบถ้วน',
      variant: 'destructive'
    })
    return false
  }

  const capacity = Number(slotForm.value.capacity)
  const bufferHours = parseFloat(slotForm.value.bufferHours)

  if (Number.isNaN(capacity) || capacity <= 0) {
    toast({
      title: 'จำนวนที่นั่งไม่ถูกต้อง',
      description: 'กรุณากรอกจำนวนที่นั่งเป็นตัวเลขมากกว่า 0',
      variant: 'destructive'
    })
    return false
  }

  if (Number.isNaN(bufferHours) || bufferHours < 0) {
    toast({
      title: 'เวลาตัดรอบไม่ถูกต้อง',
      description: 'กรุณากรอกชั่วโมงตัดรอบเป็นตัวเลขตั้งแต่ 0 ชั่วโมงขึ้นไป',
      variant: 'destructive'
    })
    return false
  }

  return true
}

const saveTimeSlot = () => {
  if (!validateForm()) {
    return
  }

  const capacity = Number(slotForm.value.capacity)
  const bufferHours = parseFloat(slotForm.value.bufferHours)
  const bufferMinutes = Math.max(0, Math.round(bufferHours * 60))
  const description = slotForm.value.description.trim()
  const meal = slotForm.value.meal

  const payload: TimeSlot = {
    id: editingSlot.value
      ? editingSlot.value.id
      : `TS${String(timeSlots.value.length + 1).padStart(3, '0')}`,
    name: slotForm.value.name,
    startTime: slotForm.value.startTime,
    endTime: slotForm.value.endTime,
    capacity,
    bufferMinutes,
    isActive: slotForm.value.isActive,
    isSpecial: editingSlot.value?.isSpecial ?? false,
    description,
    meal
  }

  if (editingSlot.value) {
    const index = timeSlots.value.findIndex(slot => slot.id === editingSlot.value?.id)
    if (index > -1) {
      timeSlots.value[index] = payload
      toast({
        title: 'บันทึกสำเร็จ',
        description: `แก้ไขช่วงเวลา ${payload.name} เรียบร้อยแล้ว`
      })
    }
  } else {
    timeSlots.value.push(payload)
    toast({
      title: 'เพิ่มช่วงเวลาสำเร็จ',
      description: `เพิ่มช่วงเวลา ${payload.name} เรียบร้อยแล้ว`
    })
  }

  closeModal()
}

const toggleStatus = (slot: TimeSlot) => {
  slot.isActive = !slot.isActive
  toast({
    title: slot.isActive ? 'เปิดใช้งานช่วงเวลา' : 'ปิดใช้งานช่วงเวลา',
    description: slot.name
  })
}

const confirmDelete = (slot: TimeSlot) => {
  if (confirm(`ต้องการลบช่วงเวลา ${slot.name} ใช่หรือไม่?`)) {
    const index = timeSlots.value.findIndex(item => item.id === slot.id)
    if (index > -1) {
      timeSlots.value.splice(index, 1)
      toast({
        title: 'ลบสำเร็จ',
        description: `ลบช่วงเวลา ${slot.name} เรียบร้อยแล้ว`
      })
    }
  }
}

</script>
