<template>
  <div class="space-y-6">
    <!-- Create Quality Entry Modal -->
    <div
      v-if="isModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm px-4 py-8"
      @click.self="closeModal"
    >
      <div class="flex w-full max-w-md flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
        <header class="flex items-center justify-between gap-4 border-b px-6 py-6">
          <div>
            <h2 class="text-xl font-semibold">{{ editingEntry ? 'แก้ไขข้อมูลนักกีฬา' : 'เพิ่มรายชื่อนักกีฬา' }}</h2>
            <p class="text-sm text-muted-foreground mt-1">
              {{ editingEntry ? 'แก้ไขชื่อและนามสกุลของนักกีฬา' : 'กรอกชื่อและนามสกุลเพื่อเพิ่มนักกีฬาในรายการ' }}
            </p>
          </div>
          <button
            type="button"
            class="text-muted-foreground hover:text-foreground transition-colors"
            @click="closeModal"
          >
            <XCircle class="h-5 w-5" />
          </button>
        </header>

        <form @submit.prevent="handleSave" class="px-6 py-6 space-y-4">
          <div class="space-y-2">
            <label class="block text-sm font-medium">
              ชื่อ - นามสกุล <span class="text-destructive">*</span>
            </label>
            <Input v-model="form.fullName" placeholder="กรอกชื่อและนามสกุล" required />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-2">
              <label class="block text-sm font-medium">วันที่ลงทะเบียน</label>
              <Input v-model="form.registrationDate" type="date" />
            </div>
            <div class="space-y-2">
              <label class="block text-sm font-medium">เบอร์โทร</label>
              <Input v-model="form.phone" type="tel" placeholder="0XX-XXX-XXXX" />
            </div>
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium">อีเมล</label>
            <Input v-model="form.email" type="email" placeholder="example@email.com" />
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium">อาหารที่แพ้</label>
            <textarea
              v-model="form.allergies"
              class="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              placeholder="ระบุอาหารที่แพ้ (ถ้ามี)"
            ></textarea>
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium">สถานะ</label>
            <div class="flex gap-2">
              <button
                type="button"
                :class="[
                  'flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition-colors',
                  form.isActive
                    ? 'border-success bg-success/10 text-success'
                    : 'border-border hover:bg-muted'
                ]"
                @click="form.isActive = true"
              >
                Active
              </button>
              <button
                type="button"
                :class="[
                  'flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition-colors',
                  !form.isActive
                    ? 'border-destructive bg-destructive/10 text-destructive'
                    : 'border-border hover:bg-muted'
                ]"
                @click="form.isActive = false"
              >
                Inactive
              </button>
            </div>
          </div>

          <div class="flex items-center justify-between border-t pt-5">
            <p class="text-xs text-muted-foreground">
              * ระบบจะบันทึกข้อมูลลงในรายการคุณภาพทันทีที่กดบันทึก
            </p>
            <div class="flex gap-3">
              <button
                type="button"
                class="rounded-md border border-input px-4 py-2 text-sm font-medium hover:bg-accent transition-colors"
                @click="closeModal"
              >
                ยกเลิก
              </button>
              <Button type="submit" class="px-4">
                {{ editingEntry ? 'บันทึกการแก้ไข' : 'บันทึกรายชื่อ' }}
              </Button>
            </div>
          </div>
        </form>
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

    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-foreground">จัดการรายชื่อนักกีฬา</h1>
        <p class="text-muted-foreground mt-1">
          จัดการรายชื่อและมาตรฐานคุณภาพนักกีฬา
        </p>
      </div>
      <div class="flex gap-2">
        <button
          @click="exportToCSV"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-input bg-background hover:bg-accent transition-colors"
        >
          <Download class="h-4 w-4" />
          Export Excel
        </button>
        <button
          @click="triggerCsvInput"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-input bg-background hover:bg-accent transition-colors"
        >
          <FileText class="h-4 w-4" />
          Import Excel
        </button>
        <Button variant="default" class="flex items-center gap-2" @click="openModal">
          <Plus class="mr-2 h-4 w-4" />
          เพิ่มรายการ
        </Button>
      </div>
    </div>

    <div class="grid gap-4 md:grid-cols-3">
      <Card class="shadow-sm hover:shadow-md transition-all duration-200">
        <CardHeader class="pb-2">
          <CardDescription>รายการทั้งหมด</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <Shield class="h-5 w-5 text-primary" />
            <div class="text-2xl font-bold">{{ totalEntries }}</div>
          </div>
        </CardContent>
      </Card>

      <Card class="shadow-sm hover:shadow-md transition-all duration-200">
        <CardHeader class="pb-2">
          <CardDescription>จำนวนผู้ลงทะเบียน</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <UserPlus class="h-5 w-5 text-blue-500" />
            <div class="text-2xl font-bold">{{ totalRegistered }}</div>
          </div>
        </CardContent>
      </Card>

      <Card class="shadow-sm hover:shadow-md transition-all duration-200">
        <CardHeader class="pb-2">
          <CardDescription>จำนวน Active</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <CheckCircle class="h-5 w-5 text-success" />
            <div class="text-2xl font-bold">{{ totalActive }}</div>
          </div>
          <p class="text-xs text-success mt-1">{{ activePercentage }}%</p>
        </CardContent>
      </Card>
    </div>

    <Card class="shadow-sm">
      <CardHeader>
        <CardTitle>รายชื่อนักกีฬา</CardTitle>
        <CardDescription>แสดงรายชื่อที่ผ่านการลงทะเบียนมาตรฐานคุณภาพ</CardDescription>
      </CardHeader>
      <CardContent>
        <div class="relative overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="text-xs uppercase bg-muted">
              <tr>
                <th scope="col" class="px-6 py-3">ลำดับ</th>
                <th scope="col" class="px-6 py-3">ชื่อ - นามสกุล</th>
                <th scope="col" class="px-6 py-3">วันที่ลงทะเบียน</th>
                <th scope="col" class="px-6 py-3">วันที่เพิ่มข้อมูล</th>
                <th scope="col" class="px-6 py-3">เบอร์โทร</th>
                <th scope="col" class="px-6 py-3">อีเมล</th>
                <th scope="col" class="px-6 py-3">อาหารที่แพ้</th>
                <th scope="col" class="px-6 py-3">สถานะ</th>
                <th scope="col" class="px-6 py-3">การดำเนินการ</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(entry, index) in qualityEntries"
                :key="entry.id"
                class="border-b bg-background hover:bg-muted/40 transition-colors"
              >
                <td class="px-6 py-4 text-muted-foreground">{{ index + 1 }}</td>
                <td class="px-6 py-4 font-medium text-foreground">
                  {{ entry.firstName }} {{ entry.lastName }}
                </td>
                <td class="px-6 py-4 text-muted-foreground">
                  {{ formatDate(entry.registrationDate) }}
                </td>
                <td class="px-6 py-4 text-muted-foreground">
                  {{ formatDate(entry.dateAdded) }}
                </td>
                <td class="px-6 py-4 text-muted-foreground">
                  {{ entry.phone }}
                </td>
                <td class="px-6 py-4 text-muted-foreground">
                  {{ entry.email }}
                </td>
                <td class="px-6 py-4 text-muted-foreground">
                  {{ entry.allergies || '-' }}
                </td>
                <td class="px-6 py-4">
                  <span
                    :class="[
                      'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium',
                      entry.isActive
                        ? 'bg-success/10 text-success'
                        : 'bg-muted text-muted-foreground'
                    ]"
                  >
                    <CheckCircle v-if="entry.isActive" class="h-3 w-3" />
                    <XCircle v-else class="h-3 w-3" />
                    {{ entry.isActive ? 'Active' : 'Inactive' }}
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex items-center gap-2">
                    <button
                      @click="editEntry(entry)"
                      class="p-2 hover:bg-primary/10 rounded-md transition-colors"
                      title="แก้ไข"
                    >
                      <Edit class="h-4 w-4 text-primary" />
                    </button>
                    <button
                      @click="confirmDelete(entry)"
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

          <div
            v-if="qualityEntries.length === 0"
            class="mt-6 flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border py-16 text-center text-muted-foreground"
          >
            <Shield class="h-14 w-14 text-primary/30" />
            <p class="text-sm font-medium">ยังไม่มีข้อมูลรายชื่อคุณภาพ</p>
            <p class="text-xs text-muted-foreground">กดปุ่มเพิ่มรายการเพื่อเริ่มเพิ่มรายชื่อ</p>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Shield, CheckCircle, AlertCircle, Plus, XCircle, FileText, Edit, Trash2, Download, UserPlus } from 'lucide-vue-next'
