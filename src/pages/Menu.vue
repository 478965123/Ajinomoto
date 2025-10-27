<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-foreground">จัดการเมนูอาหาร</h1>
        <p class="text-muted-foreground mt-1">
          จัดการเมนูอาหารและรายการสินค้าทั้งหมดในระบบ
        </p>
      </div>
      <div class="flex gap-2">
        <button
          @click="triggerCsvInput"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-input bg-background hover:bg-accent transition-colors"
        >
          <FileText class="h-4 w-4" />
          Import Excel
        </button>
        <button
          @click="openAddModal"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          <Plus class="h-4 w-4" />
          เพิ่มเมนูใหม่
        </button>
      </div>
    </div>

    <!-- Add/Edit Modal -->
    <div
      v-if="isModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      @click.self="closeModal"
    >
      <div class="bg-background rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <!-- Modal Header -->
        <div class="px-6 py-4 border-b sticky top-0 bg-background z-10">
          <div class="flex items-start justify-between">
            <div>
              <h2 class="text-xl font-semibold">{{ editingMenu ? 'แก้ไขรายการเมนู' : 'เพิ่มรายการเมนูใหม่' }}</h2>
              <p v-if="!editingMenu" class="text-sm text-muted-foreground mt-1">
                สร้างรายการเมนูใหม่พร้อมข้อมูลโภชนาการและป้ายอาหารโดยละเอียด
                <span class="text-destructive ml-1">* จำเป็นต้องกรอก</span>
              </p>
            </div>
            <button
              @click="closeModal"
              class="text-muted-foreground hover:text-foreground"
            >
              <XCircle class="h-5 w-5" />
            </button>
          </div>

          <!-- Tabs -->
          <div class="flex gap-1 mt-4 bg-muted p-1 rounded-lg">
            <button
              v-for="tab in tabs"
              :key="tab.id"
              @click="activeTab = tab.id"
              :class="[
                'flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors',
                activeTab === tab.id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              ]"
            >
              {{ tab.label }}
            </button>
          </div>
        </div>

        <!-- Modal Content -->
        <div class="px-6 py-4 space-y-4">
          <!-- Tab 1: Basic Information -->
          <div v-show="activeTab === 'basic'" class="space-y-4">
            <!-- Menu Name -->
            <div>
              <label class="block text-sm font-medium mb-2">ชื่อรายการเมนู <span class="text-destructive">*</span></label>
              <Input
                v-model="menuForm.name"
                type="text"
                placeholder="ใส่ชื่อรายการเมนู"
                required
              />
            </div>

            <!-- Ingredients -->
            <div>
              <label class="block text-sm font-medium mb-2">ส่วนผสม</label>
              <textarea
                v-model="menuForm.ingredients"
                class="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                placeholder="ระบุส่วนผสมกันด้วยเครื่องหมายจุลภาค"
              ></textarea>
            </div>

            <!-- Time Period / Category -->
            <div>
              <label class="block text-sm font-medium mb-2">ช่วงเวลา <span class="text-destructive">*</span></label>
              <select
                v-model="menuForm.category"
                class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                required
              >
                <option disabled value="">เลือกช่วงเวลา</option>
                <option
                  v-for="option in slotNames"
                  :key="option"
                  :value="option"
                >
                  {{ option }}
                </option>
              </select>
              <p class="text-xs text-muted-foreground mt-1">เลือกช่วงเวลาที่เมนูพร้อมให้บริการ</p>
            </div>

            <!-- Date Range -->
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium mb-2">วันที่เริ่มต้น <span class="text-destructive">*</span></label>
                <Input
                  v-model="menuForm.startDate"
                  type="date"
                  required
                />
              </div>
              <div>
                <label class="block text-sm font-medium mb-2">วันที่สิ้นสุด <span class="text-destructive">*</span></label>
                <Input
                  v-model="menuForm.endDate"
                  type="date"
                  required
                />
              </div>
            </div>

            <!-- Image Upload -->
            <div>
              <label class="block text-sm font-medium mb-2">รูปภาพเมนู</label>
              <div class="border-2 border-dashed border-border rounded-lg p-6">
                <div class="flex flex-col items-center justify-center text-center">
                  <div class="h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-3">
                    <ImageIcon class="h-6 w-6 text-muted-foreground" />
                  </div>
                  <p class="text-sm font-medium mb-1">อัพโหลดรูปภาพเมนู</p>
                  <p class="text-xs text-muted-foreground mb-3">JPEG, PNG, or WebP (max 5MB)</p>
                  <input
                    type="file"
                    ref="fileInput"
                    @change="handleFileUpload"
                    accept="image/jpeg,image/png,image/webp"
                    class="hidden"
                  />
                  <button
                    @click="triggerFileInput"
                    type="button"
                    class="inline-flex items-center gap-2 px-4 py-2 text-sm border border-input rounded-md hover:bg-accent transition-colors"
                  >
                    <Upload class="h-4 w-4" />
                    Choose File
                  </button>
                  <p v-if="menuForm.imageName" class="text-xs text-muted-foreground mt-2">
                    {{ menuForm.imageName }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Tab 2: Nutrition -->
          <div v-show="activeTab === 'nutrition'" class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium mb-2">แคลอรี่ (kcal)</label>
                <Input
                  v-model="menuForm.nutrition.calories"
                  type="number"
                  placeholder="0"
                />
              </div>
              <div>
                <label class="block text-sm font-medium mb-2">โปรตีน (g)</label>
                <Input
                  v-model="menuForm.nutrition.protein"
                  type="number"
                  placeholder="0"
                  step="0.1"
                />
              </div>
              <div>
                <label class="block text-sm font-medium mb-2">คาร์โบไฮเดรต (g)</label>
                <Input
                  v-model="menuForm.nutrition.carbs"
                  type="number"
                  placeholder="0"
                  step="0.1"
                />
              </div>
              <div>
                <label class="block text-sm font-medium mb-2">ไขมัน (g)</label>
                <Input
                  v-model="menuForm.nutrition.fat"
                  type="number"
                  placeholder="0"
                  step="0.1"
                />
              </div>
              <div>
                <label class="block text-sm font-medium mb-2">ใยอาหาร (g)</label>
                <Input
                  v-model="menuForm.nutrition.fiber"
                  type="number"
                  placeholder="0"
                  step="0.1"
                />
              </div>
              <div>
                <label class="block text-sm font-medium mb-2">โซเดียม (mg)</label>
                <Input
                  v-model="menuForm.nutrition.sodium"
                  type="number"
                  placeholder="0"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Modal Footer -->
        <div class="px-6 py-4 border-t flex justify-end gap-3 sticky bottom-0 bg-background">
          <button
            @click="closeModal"
            class="px-4 py-2 rounded-md border border-input hover:bg-accent transition-colors"
          >
            ยกเลิก
          </button>
          <button
            @click="saveMenu"
            class="px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            {{ editingMenu ? 'บันทึก' : 'เพิ่มรายการเมนู' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Hidden CSV File Input -->
    <input
      type="file"
      ref="csvInput"
      @change="handleCsvUpload"
      accept=".csv"
      class="hidden"
    />

    <!-- Search and Filter Card -->
    <Card>
      <CardHeader>
        <CardTitle>ตัวกรองและการค้นหา</CardTitle>
      </CardHeader>
      <CardContent>
        <div class="grid gap-4 md:grid-cols-3">
          <!-- Search Input -->
          <div class="relative">
            <Search class="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              v-model="searchQuery"
              type="text"
              placeholder="ค้นหาชื่อเมนู รหัส หรือช่วงเวลา..."
              class="pl-10"
            />
          </div>

          <!-- Category Filter -->
          <select
            v-model="selectedCategory"
            class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="">ช่วงเวลาทั้งหมด</option>
            <option
              v-for="option in slotNames"
              :key="option"
              :value="option"
            >
              {{ option }}
            </option>
          </select>

          <!-- Date Filter -->
          <div>
            <Input
              v-model="selectedDate"
              type="date"
              class="h-10"
              placeholder="เลือกวันที่"
            />
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Menu Table -->
    <Card>
      <CardHeader>
        <div class="flex items-center justify-between">
          <div>
            <CardTitle>รายการเมนู</CardTitle>
            <CardDescription>แสดง {{ filteredMenus.length }} จาก {{ mockMenus.length }} เมนู</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div class="relative overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="text-xs uppercase bg-muted">
              <tr>
                <th scope="col" class="px-6 py-3">ชื่อเมนู</th>
                <th scope="col" class="px-6 py-3">ช่วงเวลา</th>
                <th scope="col" class="px-6 py-3">วันที่เริ่มต้น</th>
                <th scope="col" class="px-6 py-3">วันที่สิ้นสุด</th>
                <th scope="col" class="px-6 py-3">การดำเนินการ</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="menu in filteredMenus"
                :key="menu.id"
                class="bg-background border-b hover:bg-muted/50 transition-colors"
              >
                <!-- Name & Description -->
                <td class="px-6 py-4">
                  <div class="space-y-1">
                    <div class="font-medium">{{ menu.name }}</div>
                    <div class="text-xs text-muted-foreground">{{ menu.description }}</div>
                  </div>
                </td>

                <!-- Category -->
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-2 py-1 rounded-full text-xs bg-primary/10 text-primary">
                    {{ menu.category }}
                  </span>
                </td>

                <!-- Start Date -->
                <td class="px-6 py-4 text-muted-foreground">
                  {{ menu.startDate ? formatDate(menu.startDate) : '-' }}
                </td>

                <!-- End Date -->
                <td class="px-6 py-4 text-muted-foreground">
                  {{ menu.endDate ? formatDate(menu.endDate) : '-' }}
                </td>

                <!-- Actions -->
                <td class="px-6 py-4">
                  <div class="flex items-center gap-2">
                    <button
                      @click="editMenu(menu)"
                      class="p-2 hover:bg-primary/10 rounded-md transition-colors"
                      title="แก้ไข"
                    >
                      <Edit class="h-4 w-4 text-primary" />
                    </button>
                    <button
                      @click="confirmDelete(menu)"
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
            v-if="filteredMenus.length === 0"
            class="flex flex-col items-center justify-center py-12 text-center"
          >
            <UtensilsCrossed class="h-16 w-16 text-muted-foreground/40 mb-4" />
            <p class="text-muted-foreground font-medium">ไม่พบข้อมูลเมนู</p>
            <p class="text-sm text-muted-foreground mt-1">ลองเปลี่ยนตัวกรองหรือคำค้นหา</p>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { UtensilsCrossed, Plus, Star, AlertCircle, Search, Edit, Trash2, CheckCircle, XCircle, Upload, ImageIcon, FileText } from 'lucide-vue-next'
import { timeSlotNameOptions } from '@/store/time-slots'
import Card from '@/components/ui/card.vue'
import CardHeader from '@/components/ui/card-header.vue'
import CardTitle from '@/components/ui/card-title.vue'
import CardDescription from '@/components/ui/card-description.vue'
import CardContent from '@/components/ui/card-content.vue'
import Input from '@/components/ui/input.vue'
import { useToast } from '@/composables/useToast'

const { toast } = useToast()

const slotNames = computed(() => timeSlotNameOptions.value)

type Nutrition = {
  calories: number
  protein: number
  carbs: number
  fat: number
  fiber: number
  sodium: number
}

type DietaryLabels = {
  vegetarian: boolean
  vegan: boolean
  glutenFree: boolean
  dairyFree: boolean
  highProtein: boolean
  lowCarb: boolean
  keto: boolean
  paleo: boolean
  spicy: boolean
  halal: boolean
  kosher: boolean
  organic: boolean
  locallySourced: boolean
  sustainable: boolean
}

interface MenuForm {
  name: string
  category: string
  price: number
  description: string
  ingredients: string
  status: 'available' | 'out-of-stock' | 'discontinued'
  isPopular: boolean
  imageName: string
  startDate: string
  endDate: string
  nutrition: Nutrition
  dietaryLabels: DietaryLabels
}

const createDefaultNutrition = (): Nutrition => ({
  calories: 0,
  protein: 0,
  carbs: 0,
  fat: 0,
  fiber: 0,
  sodium: 0
})

const createDefaultDietaryLabels = (): DietaryLabels => ({
  vegetarian: false,
  vegan: false,
  glutenFree: false,
  dairyFree: false,
  highProtein: false,
  lowCarb: false,
  keto: false,
  paleo: false,
  spicy: false,
  halal: false,
  kosher: false,
  organic: false,
  locallySourced: false,
  sustainable: false
})

const createEmptyMenuForm = (): MenuForm => ({
  name: '',
  category: slotNames.value[0] ?? '',
  price: 0,
  description: '',
  ingredients: '',
  status: 'available',
  isPopular: false,
  imageName: '',
  startDate: '',
  endDate: '',
  nutrition: createDefaultNutrition(),
  dietaryLabels: createDefaultDietaryLabels()
})

const mergeNutrition = (nutrition?: Partial<Nutrition>): Nutrition => ({
  ...createDefaultNutrition(),
  ...nutrition
})

const mergeDietaryLabels = (labels?: Partial<DietaryLabels>): DietaryLabels => ({
  ...createDefaultDietaryLabels(),
  ...labels
})

// Search and Filter States
const searchQuery = ref('')
const selectedCategory = ref('')
const selectedDate = ref('')

// Modal States
const isModalOpen = ref(false)
const editingMenu = ref<any>(null)
const activeTab = ref('basic')

// Tabs
const tabs = [
  { id: 'basic', label: 'ข้อมูลพื้นฐาน' },
  { id: 'nutrition', label: 'โภชนาการ' }
]

// File input refs
const fileInput = ref<HTMLInputElement | null>(null)
const csvInput = ref<HTMLInputElement | null>(null)

const menuForm = ref<MenuForm>(createEmptyMenuForm())

// Mock Data
const mockMenus = ref([
  {
    id: 'MN001',
    name: 'ข้าวผัดกะเพรา',
    category: 'Breakfast',
    price: 65.00,
    description: 'ข้าวผัดกะเพราไก่ พร้อมไข่ดาว',
    ingredients: 'ไก่, กะเพรา, พริก, กระเทียม, ข้าวสวย, ไข่',
    status: 'available',
    isPopular: true,
    imageName: '',
    startDate: '2025-10-25',
    endDate: '2025-11-30',
    nutrition: {
      calories: 450,
      protein: 25,
      carbs: 55,
      fat: 15,
      fiber: 3,
      sodium: 800
    },
    dietaryLabels: createDefaultDietaryLabels()
  },
  {
    id: 'MN002',
    name: 'ต้มยำกุ้ง',
    category: 'Power Ball',
    price: 120.00,
    description: 'ต้มยำกุ้งน้ำข้น รสจัดจ้าน',
    ingredients: 'กุ้ง, ข่า, ตะไคร้, ใบมะกรูด, พริก, น้ำมะนาว',
    status: 'available',
    isPopular: true,
    imageName: '',
    startDate: '2025-10-23',
    endDate: '2025-12-31',
    nutrition: {
      calories: 200,
      protein: 18,
      carbs: 12,
      fat: 8,
      fiber: 2,
      sodium: 1200
    },
    dietaryLabels: createDefaultDietaryLabels()
  },
  {
    id: 'MN003',
    name: 'ส้มตำไทย',
    category: 'Dinner 1',
    price: 50.00,
    description: 'ส้มตำไทยแบบดั้งเดิม',
    ingredients: 'มะละกอ, มะเขือเทศ, ถั่วฝักยาว, พริก, กระเทียม, ปลาร้า',
    status: 'available',
    isPopular: false,
    imageName: '',
    startDate: '2025-10-26',
    endDate: '2025-11-15',
    nutrition: {
      calories: 150,
      protein: 5,
      carbs: 25,
      fat: 3,
      fiber: 5,
      sodium: 600
    },
    dietaryLabels: createDefaultDietaryLabels()
  },
  {
    id: 'MN004',
    name: 'ไก่ทอดหาดใหญ่',
    category: 'Dinner 2',
    price: 80.00,
    description: 'ไก่ทอดสไตล์หาดใหญ่ กรอบนอกนุ่มใน',
    ingredients: 'ไก่, แป้ง, เครื่องเทศ, น้ำมัน',
    status: 'out-of-stock',
    isPopular: true,
    imageName: '',
    startDate: '2025-10-22',
    endDate: '2025-11-10',
    nutrition: {
      calories: 380,
      protein: 28,
      carbs: 20,
      fat: 22,
      fiber: 1,
      sodium: 900
    },
    dietaryLabels: createDefaultDietaryLabels()
  },
  {
    id: 'MN005',
    name: 'ชาเขียวเย็น',
    category: 'Breakfast',
    price: 35.00,
    description: 'ชาเขียวญี่ปุ่นแท้',
    ingredients: 'ชาเขียว, น้ำตาล, น้ำแข็ง',
    status: 'available',
    isPopular: false,
    imageName: '',
    startDate: '2025-10-28',
    endDate: '2025-12-15',
    nutrition: {
      calories: 80,
      protein: 0,
      carbs: 20,
      fat: 0,
      fiber: 0,
      sodium: 10
    },
    dietaryLabels: createDefaultDietaryLabels()
  },
  {
    id: 'MN006',
    name: 'ข้าวเหนียวมะม่วง',
    category: 'Dinner 2',
    price: 60.00,
    description: 'ข้าวเหนียวมะม่วงสุกหวาน',
    ingredients: 'ข้าวเหนียว, มะม่วง, กะทิ, น้ำตาล, เกลือ',
    status: 'available',
    isPopular: true,
    imageName: '',
    startDate: '2025-11-01',
    endDate: '2025-12-31',
    nutrition: {
      calories: 320,
      protein: 4,
      carbs: 55,
      fat: 10,
      fiber: 2,
      sodium: 150
    },
    dietaryLabels: createDefaultDietaryLabels()
  },
  {
    id: 'MN007',
    name: 'แกงเขียวหวานไก่',
    category: 'Dinner 3',
    price: 85.00,
    description: 'แกงเขียวหวานไก่ต้นตำรับไทย',
    ingredients: 'ไก่, พริกแกงเขียวหวาน, กะทิ, มะเขือพวง, ใบโหระพา',
    status: 'available',
    isPopular: false,
    imageName: '',
    startDate: '2025-10-30',
    endDate: '2025-11-20',
    nutrition: {
      calories: 280,
      protein: 22,
      carbs: 15,
      fat: 16,
      fiber: 3,
      sodium: 750
    },
    dietaryLabels: createDefaultDietaryLabels()
  },
  {
    id: 'MN008',
    name: 'กาแฟเย็น',
    category: 'Breakfast',
    price: 40.00,
    description: 'กาแฟสดชงเย็น',
    ingredients: 'กาแฟ, นม, น้ำตาล, น้ำแข็ง',
    status: 'discontinued',
    isPopular: false,
    imageName: '',
    startDate: '2025-10-24',
    endDate: '2025-10-31',
    nutrition: {
      calories: 120,
      protein: 2,
      carbs: 18,
      fat: 4,
      fiber: 0,
      sodium: 50
    },
    dietaryLabels: createDefaultDietaryLabels()
  }
])

// Computed filtered menus
const filteredMenus = computed(() => {
  let filtered = mockMenus.value

  // Filter by search query
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(menu =>
      menu.id.toLowerCase().includes(query) ||
      menu.name.toLowerCase().includes(query) ||
      menu.category.toLowerCase().includes(query) ||
      menu.description.toLowerCase().includes(query)
    )
  }

  // Filter by category
  if (selectedCategory.value) {
    filtered = filtered.filter(menu => menu.category === selectedCategory.value)
  }

  // Filter by date
  if (selectedDate.value) {
    const selectedDateObj = new Date(selectedDate.value)
    filtered = filtered.filter(menu => {
      if (!menu.startDate || !menu.endDate) return false
      const startDate = new Date(menu.startDate)
      const endDate = new Date(menu.endDate)
      return selectedDateObj >= startDate && selectedDateObj <= endDate
    })
  }

  // Sort by start date (closest first)
  filtered.sort((a, b) => {
    const dateA = a.startDate ? new Date(a.startDate).getTime() : Infinity
    const dateB = b.startDate ? new Date(b.startDate).getTime() : Infinity
    return dateA - dateB
  })

  return filtered
})

