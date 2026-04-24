<template>
  <div>
    <n-card title="审批中心">
      <template #header-extra>
        <n-tabs v-model:value="activeTab" type="line">
          <n-tab-pane name="pending" tab="待我审批" />
          <n-tab-pane name="approved" tab="已审批" />
          <n-tab-pane name="all" tab="全部审批" />
        </n-tabs>
      </template>

      <n-form :model="searchForm" inline style="margin-bottom: 16px">
        <n-form-item label="审批编号">
          <n-input v-model:value="searchForm.approvalNo" placeholder="请输入审批编号" clearable />
        </n-form-item>
        <n-form-item label="审批类型">
          <n-select
            v-model:value="searchForm.type"
            placeholder="请选择审批类型"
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
      title="审批详情"
      style="width: 700px"
    >
      <n-descriptions :column="2" label-placement="left">
        <n-descriptions-item label="审批编号">{{ currentItem?.approvalNo }}</n-descriptions-item>
        <n-descriptions-item label="审批类型">{{ currentItem?.type }}</n-descriptions-item>
        <n-descriptions-item label="审批标题">{{ currentItem?.title }}</n-descriptions-item>
        <n-descriptions-item label="申请人">{{ currentItem?.applicant }}</n-descriptions-item>
        <n-descriptions-item label="申请时间">{{ currentItem?.applyTime }}</n-descriptions-item>
        <n-descriptions-item label="当前步骤">{{ currentItem?.currentStep }}</n-descriptions-item>
        <n-descriptions-item label="状态">
          <n-tag :type="getStatusType(currentItem?.status)">
            {{ getStatusText(currentItem?.status) }}
          </n-tag>
        </n-descriptions-item>
      </n-descriptions>

      <n-divider style="margin: 20px 0">审批流程</n-divider>

      <n-timeline>
        <n-timeline-item
          v-for="(step, index) in currentItem?.approvalHistory"
          :key="index"
          :type="getTimelineType(step.status)"
        >
          <div style="display: flex; justify-content: space-between; align-items: center">
            <n-text strong>{{ step.step }}</n-text>
            <n-text depth="3" style="font-size: 12px">{{ step.time || '-' }}</n-text>
          </div>
          <n-text>审批人：{{ step.approver }}</n-text>
          <n-text v-if="step.opinion" depth="2" style="display: block; margin-top: 4px">
            意见：{{ step.opinion }}
          </n-text>
        </n-timeline-item>
      </n-timeline>

      <n-divider v-if="activeTab === 'pending'" style="margin: 20px 0">审批操作</n-divider>

      <n-form v-if="activeTab === 'pending'" label-placement="left" label-width="80">
        <n-form-item label="审批意见">
          <n-input
            v-model:value="approvalOpinion"
            type="textarea"
            placeholder="请输入审批意见（选填）"
            :rows="3"
          />
        </n-form-item>
      </n-form>

      <template #action>
        <n-space justify="end">
          <n-button @click="showDetailModal = false">关闭</n-button>
          <n-button v-if="activeTab === 'pending'" type="error" @click="handleReject">驳回</n-button>
          <n-button v-if="activeTab === 'pending'" type="success" @click="handleApprove">通过</n-button>
        </n-space>
      </template>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useMessage, DataTableColumns } from 'naive-ui'
import { EyeOutline, CheckmarkCircleOutline, CloseCircleOutline } from '@vicons/ionicons5'
import { mockApprovals } from '@/mock'

interface ApprovalStep {
  step: string
  approver: string
  status: string
  opinion: string
  time: string
}

interface Approval {
  id: number
  approvalNo: string
  title: string
  type: string
  applicant: string
  applyTime: string
  status: string
  currentStep: string
  approvalHistory: ApprovalStep[]
}

const message = useMessage()

const loading = ref(false)
const activeTab = ref('pending')
const showDetailModal = ref(false)
const currentItem = ref<Approval | null>(null)
const approvalOpinion = ref('')

const searchForm = reactive({
  approvalNo: '',
  type: ''
})

const pagination = reactive({
  page: 1,
  pageSize: 10,
  itemCount: mockApprovals.length,
  showSizePicker: true,
  pageSizes: [10, 20, 50, 100],
  prefix: (info: any) => `共 ${info.itemCount} 条数据`
})

const typeOptions = [
  { label: '合同审批', value: '合同审批' },
  { label: '折扣审批', value: '折扣审批' },
  { label: '价格审批', value: '价格审批' }
]

const getStatusText = (status?: string) => {
  const map: Record<string, string> = {
    pending: '待审批',
    approved: '已通过',
    rejected: '已驳回'
  }
  return status ? map[status] : '-'
}

const getStatusType = (status?: string) => {
  const map: Record<string, any> = {
    pending: 'warning',
    approved: 'success',
    rejected: 'error'
  }
  return status ? map[status] : 'default'
}

const getTimelineType = (status?: string) => {
  const map: Record<string, any> = {
    pending: 'default',
    approved: 'success',
    rejected: 'error'
  }
  return status ? map[status] : 'default'
}

const filteredData = computed(() => {
  return mockApprovals.filter(item => {
    const matchNo = !searchForm.approvalNo || item.approvalNo.includes(searchForm.approvalNo)
    const matchType = !searchForm.type || item.type === searchForm.type
    let matchTab = true
    if (activeTab.value === 'pending') {
      matchTab = item.status === 'pending'
    } else if (activeTab.value === 'approved') {
      matchTab = item.status === 'approved' || item.status === 'rejected'
    }
    return matchNo && matchType && matchTab
  })
})

const tableData = computed(() => {
  const start = (pagination.page - 1) * pagination.pageSize
  const end = start + pagination.pageSize
  return filteredData.value.slice(start, end)
})

const columns: DataTableColumns<Approval> = [
  { title: 'ID', key: 'id', width: 80 },
  { title: '审批编号', key: 'approvalNo', width: 140 },
  { title: '审批标题', key: 'title', width: 200 },
  { title: '审批类型', key: 'type', width: 120 },
  { title: '申请人', key: 'applicant', width: 100 },
  { title: '申请时间', key: 'applyTime', width: 180 },
  { title: '当前步骤', key: 'currentStep', width: 120 },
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
        <n-button
          v-if="activeTab === 'pending'"
          text
          type="success"
          size="small"
          onClick={() => handleQuickApprove(row)}
        >
          <n-icon><CheckmarkCircleOutline /></n-icon>
        </n-button>
        <n-button
          v-if="activeTab === 'pending'"
          text
          type="error"
          size="small"
          onClick={() => handleQuickReject(row)}
        >
          <n-icon><CloseCircleOutline /></n-icon>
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
  searchForm.approvalNo = ''
  searchForm.type = ''
  pagination.page = 1
}

const handleView = (row: Approval) => {
  currentItem.value = row
  showDetailModal.value = true
}

const handleApprove = () => {
  message.success('审批通过')
  showDetailModal.value = false
}

const handleReject = () => {
  message.error('已驳回')
  showDetailModal.value = false
}

const handleQuickApprove = (row: Approval) => {
  message.success(`${row.title} 已通过`)
}

const handleQuickReject = (row: Approval) => {
  message.error(`${row.title} 已驳回`)
}
</script>
