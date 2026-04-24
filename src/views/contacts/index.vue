<template>
  <div>
    <n-card title="联系人管理">
      <template #header-extra>
        <n-space>
          <n-button type="primary" @click="showAddModal = true">
            <template #icon>
              <n-icon><add-outline /></n-icon>
            </template>
            新增联系人
          </n-button>
          <n-button @click="exportData">
            <template #icon>
              <n-icon><download-outline /></n-icon>
            </template>
            导出
          </n-button>
        </n-space>
      </template>

      <n-form :model="searchForm" inline style="margin-bottom: 16px">
        <n-form-item label="姓名">
          <n-input v-model:value="searchForm.name" placeholder="请输入姓名" clearable />
        </n-form-item>
        <n-form-item label="所属客户">
          <n-select
            v-model:value="searchForm.customerName"
            placeholder="请选择客户"
            :options="customerOptions"
            clearable
          />
        </n-form-item>
        <n-form-item>
          <n-space>
            <n-button type="primary" @click="handleSearch">搜索</n-button>
            <n-button @click="handleReset">重置</n-button>
          </n-space>
        </n-form-item>
      </n-form>

      <n-data-table
        :columns="columns"
        :data="tableData"
        :pagination="pagination"
        :loading="loading"
        row-key="id"
      />
    </n-card>

    <n-modal
      v-model:show="showDetailModal"
      preset="dialog"
      title="联系人详情"
      style="width: 600px"
    >
      <n-descriptions :column="2" label-placement="left">
        <n-descriptions-item label="姓名">{{ currentItem?.name }}</n-descriptions-item>
        <n-descriptions-item label="职位">{{ currentItem?.position }}</n-descriptions-item>
        <n-descriptions-item label="电话">{{ currentItem?.phone }}</n-descriptions-item>
        <n-descriptions-item label="邮箱">{{ currentItem?.email }}</n-descriptions-item>
        <n-descriptions-item label="所属客户">{{ currentItem?.customerName }}</n-descriptions-item>
        <n-descriptions-item label="部门">{{ currentItem?.department }}</n-descriptions-item>
        <n-descriptions-item label="生日">{{ currentItem?.birthday }}</n-descriptions-item>
        <n-descriptions-item label="创建时间">{{ currentItem?.createTime }}</n-descriptions-item>
        <n-descriptions-item label="备注" :span="2">{{ currentItem?.note }}</n-descriptions-item>
      </n-descriptions>
      <template #action>
        <n-space justify="end">
          <n-button @click="showDetailModal = false">关闭</n-button>
        </n-space>
      </template>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useMessage, DataTableColumns } from 'naive-ui'
import { AddOutline, DownloadOutline, EyeOutline, CreateOutline, TrashOutline } from '@vicons/ionicons5'
import { mockContacts, mockCustomers } from '@/mock'

interface Contact {
  id: number
  name: string
  phone: string
  email: string
  position: string
  customerName: string
  department: string
  birthday: string
  createTime: string
  note: string
}

const message = useMessage()

const loading = ref(false)
const showAddModal = ref(false)
const showDetailModal = ref(false)
const currentItem = ref<Contact | null>(null)

const searchForm = reactive({
  name: '',
  customerName: ''
})

const pagination = reactive({
  page: 1,
  pageSize: 10,
  itemCount: mockContacts.length,
  showSizePicker: true,
  pageSizes: [10, 20, 50, 100],
  prefix: (info: any) => `共 ${info.itemCount} 条数据`
})

const customerOptions = mockCustomers.map(c => ({ label: c.name, value: c.name }))

const filteredData = computed(() => {
  return mockContacts.filter(item => {
    const matchName = !searchForm.name || item.name.includes(searchForm.name)
    const matchCustomer = !searchForm.customerName || item.customerName === searchForm.customerName
    return matchName && matchCustomer
  })
})

const tableData = computed(() => {
  const start = (pagination.page - 1) * pagination.pageSize
  const end = start + pagination.pageSize
  return filteredData.value.slice(start, end)
})

const columns: DataTableColumns<Contact> = [
  { title: 'ID', key: 'id', width: 80 },
  { title: '姓名', key: 'name', width: 120 },
  { title: '电话', key: 'phone', width: 130 },
  { title: '邮箱', key: 'email', width: 180 },
  { title: '职位', key: 'position', width: 120 },
  { title: '所属客户', key: 'customerName', width: 150 },
  { title: '部门', key: 'department', width: 120 },
  { title: '生日', key: 'birthday', width: 120 },
  { title: '创建时间', key: 'createTime', width: 120 },
  {
    title: '操作',
    key: 'actions',
    width: 180,
    fixed: 'right',
    render: (row) => (
      <n-space>
        <n-button text type="primary" size="small" onClick={() => handleView(row)}>
          <n-icon><EyeOutline /></n-icon>
        </n-button>
        <n-button text type="warning" size="small" onClick={() => handleEdit(row)}>
          <n-icon><CreateOutline /></n-icon>
        </n-button>
        <n-button text type="error" size="small" onClick={() => handleDelete(row)}>
          <n-icon><TrashOutline /></n-icon>
        </n-button>
      </n-space>
    )
  }
]

const handleSearch = () => {
  pagination.page = 1
  pagination.itemCount = filteredData.value.length
  message.success('搜索完成')
}

const handleReset = () => {
  searchForm.name = ''
  searchForm.customerName = ''
  pagination.page = 1
  pagination.itemCount = mockContacts.length
}

const handleView = (row: Contact) => {
  currentItem.value = row
  showDetailModal.value = true
}

const handleEdit = (row: Contact) => {
  message.info('编辑联系人功能')
}

const handleDelete = (row: Contact) => {
  message.success(`删除联系人: ${row.name}`)
}

const exportData = () => {
  message.success('导出功能已触发')
}
</script>