// Helper function to format date
const formatDate = (dateString: string) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

// Helper function to get status text
const getStatusText = (status: string) => {
  const statusMap: Record<string, string> = {
    'available': 'พร้อมจำหน่าย',
    'out-of-stock': 'หมดสต็อก',
    'discontinued': 'ยกเลิก'
  }
  return statusMap[status] || status
}

// File upload handlers
const triggerFileInput = () => {
  fileInput.value?.click()
}

const handleFileUpload = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (file) {
    // Check file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: 'ไฟล์ใหญ่เกินไป',
        description: 'กรุณาเลือกไฟล์ที่มีขนาดไม่เกิน 5MB',
        variant: 'destructive'
      })
      return
    }

    // Check file type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp']
    if (!validTypes.includes(file.type)) {
      toast({
        title: 'ประเภทไฟล์ไม่ถูกต้อง',
        description: 'กรุณาเลือกไฟล์ JPEG, PNG หรือ WebP',
        variant: 'destructive'
      })
      return
    }

    menuForm.value.imageName = file.name
  }
}

// CSV import handlers
const triggerCsvInput = () => {
  csvInput.value?.click()
}

const handleCsvUpload = async (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (!file) return

  // Check file type
  if (!file.name.endsWith('.csv')) {
    toast({
      title: 'ประเภทไฟล์ไม่ถูกต้อง',
      description: 'กรุณาเลือกไฟล์ CSV',
      variant: 'destructive'
    })
    return
  }

  try {
    const text = await file.text()
    const lines = text.split('\n').filter(line => line.trim())

    if (lines.length < 2) {
      toast({
        title: 'ไฟล์ว่างเปล่า',
        description: 'ไฟล์ CSV ต้องมีหัวตารางและข้อมูลอย่างน้อย 1 แถว',
        variant: 'destructive'
      })
      return
    }

    // Parse CSV header
    const headers = lines[0].split(',').map(h => h.trim())

    // Parse CSV data
    let importedCount = 0
    let errorCount = 0

    for (let i = 1; i < lines.length; i++) {
      try {
        const values = lines[i].split(',').map(v => v.trim())
        const row: any = {}

        headers.forEach((header, index) => {
          row[header] = values[index] || ''
        })

        // Create menu object from CSV row
        const newMenu: any = {
          id: `MN${String(mockMenus.value.length + 1).padStart(3, '0')}`,
          name: row.name || row.ชื่อเมนู || '',
          category: row.category || row.ช่วงเวลา || slotNames.value[0] || '',
          price: parseFloat(row.price || row.ราคา || '0') || 0,
          description: row.description || row.คำอธิบาย || '',
          ingredients: row.ingredients || row.ส่วนผสม || '',
          status: row.status || row.สถานะ || 'available',
          isPopular: row.isPopular === 'true' || row.ยอดนิยม === 'true' || false,
          imageName: row.imageName || row.ชื่อรูปภาพ || '',
          startDate: row.startDate || row.วันที่เริ่มต้น || '',
          endDate: row.endDate || row.วันที่สิ้นสุด || '',
          nutrition: {
            calories: parseInt(row.calories || row.แคลอรี่ || '0') || 0,
            protein: parseFloat(row.protein || row.โปรตีน || '0') || 0,
            carbs: parseFloat(row.carbs || row.คาร์โบไฮเดรต || '0') || 0,
            fat: parseFloat(row.fat || row.ไขมัน || '0') || 0,
            fiber: parseFloat(row.fiber || row.ใยอาหาร || '0') || 0,
            sodium: parseInt(row.sodium || row.โซเดียม || '0') || 0
          },
          dietaryLabels: createDefaultDietaryLabels()
        }

        // Validate required fields
        if (!newMenu.name || !newMenu.category || !newMenu.startDate || !newMenu.endDate) {
          errorCount++
          continue
        }

        mockMenus.value.push(newMenu)
        importedCount++
      } catch (error) {
        errorCount++
      }
    }

    // Reset file input
    target.value = ''

    // Show result
    if (importedCount > 0) {
      toast({
        title: 'Import สำเร็จ',
        description: `นำเข้า ${importedCount} เมนู${errorCount > 0 ? ` (มีข้อผิดพลาด ${errorCount} แถว)` : ''}`,
      })
    } else {
      toast({
        title: 'Import ไม่สำเร็จ',
        description: `ไม่สามารถนำเข้าข้อมูลได้ กรุณาตรวจสอบรูปแบบไฟล์ CSV`,
        variant: 'destructive'
      })
    }
  } catch (error) {
    toast({
      title: 'เกิดข้อผิดพลาด',
      description: 'ไม่สามารถอ่านไฟล์ CSV ได้',
      variant: 'destructive'
    })
  }
}

