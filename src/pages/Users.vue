<template>
  <div class="space-y-6">
    <!-- Create User Modal -->
    <div
      v-if="isModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm px-4 py-8"
      @click.self="closeModal"
    >
      <div class="flex w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
        <header class="flex items-center justify-between gap-4 border-b px-6 py-6">
          <div>
            <h2 class="text-xl font-semibold">{{ editingUser ? 'แก้ไขข้อมูลผู้ใช้' : 'เพิ่มผู้ใช้ใหม่' }}</h2>
            <p class="text-sm text-muted-foreground mt-1">
              {{ editingUser ? 'แก้ไขข้อมูลผู้ใช้งานในระบบ' : 'สร้างบัญชีผู้ใช้งานสำหรับผู้ดูแลระบบหรือแคชเชียร์' }}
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

        <form @submit.prevent="handleSaveUser" class="px-6 py-6 space-y-5">
          <div class="grid gap-4 md:grid-cols-2">
            <div class="space-y-2">
              <label class="block text-sm font-medium">ชื่อ</label>
              <Input v-model="userForm.firstName" placeholder="ชื่อผู้ใช้งาน" required />
            </div>
            <div class="space-y-2">
              <label class="block text-sm font-medium">นามสกุล</label>
              <Input v-model="userForm.lastName" placeholder="นามสกุลผู้ใช้งาน" required />
            </div>
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium">ชื่อผู้ใช้ (Username)</label>
            <Input v-model="userForm.username" placeholder="เช่น admin01" required />
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium">รหัสผ่าน (Password)</label>
            <Input v-model="userForm.password" type="password" placeholder="กำหนดรหัสผ่าน" required />
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium">บทบาทผู้ใช้งาน</label>
            <div class="flex gap-2">
              <button
                type="button"
                :class="[
                  'flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition-colors',
                  userForm.role === 'admin'
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:bg-muted'
                ]"
                @click="userForm.role = 'admin'"
              >
                ผู้ดูแลระบบ (Admin)
              </button>
              <button
                type="button"
                :class="[
                  'flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition-colors',
                  userForm.role === 'cashier'
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:bg-muted'
                ]"
                @click="userForm.role = 'cashier'"
              >
                แคชเชียร์ (Cashier)
              </button>
            </div>
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium">สถานะบัญชี</label>
            <div class="flex gap-2">
              <button
                type="button"
                :class="[
                  'flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition-colors',
                  userForm.status === 'active'
                    ? 'border-primary bg-success/10 text-success'
                    : 'border-border hover:bg-muted'
                ]"
                @click="userForm.status = 'active'"
              >
                เปิดใช้งาน (Active)
              </button>
              <button
                type="button"
                :class="[
                  'flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition-colors',
                  userForm.status === 'inactive'
                    ? 'border-border bg-muted text-muted-foreground'
                    : 'border-border hover:bg-muted'
                ]"
                @click="userForm.status = 'inactive'"
              >
                ปิดใช้งาน (Inactive)
              </button>
            </div>
          </div>

          <div class="flex items-center justify-between border-t pt-6">
            <p class="text-xs text-muted-foreground">
              * กรอกข้อมูลให้ครบถ้วน ระบบจะสร้างผู้ใช้ใหม่ทันทีเมื่อบันทึก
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
                {{ editingUser ? 'บันทึกการแก้ไข' : 'บันทึกผู้ใช้งาน' }}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>

    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-foreground">ผู้ใช้งาน</h1>
        <p class="text-muted-foreground mt-1">
          จัดการข้อมูลผู้ใช้งานในระบบ
        </p>
      </div>
      <Button variant="default" class="flex items-center gap-2" @click="openModal">
        <UserPlus class="mr-2 h-4 w-4" />
        เพิ่มผู้ใช้ใหม่
      </Button>
    </div>

    <div class="grid gap-4 md:grid-cols-4">
      <Card class="shadow-sm hover:shadow-md transition-all duration-200">
        <CardHeader class="pb-2">
          <CardDescription>ผู้ใช้ทั้งหมด</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <Users class="h-5 w-5 text-primary" />
            <div class="text-2xl font-bold">{{ totalUsers }}</div>
          </div>
        </CardContent>
      </Card>

      <Card class="shadow-sm hover:shadow-md transition-all duration-200">
        <CardHeader class="pb-2">
          <CardDescription>ผู้ดูแลระบบ (Admin)</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <Shield class="h-5 w-5 text-warning" />
            <div class="text-2xl font-bold">{{ adminCount }}</div>
          </div>
        </CardContent>
      </Card>

      <Card class="shadow-sm hover:shadow-md transition-all duration-200">
        <CardHeader class="pb-2">
          <CardDescription>แคชเชียร์ (Cashier)</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <div class="h-2 w-2 rounded-full bg-success animate-pulse"></div>
            <div class="text-2xl font-bold">{{ cashierCount }}</div>
          </div>
        </CardContent>
      </Card>

      <Card class="shadow-sm hover:shadow-md transition-all duration-200">
        <CardHeader class="pb-2">
          <CardDescription>สร้างล่าสุด</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-2">
            <UserPlus class="h-5 w-5 text-primary" />
            <div class="text-2xl font-bold">
              {{ latestUser ? `${latestUser.firstName} ${latestUser.lastName}` : '—' }}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>

    <Card class="shadow-sm">
      <CardHeader>
        <CardTitle>รายชื่อผู้ใช้งาน</CardTitle>
        <CardDescription>แสดงผู้ใช้งานทั้งหมดในระบบ พร้อมสิทธิ์การเข้าถึง</CardDescription>
      </CardHeader>
      <CardContent>
        <div class="relative overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="text-xs uppercase bg-muted">
              <tr>
                <th scope="col" class="px-6 py-3">ชื่อ - นามสกุล</th>
                <th scope="col" class="px-6 py-3">ชื่อผู้ใช้</th>
                <th scope="col" class="px-6 py-3">บทบาท</th>
                <th scope="col" class="px-6 py-3">สถานะ</th>
                <th scope="col" class="px-6 py-3">การดำเนินการ</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="user in users"
                :key="user.id"
                class="border-b bg-background hover:bg-muted/40 transition-colors"
              >
                <td class="px-6 py-4 font-medium text-foreground">
                  {{ user.firstName }} {{ user.lastName }}
                </td>
                <td class="px-6 py-4 text-muted-foreground">
                  {{ user.username }}
                </td>
                <td class="px-6 py-4">
                  <span
                    :class="[
                      'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium',
                      user.role === 'admin'
                        ? 'bg-primary/10 text-primary'
                        : 'bg-secondary/20 text-secondary-foreground'
                    ]"
                  >
                    {{ user.role === 'admin' ? 'ผู้ดูแลระบบ' : 'แคชเชียร์' }}
                  </span>
                </td>
                <td class="px-6 py-4">
                  <span
                    :class="[
                      'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium',
                      user.status === 'active'
                        ? 'bg-success/10 text-success'
                        : 'bg-muted text-muted-foreground'
                    ]"
                  >
                    {{ user.status === 'active' ? 'เปิดใช้งาน' : 'ปิดใช้งาน' }}
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex items-center gap-2">
                    <button
                      @click="editUser(user)"
                      class="p-2 hover:bg-primary/10 rounded-md transition-colors"
                      title="แก้ไข"
                    >
                      <Edit class="h-4 w-4 text-primary" />
                    </button>
                    <button
                      @click="confirmDelete(user)"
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
            v-if="users.length === 0"
            class="py-16 text-center text-muted-foreground border border-dashed border-border rounded-lg mt-4"
          >
            ยังไม่มีผู้ใช้งานในระบบ
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Users, UserPlus, Shield, XCircle, Edit, Trash2 } from 'lucide-vue-next'
import Card from '@/components/ui/card.vue'
import CardHeader from '@/components/ui/card-header.vue'
import CardTitle from '@/components/ui/card-title.vue'
import CardDescription from '@/components/ui/card-description.vue'
import CardContent from '@/components/ui/card-content.vue'
import Button from '@/components/ui/button.vue'
import Input from '@/components/ui/input.vue'
import { useToast } from '@/composables/useToast'

