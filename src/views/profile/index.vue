<template>
  <div>
    <n-grid :cols="24" :x-gap="16" :y-gap="16">
      <n-gi :span="8">
        <n-card>
          <div style="text-align: center; padding: 20px">
            <n-avatar :size="100" round :src="userStore.userInfo?.avatar">
              <n-icon :size="50">
                <person-outline />
              </n-icon>
            </n-avatar>
            <n-h3 style="margin: 16px 0 8px 0">{{ userStore.userInfo?.name }}</n-h3>
            <n-tag size="large" type="success">{{ userStore.userInfo?.role }}</n-tag>
            <div style="margin-top: 20px">
              <n-divider>基本信息</n-divider>
              <n-descriptions :column="1" label-placement="left" label-align="right">
                <n-descriptions-item label="用户名">{{ userStore.userInfo?.username }}</n-descriptions-item>
                <n-descriptions-item label="邮箱">{{ userStore.userInfo?.email }}</n-descriptions-item>
                <n-descriptions-item label="手机号">{{ userStore.userInfo?.phone }}</n-descriptions-item>
                <n-descriptions-item label="部门">{{ userStore.userInfo?.department }}</n-descriptions-item>
              </n-descriptions>
            </div>
          </div>
        </n-card>
      </n-gi>

      <n-gi :span="16">
        <n-tabs v-model:value="activeTab" type="line">
          <n-tab-pane name="info" tab="个人信息">
            <n-card>
              <n-form
                ref="formRef"
                :model="formData"
                :rules="rules"
                label-placement="left"
                label-width="100"
              >
                <n-form-item label="用户名" path="username">
                  <n-input v-model:value="formData.username" placeholder="请输入用户名" />
                </n-form-item>
                <n-form-item label="姓名" path="name">
                  <n-input v-model:value="formData.name" placeholder="请输入姓名" />
                </n-form-item>
                <n-form-item label="邮箱" path="email">
                  <n-input v-model:value="formData.email" placeholder="请输入邮箱" />
                </n-form-item>
                <n-form-item label="手机号" path="phone">
                  <n-input v-model:value="formData.phone" placeholder="请输入手机号" />
                </n-form-item>
                <n-form-item label="部门">
                  <n-select
                    v-model:value="formData.department"
                    placeholder="请选择部门"
                    :options="departmentOptions"
                  />
                </n-form-item>
                <n-form-item>
                  <n-space>
                    <n-button type="primary" @click="handleSave">保存修改</n-button>
                    <n-button @click="handleReset">重置</n-button>
                  </n-space>
                </n-form-item>
              </n-form>
            </n-card>
          </n-tab-pane>

          <n-tab-pane name="security" tab="安全设置">
            <n-card>
              <n-form
                ref="passwordFormRef"
                :model="passwordForm"
                :rules="passwordRules"
                label-placement="left"
                label-width="120"
              >
                <n-form-item label="原密码" path="oldPassword">
                  <n-input
                    v-model:value="passwordForm.oldPassword"
                    type="password"
                    placeholder="请输入原密码"
                    show-password-on="click"
                  />
                </n-form-item>
                <n-form-item label="新密码" path="newPassword">
                  <n-input
                    v-model:value="passwordForm.newPassword"
                    type="password"
                    placeholder="请输入新密码（至少6位）"
                    show-password-on="click"
                  />
                </n-form-item>
                <n-form-item label="确认新密码" path="confirmPassword">
                  <n-input
                    v-model:value="passwordForm.confirmPassword"
                    type="password"
                    placeholder="请再次输入新密码"
                    show-password-on="click"
                  />
                </n-form-item>
                <n-form-item>
                  <n-space>
                    <n-button type="primary" @click="handleChangePassword">修改密码</n-button>
                  </n-space>
                </n-form-item>
              </n-form>
            </n-card>
          </n-tab-pane>

          <n-tab-pane name="logs" tab="登录日志">
            <n-card>
              <n-data-table
                :columns="logColumns"
                :data="loginLogs"
                :pagination="logPagination"
                row-key="id"
              />
            </n-card>
          </n-tab-pane>
        </n-tabs>
      </n-gi>
    </n-grid>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useMessage, FormInst, FormRules, DataTableColumns } from 'naive-ui'
