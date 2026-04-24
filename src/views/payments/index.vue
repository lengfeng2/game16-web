<template>
  <div>
    <n-card title="回款管理">
      <template #header-extra>
        <n-space>
          <n-button type="primary" @click="showAddModal = true">
            <template #icon>
              <n-icon><add-outline /></n-icon>
            </template>
            新增回款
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
        <n-form-item label="回款编号">
          <n-input v-model:value="searchForm.paymentNo" placeholder="请输入回款编号" clearable />
        </n-form-item>
        <n-form-item label="客户名称">
          <n-input v-model:value="searchForm.customerName" placeholder="请输入客户名称" clearable />
        </n-form-item>
        <n-form-item label="状态">
          <n-select
            v-model:value="searchForm.status"
            placeholder="请选择状态"
            :options="statusOptions"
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
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useMessage, DataTableColumns } from 'naive-ui'
import { AddOutline, DownloadOutline, EyeOutline, CreateOutline, TrashOutline } from '@vicons/ionicons5'
import { mockPayments } from '@/mock'

interface Payment {
  id: number
  paymentNo: string
  contractNo: string
  customerName: string
  amount: number
  paymentType: string
  status: string
  receivedDate: string
  dueDate: string
  operator: string
}

const message = useMessage()

const loading = ref(false)
const showAddModal = ref(false)

const searchForm = reactive({
  paymentNo: '',
  customerName: '',
  status: ''
})

const pagination = reactive({
  page: 1,
  pageSize: 10,
  itemCount: mockPayments.length,
  showSizePicker: true,
  pageSizes: [10, 20, 50, 100],
  prefix: (info: any) => `共 ${info.itemCount} 条数据`
})

const statusOptions = [
  { label: '待回款', value: 'pending' },
  { label: '已回款', value: 'received' },
  { label: '逾期', value: 'overdue' }
]

const getStatusText = (status?: string) => {
  const map: Record<string, string> = {
    pending: '待回款',
    received: '已回款',
    overdue: '逾期'
  }
  return status ? map[status] : '-'
}

const getStatusType = (status?: string) => {
  const map: Record<string, any> = {
    pending: 'warning',
    received: 'success',
    overdue: 'error'
  }
  return status ? map[status] : 'default'
}

const filteredData = computed(() => {
  return mockPayments.filter(item => {
    const matchNo = !searchForm.paymentNo || item.paymentNo.includes(searchForm.paymentNo)
    const matchName = !searchForm.customerName || item.customerName.includes(searchForm.customerName)
    const matchStatus = !searchForm.status || item.status === searchForm.status
    return matchNo && matchName && matchStatus
  })
})

const tableData = computed(() => {
  const start = (pagination.page - 1) * pagination.pageSize
  const end = start + pagination.pageSize
  return filteredData.value.slice(start, end)
})

const columns: DataTableColumns<Payment> = [
  { title: 'ID', key: 'id', width: 80 },
  { title: '回款编号', key: 'paymentNo', width: 140 },
  { title: '合同编号', key: 'contractNo', width: 140 },
  { title: '客户名称', key: 'customerName', width: 150 },
  {
    title: '回款金额',
    key: 'amount',
    width: 120,
    render: (row) => (
      <n-text type="success" strong>¥{row.amount.toLocaleString()}</n-text>
    )
  },
  { title: '回款类型', key: 'paymentType', width: 100 },
  {
    title: '状态',
    key: 'status',
    width: 100,
    render: (row) => (
      <n-tag type={getStatusType(row.status)} size="small">
        {getStatusText(row.status)}
      </n-tag>
    )
  },
  { title: '到账日期', key: 'receivedDate', width: 120, render: (row) => row.receivedDate || '-' },
  { title: '到期日期', key: 'dueDate', width: 120 },
  { title: '操作人', key: 'operator', width: 100 },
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
  searchForm.paymentNo = ''
  searchForm.customerName = ''
  searchForm.status = ''
  pagination.page = 1
  pagination.itemCount = mockPayments.length
}

const handleView = (row: Payment) => {
  message.info('查看回款详情')
}

const handleEdit = (row: Payment) => {
  message.info('编辑回款功能')
}

const handleDelete = (row: Payment) => {
  message.success(`删除回款记录`)
}

const exportData = () => {
  message.success('导出功能已触发')
}
</script>