interface UserRecord {
  id: string
  firstName: string
  lastName: string
  username: string
  role: 'admin' | 'cashier'
  password: string
  status: 'active' | 'inactive'
}

const { toast } = useToast()

const users = ref<UserRecord[]>([
  { id: 'USR001', firstName: 'สมพร', lastName: 'มหาดล', username: 'admin01', role: 'admin', password: '••••••••', status: 'active' },
  { id: 'USR002', firstName: 'สายฝน', lastName: 'ศรีวงศ์', username: 'cashier01', role: 'cashier', password: '••••••••', status: 'active' },
  { id: 'USR003', firstName: 'กิตติ', lastName: 'โภชน์รักษา', username: 'cashier02', role: 'cashier', password: '••••••••', status: 'inactive' }
])

const isModalOpen = ref(false)
const editingUser = ref<UserRecord | null>(null)
const userForm = ref({
  firstName: '',
  lastName: '',
  username: '',
  password: '',
  role: 'admin' as 'admin' | 'cashier',
  status: 'active' as 'active' | 'inactive'
})

const totalUsers = computed(() => users.value.length)
const adminCount = computed(() => users.value.filter(user => user.role === 'admin').length)
const cashierCount = computed(() => users.value.filter(user => user.role === 'cashier').length)
const latestUser = computed(() => users.value.at(-1) ?? null)