import { PersonOutline } from '@vicons/ionicons5'
import { useUserStore } from '@/stores/user'

const message = useMessage()
const userStore = useUserStore()

const formRef = ref<FormInst | null>(null)
const passwordFormRef = ref<FormInst | null>(null)
const activeTab = ref('info')

const formData = reactive({
  username: '',
  name: '',
  email: '',
  phone: '',
  department: ''
})

const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const departmentOptions = [
  { label: '技术部', value: '技术部' },
  { label: '销售部', value: '销售部' },
  { label: '市场部', value: '市场部' },
  { label: '财务部', value: '财务部' },
  { label: '人事部', value: '人事部' }
]

const rules: FormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ]
}

const passwordRules: FormRules = {
  oldPassword: [
    { required: true, message: '请输入原密码', trigger: 'blur' }
  ],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, message: '密码长度至少6位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认新密码', trigger: 'blur' },
    {
      validator: (_rule, value) => {
        if (value !== passwordForm.newPassword) {
          return new Error('两次输入的密码不一致')
        }
        return true
      },
      trigger: 'blur'
    }
  ]
}

const loginLogs = [
  { id: 1, ip: '192.168.1.100', location: '北京市朝阳区', device: 'Windows 10 - Chrome', loginTime: '2024-01-25 09:30:00', status: 'success' },
  { id: 2, ip: '192.168.1.101', location: '北京市海淀区', device: 'MacOS - Safari', loginTime: '2024-01-24 18:20:00', status: 'success' },
  { id: 3, ip: '192.168.1.102', location: '上海市浦东新区', device: 'Android - Chrome', loginTime: '2024-01-24 14:15:00', status: 'success' },
  { id: 4, ip: '192.168.1.103', location: '未知', device: 'Windows 10 - Firefox', loginTime: '2024-01-23 20:00:00', status: 'failed' },
  { id: 5, ip: '192.168.1.104', location: '广州市天河区', device: 'iOS - Safari', loginTime: '2024-01-23 10:45:00', status: 'success' }
]

const logColumns: DataTableColumns = [
  { title: 'ID', key: 'id', width: 80 },
  { title: '登录IP', key: 'ip', width: 150 },
  { title: '登录地点', key: 'location', width: 150 },
  { title: '设备信息', key: 'device', width: 200 },
  { title: '登录时间', key: 'loginTime', width: 180 },
  {
    title: '登录状态',
    key: 'status',
    width: 100,
    render: (row) => {
      return (
        <n-tag type={row.status === 'success' ? 'success' : 'error'} size="small">
          {row.status === 'success' ? '成功' : '失败'}
        </n-tag>
      )
    }
  }
]

const logPagination = {
  page: 1,
  pageSize: 10,
  itemCount: loginLogs.length,
  showSizePicker: true,
  pageSizes: [10, 20, 50],
  prefix: (info: any) => `共 ${info.itemCount} 条记录`
}

const handleSave = () => {
  formRef.value?.validate((errors) => {
    if (!errors) {
      if (userStore.userInfo) {
        userStore.setUserInfo({
          ...userStore.userInfo,
          ...formData
        })
      }
      message.success('保存成功')
    }
  })
}

const handleReset = () => {
  if (userStore.userInfo) {
    formData.username = userStore.userInfo.username
    formData.name = userStore.userInfo.name
    formData.email = userStore.userInfo.email
    formData.phone = userStore.userInfo.phone
    formData.department = userStore.userInfo.department
  }
}

const handleChangePassword = () => {
  passwordFormRef.value?.validate((errors) => {
    if (!errors) {
      if (passwordForm.oldPassword !== 'admin123') {
        message.error('原密码错误')
        return
      }
      message.success('密码修改成功')
      passwordForm.oldPassword = ''
      passwordForm.newPassword = ''
      passwordForm.confirmPassword = ''
    }
  })
}

onMounted(() => {
  if (userStore.userInfo) {
    formData.username = userStore.userInfo.username
    formData.name = userStore.userInfo.name
    formData.email = userStore.userInfo.email
    formData.phone = userStore.userInfo.phone
    formData.department = userStore.userInfo.department
  }
})
</script>
