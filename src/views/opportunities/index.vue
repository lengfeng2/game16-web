<template>
  <div>
    <n-card title="商机管理">
      <template #header-extra>
        <n-space>
          <n-button type="primary" @click="showAddModal = true">
            <template #icon>
              <n-icon><add-outline /></n-icon>
            </template>
            新增商机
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
        <n-form-item label="商机名称">
          <n-input v-model:value="searchForm.name" placeholder="请输入商机名称" clearable />
        </n-form-item>
        <n-form-item label="阶段">
          <n-select
            v-model:value="searchForm.stage"
            placeholder="请选择阶段"
            :options="stageOptions"
            clearable
          />
        </n-form-item>
        <n-form-item label="负责人">
          <n-input v-model:value="searchForm.owner" placeholder="请输入负责人" clearable />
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
      title="商机详情"
      style="width: 600px"
    >
      <n-descriptions :column="2" label-placement="left">
        <n-descriptions-item label="商机名称">{{ currentItem?.name }}</n-descriptions-item>
        <n-descriptions-item label="所属客户">{{ currentItem?.customerName }}</n-descriptions-item>
        <n-descriptions-item label="预计金额">
          <n-text type="success" strong>¥{{ currentItem?.amount?.toLocaleString() }}</n-text>
        </n-descriptions-item>
        <n-descriptions-item label="阶段">
          <n-tag :type="getStageType(currentItem?.stage)">
            {{ currentItem?.stage }}
          </n-tag>
        </n-descriptions-item>
        <n-descriptions-item label="成交概率">{{ currentItem?.probability }}%</n-descriptions-item>
        <n-descriptions-item label="预计成交日期">{{ currentItem?.expectedCloseDate }}</n-descriptions-item>
        <n-descriptions-item label="负责人">{{ currentItem?.owner }}</n-descriptions-item>
        <n-descriptions-item label="创建时间">{{ currentItem?.createTime }}</n-descriptions-item>
        <n-descriptions-item label="描述" :span="2">{{ currentItem?.description }}</n-descriptions-item>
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
import { mockOpportunities } from '@/mock'

interface Opportunity {
  id: number
  name: string
  customerName: string
  amount: number
  stage: string
  probability: number
  expectedCloseDate: string
  owner: string
  createTime: string
  description: string
}

const message = useMessage()

const loading = ref(false)
const showAddModal = ref(false)
const showDetailModal = ref(false)
const currentItem = ref<Opportunity | null>(null)

const searchForm = reactive({
  name: '',
  stage: '',
  owner: ''
})

const pagination = reactive({
  page: 1,
  pageSize: 10,
  itemCount: mockOpportunities.length,
  showSizePicker: true,
  pageSizes: [10, 20, 50, 100],
  prefix: (info: any) => `共 ${info.itemCount} 条数据`
})

const stageOptions = [
  { label: '初步接触', value: '初步接触' },
  { label: '需求确认', value: '需求确认' },
  { label: '方案演示', value: '方案演示' },
  { label: '商务谈判', value: '商务谈判' },
  { label: '合同签署', value: '合同签署' }
]

const getStageType = (stage?: string) => {
  const map: Record<string, any> = {
    '初步接触': 'default',
    '需求确认': 'warning',
    '方案演示': 'info',
    '商务谈判': 'success',
    '合同签署': 'error'
  }
  return stage ? map[stage] : 'default'
}

const filteredData = computed(() => {
  return mockOpportunities.filter(item => {
    const matchName = !searchForm.name || item.name.includes(searchForm.name)
    const matchStage = !searchForm.stage || item.stage === searchForm.stage
    const matchOwner = !searchForm.owner || item.owner.includes(searchForm.owner)
    return matchName && matchStage && matchOwner
  })
})

const tableData = computed(() => {
  const start = (pagination.page - 1) * pagination.pageSize
  const end = start + pagination.pageSize
  return filteredData.value.slice(start, end)
})

const columns: DataTableColumns<Opportunity> = [
  { title: 'ID', key: 'id', width: 80 },
  { title: '商机名称', key: 'name', width: 180 },
  { title: '所属客户', key: 'customerName', width: 150 },
  {
    title: '预计金额',
    key: 'amount',
    width: 120,
    render: (row) => (
      <n-text type="success" strong>¥{row.amount.toLocaleString()}</n-text>
    )
  },
  {
    title: '阶段',
    key: 'stage',
    width: 120,
    render: (row) => (
      <n-tag type={getStageType(row.stage)} size="small">
        {row.stage}
      </n-tag>
    )
  },
  { title: '成交概率', key: 'probability', width: 100, render: (row) => `${row.probability}%` },
  { title: '预计成交日期', key: 'expectedCloseDate', width: 120 },
  { title: '负责人', key: 'owner', width: 100 },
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
  searchForm.stage = ''
  searchForm.owner = ''
  pagination.page = 1
  pagination.itemCount = mockOpportunities.length
}

const handleView = (row: Opportunity) => {
  currentItem.value = row
  showDetailModal.value = true
}

const handleEdit = (row: Opportunity) => {
  message.info('编辑商机功能')
}

const handleDelete = (row: Opportunity) => {
  message.success(`删除商机: ${row.name}`)
}

const exportData = () => {
  message.success('导出功能已触发')
}
</script>