import Card from '@/components/ui/card.vue'
import CardHeader from '@/components/ui/card-header.vue'
import CardTitle from '@/components/ui/card-title.vue'
import CardDescription from '@/components/ui/card-description.vue'
import CardContent from '@/components/ui/card-content.vue'
import Button from '@/components/ui/button.vue'
import Input from '@/components/ui/input.vue'
import { useToast } from '@/composables/useToast'

interface QualityEntry {
  id: string
  firstName: string
  lastName: string
  registrationDate: string
  dateAdded: string
  phone: string
  email: string
  allergies: string
  isActive: boolean
  status: 'passed' | 'pending'
}

const { toast } = useToast()

const qualityEntries = ref<QualityEntry[]>([
  {
    id: 'QL001',
    firstName: 'พรชัย',
    lastName: 'ภักดีธรรม',
    registrationDate: '2025-10-15',
    dateAdded: '2025-10-15',
    phone: '081-234-5678',
    email: 'pornchai@email.com',
    allergies: 'ถั่วลิสง',
    isActive: true,
    status: 'passed'
  },
  {
    id: 'QL002',
    firstName: 'อรทัย',
    lastName: 'วิริยะวงศ์',
    registrationDate: '2025-10-16',
    dateAdded: '2025-10-16',
    phone: '082-345-6789',
    email: 'orathai@email.com',
    allergies: '',
    isActive: true,
    status: 'passed'
  },
  {
    id: 'QL003',
    firstName: 'พชร',
    lastName: 'กิตติสาร',
    registrationDate: '2025-10-17',
    dateAdded: '2025-10-17',
    phone: '083-456-7890',
    email: 'pachon@email.com',
    allergies: 'กุ้ง, ปู',
    isActive: false,
    status: 'pending'
  }
])