// Open add modal
const openAddModal = () => {
  editingMenu.value = null
  activeTab.value = 'basic'
  menuForm.value = createEmptyMenuForm()
  isModalOpen.value = true
}

// Edit menu
const editMenu = (menu: any) => {
  editingMenu.value = menu
  activeTab.value = 'basic'
  const form = createEmptyMenuForm()
  form.name = menu.name || ''
  form.category = typeof menu.category === 'string' ? menu.category : ''
  const price = Number(menu.price)
  form.price = Number.isFinite(price) ? price : 0
  form.description = menu.description || ''
  form.ingredients = menu.ingredients || ''
  if (menu.status === 'available' || menu.status === 'out-of-stock' || menu.status === 'discontinued') {
    form.status = menu.status
  }
  form.isPopular = !!menu.isPopular
  form.imageName = menu.imageName || ''
  form.startDate = menu.startDate || ''
  form.endDate = menu.endDate || ''
  form.nutrition = mergeNutrition(menu.nutrition)
  form.dietaryLabels = mergeDietaryLabels(menu.dietaryLabels)
  menuForm.value = form
  isModalOpen.value = true
}

// Close modal
const closeModal = () => {
  isModalOpen.value = false
  editingMenu.value = null
  activeTab.value = 'basic'
  menuForm.value = createEmptyMenuForm()
}

