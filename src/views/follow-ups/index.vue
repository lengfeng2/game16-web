<template>
  <div>
    <n-card title="跟进记录">
      <template #header-extra>
        <n-space>
          <n-button type="primary" @click="showAddModal = true">
            <template #icon>
              <n-icon><add-outline /></n-icon>
            </template>
            新增跟进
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
        <n-form-item label="客户名称">
          <n-input v-model:value="searchForm.customerName" placeholder="请输入客户名称" clearable />
        </n-form-item>
        <n-form-item label="跟进类型">
          <n-select
            v-model:value="searchForm.type"
            placeholder="请选择跟进类型"
            :options="typeOptions"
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
      title="跟进详情"
      style="width: 600px"
    >
      <n-descriptions :column="2" label-placement="left">
        <n-descriptions-item label="客户名称">{{ currentItem?.customerName }}</n-descriptions-item>
        <n-descriptions-item label="联系人">{{ currentItem?.contactName }}</n-descriptions-item>
        <n-descriptions-item label="跟进类型">
          <n-tag :type="getTypeType(currentItem?.type)">
            {{ currentItem?.type }}
          </n-tag>
        </n-descriptions-item>
        <n-descriptions-item label="操作人">{{ currentItem?.operator }}</n-descriptions-item>
        <n-descriptions-item label="创建时间">{{ currentItem?.createTime }}</n-descriptions-item>
        <n-descriptions-item label="下次跟进时间">{{ currentItem?.nextFollowTime }}</n-descriptions-item>
        <n-descriptions-item label="跟进内容" :span="2">{{ currentItem?.content }}</n-descriptions-item>
        <n-descriptions-item label="跟进结果" :span="2">{{ currentItem?.result }}</n-descriptions-item>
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
import { mockFollowUps } from '@/mock'

interface FollowUp {
  id: number
  customerName: string
  contactName: string
  type: string
  content: string
  result: string
  nextFollowTime: string
  createTime: string
  operator: string
}

const message = useMessage()

const loading = ref(false)
const showAddModal = ref(false)
const showDetailModal = ref(false)
const currentItem = ref<FollowUp | null>(null)

const searchForm = reactive({
  customerName: '',
  type: ''
})

const pagination = reactive({
  page: 1,
  pageSize: 10,
  itemCount: mockFollowUps.length,
  showSizePicker: true,
  pageSizes: [10, 20, 50, 100],
  prefix: (info: any) => `共 ${info.itemCount} 条数据`
})

const typeOptions = [
  { label: '电话沟通', value: '电话沟通' },
  { label: '邮件发送', value: '邮件发送' },
  { label: '上门拜访', value: '上门拜访' },
  { label: '微信沟通', value: '微信沟通' },
  { label: '线上会议', value: '线上会议' }
]

const getTypeType = (type?: string) => {
  const map: Record<string, any> = {
    '电话沟通': 'info',
    '邮件发送': 'success',
    '上门拜访': 'warning',
    '微信沟通': 'default',
    '线上会议': 'error'
  }
  return type ? map[type] : 'default'
}

const filteredData = computed(() => {
  return mockFollowUps.filter(item => {
    const matchCustomer = !searchForm.customerName || item.customerName.includes(searchForm.customerName)
    const matchType = !searchForm.type || item.type === searchForm.type
    return matchCustomer && matchType
  })
})

const tableData = computed(() => {
  const start = (pagination.page - 1) * pagination.pageSize
  const end = start + pagination.pageSize
  return filteredData.value.slice(start, end)
})

const columns: DataTableColumns<FollowUp> = [
  { title: 'ID', key: 'id', width: 80 },
  { title: '客户名称', key: 'customerName', width: 150 },
  { title: '联系人', key: 'contactName', width: 120 },
  {
    title: '跟进类型',
    key: 'type',
    width: 120,
    render: (row) => (
      <n-tag type={getTypeType(row.type)} size="small">
        {row.type}
      </n-tag>
    )
  },
  { title: '创建时间', key: 'createTime', width: 180 },
  { title: '下次跟进时间', key: 'nextFollowTime', width: 180 },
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
  searchForm.customerName = ''
  searchForm.type = ''
  pagination.page = 1
  pagination.itemCount = mockFollowUps.length
}

const handleView = (row: FollowUp) => {
  currentItem.value = row
  showDetailModal.value = true
}

const handleEdit = (row: FollowUp) => {
  message.info('编辑跟进记录功能')
}

const handleDelete = (row: FollowUp) => {
  message.success(`删除跟进记录`)
}

const exportData = () => {
  message.success('导出功能已触发')
}
</script>