// Computed statistics
const totalEntries = computed(() => qualityEntries.value.length)
const totalRegistered = computed(() => qualityEntries.value.length)
const totalActive = computed(() => qualityEntries.value.filter(entry => entry.isActive).length)
const passedCount = computed(() => qualityEntries.value.filter(entry => entry.status === 'passed').length)
const pendingCount = computed(() => qualityEntries.value.filter(entry => entry.status === 'pending').length)

const activePercentage = computed(() => {
  if (totalEntries.value === 0) return 0
  return Math.round((totalActive.value / totalEntries.value) * 100)
})

const passedPercentage = computed(() => {
  if (totalEntries.value === 0) return 0
  return Math.round((passedCount.value / totalEntries.value) * 100)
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

const isModalOpen = ref(false)
const editingEntry = ref<QualityEntry | null>(null)
const csvInput = ref<HTMLInputElement | null>(null)
const form = ref({
  fullName: '',
  registrationDate: '',
  phone: '',
  email: '',
  allergies: '',
  isActive: true
})

const openModal = () => {
  editingEntry.value = null
  form.value = {
    fullName: '',
    registrationDate: '',
    phone: '',
    email: '',
    allergies: '',
    isActive: true
  }
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
  editingEntry.value = null
}

const handleSave = () => {
  const trimmedName = form.value.fullName?.trim() ?? ''

  if (!trimmedName) {
    toast({
      title: 'ข้อมูลไม่ครบ',
      description: 'กรุณากรอกชื่อและนามสกุล',
      variant: 'destructive'
    })
    return
  }

  const nameParts = trimmedName.split(/\s+/)
  if (nameParts.length < 2) {
    toast({
      title: 'ข้อมูลไม่ครบ',
      description: 'กรุณากรอกทั้งชื่อและนามสกุล',
      variant: 'destructive'
    })
    return
  }

  // Split full name into first and last name
  const firstName = nameParts[0] || ''
  const lastName = nameParts.slice(1).join(' ') || ''

  if (editingEntry.value) {
    // Update existing entry
    const index = qualityEntries.value.findIndex(e => e.id === editingEntry.value!.id)
    if (index > -1) {
      qualityEntries.value[index] = {
        ...qualityEntries.value[index],
        firstName: firstName,
        lastName: lastName,
        registrationDate: form.value.registrationDate,
        phone: form.value.phone,
        email: form.value.email,
        allergies: form.value.allergies,
        isActive: form.value.isActive
      }

      toast({
        title: 'แก้ไขข้อมูลสำเร็จ',
        description: `แก้ไขข้อมูล ${trimmedName} เรียบร้อยแล้ว`
      })
    }
  } else {
    // Add new entry
    const now = new Date().toISOString().split('T')[0]
    qualityEntries.value.push({
      id: `QL${String(qualityEntries.value.length + 1).padStart(3, '0')}`,
      firstName: firstName,
      lastName: lastName,
      registrationDate: form.value.registrationDate,
      dateAdded: now,
      phone: form.value.phone,
      email: form.value.email,
      allergies: form.value.allergies,
      isActive: form.value.isActive,
      status: 'passed'
    })

    toast({
      title: 'เพิ่มรายชื่อสำเร็จ',
      description: `เพิ่ม ${trimmedName} เข้ารายการคุณภาพแล้ว`
    })
  }

  closeModal()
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

        // Create quality entry object from CSV row
        const now = new Date().toISOString().split('T')[0]
        const newEntry: QualityEntry = {
          id: `QL${String(qualityEntries.value.length + 1).padStart(3, '0')}`,
          firstName: row.firstName || row.ชื่อ || '',
          lastName: row.lastName || row.นามสกุล || '',
          registrationDate: row.registrationDate || row.วันที่ลงทะเบียน || now,
          dateAdded: now,
          phone: row.phone || row.เบอร์โทร || '',
          email: row.email || row.อีเมล || '',
          allergies: row.allergies || row.อาหารที่แพ้ || '',
          isActive: row.isActive === 'true' || row.isActive === '1' || true,
          status: (row.status || row.สถานะ || 'passed') as 'passed' | 'pending'
        }

        // Validate required fields
        if (!newEntry.firstName || !newEntry.lastName || !newEntry.phone || !newEntry.email) {
          errorCount++
          continue
        }

        qualityEntries.value.push(newEntry)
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
        description: `นำเข้า ${importedCount} รายการ${errorCount > 0 ? ` (มีข้อผิดพลาด ${errorCount} แถว)` : ''}`,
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

// Edit entry
const editEntry = (entry: QualityEntry) => {
  editingEntry.value = entry
  form.value = {
    fullName: `${entry.firstName} ${entry.lastName}`.trim(),
    registrationDate: entry.registrationDate,
    phone: entry.phone,
    email: entry.email,
    allergies: entry.allergies,
    isActive: entry.isActive
  }
  isModalOpen.value = true
}

// Delete entry
const confirmDelete = (entry: QualityEntry) => {
  if (confirm(`ต้องการลบนักกีฬา ${entry.firstName} ${entry.lastName} ใช่หรือไม่?`)) {
    const index = qualityEntries.value.findIndex(e => e.id === entry.id)
    if (index > -1) {
      qualityEntries.value.splice(index, 1)
      toast({
        title: 'ลบรายชื่อสำเร็จ',
        description: `ลบ ${entry.firstName} ${entry.lastName} เรียบร้อยแล้ว`
      })
    }
  }
}

// Export to CSV
const exportToCSV = () => {
  try {
    // Create CSV header
    const headers = ['ลำดับ', 'ชื่อ', 'นามสกุล', 'วันที่ลงทะเบียน', 'วันที่เพิ่มข้อมูล', 'เบอร์โทร', 'อีเมล', 'อาหารที่แพ้', 'สถานะ', 'Active/Inactive']

    // Create CSV rows
    const rows = qualityEntries.value.map((entry, index) => [
      index + 1,
      entry.firstName,
      entry.lastName,
      entry.registrationDate,
      entry.dateAdded,
      entry.phone,
      entry.email,
      entry.allergies || '-',
      entry.status === 'passed' ? 'ผ่านมาตรฐาน' : 'รอดำเนินการ',
      entry.isActive ? 'Active' : 'Inactive'
    ])

    // Combine headers and rows
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n')

    // Add BOM for Excel to recognize UTF-8
    const BOM = '\uFEFF'
    const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' })

    // Create download link
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `รายชื่อนักกีฬา_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    toast({
      title: 'Export สำเร็จ',
      description: `ส่งออกข้อมูล ${qualityEntries.value.length} รายการเรียบร้อยแล้ว`
    })
  } catch (error) {
    toast({
      title: 'เกิดข้อผิดพลาด',
      description: 'ไม่สามารถส่งออกข้อมูลได้',
      variant: 'destructive'
    })
  }
}
</script>
