import { ref, computed } from 'vue'

export interface TimeSlot {
  id: string
  name: string
  startTime: string
  endTime: string
  capacity: number
  bufferMinutes: number
  isActive: boolean
  isSpecial: boolean
  description?: string
  meal?: 'เช้า' | 'กลางวัน' | 'เย็น'
}

const initialTimeSlots: TimeSlot[] = [
  {
    id: 'TS001',
    name: 'Breakfast',
    meal: 'เช้า',
    startTime: '07:00',
    endTime: '09:06',
    capacity: 130,
    bufferMinutes: 60,
    isActive: true,
    isSpecial: false,
    description: 'รองรับมื้อเช้าสำหรับพนักงาน'
  },
  {
    id: 'TS002',
    name: 'Power Ball',
    meal: 'กลางวัน',
    startTime: '11:45',
    endTime: '15:00',
    capacity: 150,
    bufferMinutes: 60,
    isActive: true,
    isSpecial: true,
    description: 'รอบห้องอาหารแบบพิเศษกลางวัน'
  },
  {
    id: 'TS003',
    name: 'Dinner 1',
    meal: 'เย็น',
    startTime: '17:45',
    endTime: '18:59',
    capacity: 120,
    bufferMinutes: 60,
    isActive: true,
    isSpecial: false
  },
  {
    id: 'TS004',
    name: 'Dinner 2',
    meal: 'เย็น',
    startTime: '19:00',
    endTime: '19:59',
    capacity: 120,
    bufferMinutes: 60,
    isActive: true,
    isSpecial: false
  },
  {
    id: 'TS005',
    name: 'Dinner 3',
    meal: 'เย็น',
    startTime: '20:00',
    endTime: '21:00',
    capacity: 120,
    bufferMinutes: 60,
    isActive: true,
    isSpecial: false
  }
]

export const timeSlots = ref<TimeSlot[]>(initialTimeSlots)

export const timeSlotNameOptions = computed(() => {
  const names = new Set<string>()
  timeSlots.value.forEach(slot => names.add(slot.name))
  return Array.from(names)
})

export const mealOptions = ['เช้า', 'กลางวัน', 'เย็น'] as const
export type MealType = typeof mealOptions[number]