// Save menu
const saveMenu = () => {
  if (!menuForm.value.name || !menuForm.value.category || !menuForm.value.startDate || !menuForm.value.endDate) {
    toast({
      title: 'ข้อมูลไม่ครบ',
      description: 'กรุณากรอกข้อมูลที่จำเป็นทั้งหมด (ชื่อเมนู, ช่วงเวลา, วันที่เริ่มต้น, วันที่สิ้นสุด)',
      variant: 'destructive'
    })
    return
  }

  if (editingMenu.value) {
    // Update existing menu
    const index = mockMenus.value.findIndex(m => m.id === editingMenu.value.id)
    if (index > -1) {
      mockMenus.value[index] = {
        ...mockMenus.value[index],
        ...menuForm.value
      }
      toast({
        title: 'บันทึกสำเร็จ',
        description: `แก้ไขเมนู ${editingMenu.value.id} เรียบร้อยแล้ว`,
      })
    }
  } else {
    // Add new menu
    const newId = `MN${String(mockMenus.value.length + 1).padStart(3, '0')}`
    mockMenus.value.push({
      id: newId,
      ...menuForm.value
    })
    toast({
      title: 'เพิ่มเมนูสำเร็จ',
      description: `เพิ่มเมนู ${newId} เรียบร้อยแล้ว`,
    })
  }

  closeModal()
}

// Delete menu
const confirmDelete = (menu: any) => {
  if (confirm(`ต้องการลบเมนู ${menu.name} ใช่หรือไม่?`)) {
    const index = mockMenus.value.findIndex(m => m.id === menu.id)
    if (index > -1) {
      mockMenus.value.splice(index, 1)
      toast({
        title: 'ลบสำเร็จ',
        description: `ลบเมนู ${menu.id} เรียบร้อยแล้ว`,
      })
    }
  }
}
</script>
