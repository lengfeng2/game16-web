<template>
  <div>
    <n-card title="合同订单">
      <template #header-extra>
        <n-space>
          <n-button type="primary" @click="showAddModal = true">
            <template #icon>
              <n-icon><add-outline /></n-icon>
            </template>
            新增合同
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
        <n-form-item label="合同编号">
          <n-input v-model:value="searchForm.contractNo" placeholder="请输入合同编号" clearable />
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

    <n-modal
      v-model:show="showDetailModal"
      preset="dialog"
      title="合同详情"
      style="width: 600px"
    >
      <n-descriptions :column="2" label-placement="left">
        <n-descriptions-item label="合同编号">{{ currentItem?.contractNo }}</n-descriptions-item>
        <n-descriptions-item label="客户名称">{{ currentItem?.customerName }}</n-descriptions-item>
        <n-descriptions-item label="合同金额">
          <n-text type="success" strong>¥{{ currentItem?.amount?.toLocaleString() }}</n-text>
        </n-descriptions-item>
        <n-descriptions-item label="状态">
          <n-tag :type="getStatusType(currentItem?.status)">
            {{ getStatusText(currentItem?.status) }}
          </n-tag>
        </n-descriptions-item>
        <n-descriptions-item label="签订日期">{{ currentItem?.signDate || '-' }}</n-descriptions-item>
        <n-descriptions-item label="操作人">{{ currentItem?.operator }}</n-descriptions-item>
        <n-descriptions-item label="开始日期">{{ currentItem?.startDate || '-' }}</n-descriptions-item>
        <n-descriptions-item label="结束日期">{{ currentItem?.endDate || '-' }}</n-descriptions-item>
        <n-descriptions-item label="创建时间">{{ currentItem?.createTime }}</n-descriptions-item>
        <n-descriptions-item label="合同名称" :span="2">{{ currentItem?.name }}</n-descriptions-item>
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
import { AddOutline, DownloadOutline, EyeOutline, CreateOutline, TrashOutline, DocumentTextOutline } from '@vicons/ionicons5'
import { mockContracts } from '@/mock'

interface Contract {
  id: number
  contractNo: string
  name: string
  customerName: string
  amount: number
  status: string
  signDate: string
  startDate: string
  endDate: string
  createTime: string
  operator: string
}

const message = useMessage()

const loading = ref(false)
const showAddModal = ref(false)
const showDetailModal = ref(false)
const currentItem = ref<Contract | null>(null)

const searchForm = reactive({
  contractNo: '',
  customerName: '',
  status: ''
})

const pagination = reactive({
  page: 1,
  pageSize: 10,
  itemCount: mockContracts.length,
  showSizePicker: true,
  pageSizes: [10, 20, 50, 100],
  prefix: (info: any) => `共 ${info.itemCount} 条数据`
})

const statusOptions = [
  { label: '草稿', value: 'draft' },
  { label: '待签署', value: 'pending' },
  { label: '已签署', value: 'signed' },
  { label: '已终止', value: 'terminated' }
]

const getStatusText = (status?: string) => {
  const map: Record<string, string> = {
    draft: '草稿',
    pending: '待签署',
    signed: '已签署',
    terminated: '已终止'
  }
  return status ? map[status] : '-'
}

const getStatusType = (status?: string) => {
  const map: Record<string, any> = {
    draft: 'default',
    pending: 'warning',
    signed: 'success',
    terminated: 'error'
  }
  return status ? map[status] : 'default'
}

const filteredData = computed(() => {
  return mockContracts.filter(item => {
    const matchNo = !searchForm.contractNo || item.contractNo.includes(searchForm.contractNo)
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

const columns: DataTableColumns<Contract> = [
  { title: 'ID', key: 'id', width: 80 },
  { title: '合同编号', key: 'contractNo', width: 140 },
  { title: '合同名称', key: 'name', width: 200 },
  { title: '客户名称', key: 'customerName', width: 150 },
  {
    title: '合同金额',
    key: 'amount',
    width: 120,
    render: (row) => (
      <n-text type="success" strong>¥{row.amount.toLocaleString()}</n-text>
    )
  },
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
  { title: '签订日期', key: 'signDate', width: 120, render: (row) => row.signDate || '-' },
  { title: '操作人', key: 'operator', width: 100 },
  {
    title: '操作',
    key: 'actions',
    width: 220,
    fixed: 'right',
    render: (row) => (
      <n-space>
        <n-button text type="primary" size="small" onClick={() => handleView(row)}>
          <n-icon><EyeOutline /></n-icon>
        </n-button>
        <n-button text type="info" size="small" onClick={() => handleDownload(row)}>
          <n-icon><DocumentTextOutline /></n-icon>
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
  searchForm.contractNo = ''
  searchForm.customerName = ''
  searchForm.status = ''
  pagination.page = 1
  pagination.itemCount = mockContracts.length
}

const handleView = (row: Contract) => {
  currentItem.value = row
  showDetailModal.value = true
}

const handleDownload = (row: Contract) => {
  message.success(`下载合同: ${row.contractNo}`)
}

const handleEdit = (row: Contract) => {
  message.info('编辑合同功能')
}

const handleDelete = (row: Contract) => {
  message.success(`删除合同: ${row.contractNo}`)
}

const exportData = () => {
  message.success('导出功能已触发')
}
</script>