const resetForm = () => {
  userForm.value = {
    firstName: '',
    lastName: '',
    username: '',
    password: '',
    role: 'admin',
    status: 'active'
  }
}

const openModal = () => {
  editingUser.value = null
  resetForm()
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
  editingUser.value = null
}

const handleSaveUser = () => {
  if (!userForm.value.firstName || !userForm.value.lastName || !userForm.value.username || !userForm.value.password) {
    toast({
      title: 'ข้อมูลไม่ครบ',
      description: 'กรุณากรอกข้อมูลผู้ใช้ให้ครบทุกช่อง',
      variant: 'destructive'
    })
    return
  }

  if (editingUser.value) {
    // Update existing user
    const index = users.value.findIndex(u => u.id === editingUser.value!.id)
    if (index > -1) {
      users.value[index] = {
        ...users.value[index],
        firstName: userForm.value.firstName.trim(),
        lastName: userForm.value.lastName.trim(),
        username: userForm.value.username.trim(),
        password: userForm.value.password,
        role: userForm.value.role,
        status: userForm.value.status
      }

      toast({
        title: 'แก้ไขข้อมูลสำเร็จ',
        description: `แก้ไขข้อมูล ${userForm.value.firstName} ${userForm.value.lastName} เรียบร้อยแล้ว`
      })
    }
  } else {
    // Add new user
    const newUser: UserRecord = {
      id: `USR${String(users.value.length + 1).padStart(3, '0')}`,
      firstName: userForm.value.firstName.trim(),
      lastName: userForm.value.lastName.trim(),
      username: userForm.value.username.trim(),
      password: userForm.value.password,
      role: userForm.value.role,
      status: userForm.value.status
    }

    users.value.push(newUser)

    toast({
      title: 'เพิ่มผู้ใช้สำเร็จ',
      description: `สร้างบัญชีสำหรับ ${newUser.firstName} ${newUser.lastName} เรียบร้อยแล้ว`
    })
  }

  closeModal()
}

const editUser = (user: UserRecord) => {
  editingUser.value = user
  userForm.value = {
    firstName: user.firstName,
    lastName: user.lastName,
    username: user.username,
    password: user.password,
    role: user.role,
    status: user.status
  }
  isModalOpen.value = true
}

const confirmDelete = (user: UserRecord) => {
  if (confirm(`ต้องการลบผู้ใช้ ${user.firstName} ${user.lastName} ใช่หรือไม่?`)) {
    const index = users.value.findIndex(u => u.id === user.id)
    if (index > -1) {
      users.value.splice(index, 1)
      toast({
        title: 'ลบผู้ใช้สำเร็จ',
        description: `ลบ ${user.firstName} ${user.lastName} เรียบร้อยแล้ว`
      })
    }
  }
}
</script>
