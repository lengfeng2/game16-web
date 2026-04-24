<template>
  <div>
    <n-card title="客户管理">
      <template #header-extra>
        <n-space>
          <n-button type="primary" @click="showAddModal = true">
            <template #icon>
              <n-icon><add-outline /></n-icon>
            </template>
            新增客户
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
          <n-input v-model:value="searchForm.name" placeholder="请输入客户名称" clearable />
        </n-form-item>
        <n-form-item label="行业">
          <n-select
            v-model:value="searchForm.industry"
            placeholder="请选择行业"
            :options="industryOptions"
            clearable
          />
        </n-form-item>
        <n-form-item label="客户等级">
          <n-select
            v-model:value="searchForm.level"
            placeholder="请选择等级"
            :options="levelOptions"
            clearable
          />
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
      v-model:show="showAddModal"
      preset="dialog"
      title="新增客户"
      style="width: 700px"
    >
      <n-form :model="formData" label-placement="left" label-width="100">
        <n-grid :cols="2" :x-gap="16">
          <n-gi>
            <n-form-item label="客户名称" required>
              <n-input v-model:value="formData.name" placeholder="请输入客户名称" />
            </n-form-item>
          </n-gi>
          <n-gi>
            <n-form-item label="联系人">
              <n-input v-model:value="formData.contact" placeholder="请输入联系人" />
            </n-form-item>
          </n-gi>
          <n-gi>
            <n-form-item label="电话">
              <n-input v-model:value="formData.phone" placeholder="请输入电话" />
            </n-form-item>
          </n-gi>
          <n-gi>
            <n-form-item label="邮箱">
              <n-input v-model:value="formData.email" placeholder="请输入邮箱" />
            </n-form-item>
          </n-gi>
          <n-gi>
            <n-form-item label="行业">
              <n-select
                v-model:value="formData.industry"
                placeholder="请选择行业"
                :options="industryOptions"
              />
            </n-form-item>
          </n-gi>
          <n-gi>
            <n-form-item label="客户等级">
              <n-select
                v-model:value="formData.level"
                placeholder="请选择等级"
                :options="levelOptions"
              />
            </n-form-item>
          </n-gi>
          <n-gi>
            <n-form-item label="来源">
              <n-select
                v-model:value="formData.source"
                placeholder="请选择来源"
                :options="sourceOptions"
              />
            </n-form-item>
          </n-gi>
          <n-gi>
            <n-form-item label="状态">
              <n-select
                v-model:value="formData.status"
                placeholder="请选择状态"
                :options="statusOptions"
              />
            </n-form-item>
          </n-gi>
        </n-grid>
        <n-form-item label="地址">
          <n-input v-model:value="formData.address" placeholder="请输入地址" />
        </n-form-item>
      </n-form>
      <template #action>
        <n-space justify="end">
          <n-button @click="showAddModal = false">取消</n-button>
          <n-button type="primary" @click="handleSubmit">确定</n-button>
        </n-space>
      </template>
    </n-modal>

    <n-modal
      v-model:show="showDetailModal"
      preset="dialog"
      title="客户详情"
      style="width: 600px"
    >
      <n-descriptions :column="2" label-placement="left">
        <n-descriptions-item label="客户名称">{{ currentItem?.name }}</n-descriptions-item>
        <n-descriptions-item label="联系人">{{ currentItem?.contact }}</n-descriptions-item>
        <n-descriptions-item label="电话">{{ currentItem?.phone }}</n-descriptions-item>
        <n-descriptions-item label="邮箱">{{ currentItem?.email }}</n-descriptions-item>
        <n-descriptions-item label="行业">{{ currentItem?.industry }}</n-descriptions-item>
        <n-descriptions-item label="客户等级">
          <n-tag :type="getLevelType(currentItem?.level)">
            {{ currentItem?.level }}级客户
          </n-tag>
        </n-descriptions-item>
        <n-descriptions-item label="来源">{{ currentItem?.source }}</n-descriptions-item>
        <n-descriptions-item label="状态">
          <n-tag :type="currentItem?.status === 'active' ? 'success' : 'default'">
            {{ currentItem?.status === 'active' ? '活跃' : '不活跃' }}
          </n-tag>
        </n-descriptions-item>
        <n-descriptions-item label="创建时间">{{ currentItem?.createTime }}</n-descriptions-item>
        <n-descriptions-item label="地址" :span="2">{{ currentItem?.address }}</n-descriptions-item>
      </n-descriptions>
      <template #action>
        <n-space justify="end">
          <n-button @click="showDetailModal = false">关闭</n-button>
        </n-space>
      </template>
    </n-modal>
  </div>
</template>

<script setup lang="tsx">
import { ref, reactive, computed, h } from 'vue'
import { NTag, NButton, NIcon, NSpace, useMessage, DataTableColumns } from 'naive-ui'
import { AddOutline, DownloadOutline, EyeOutline, CreateOutline, TrashOutline } from '@vicons/ionicons5'
import { mockCustomers } from '@/mock'

interface Customer {
  id: number
  name: string
  contact: string
  phone: string
  email: string
  industry: string
  level: string
  source: string
  status: string
  createTime: string
  address: string
}

const message = useMessage()

const loading = ref(false)
const showAddModal = ref(false)
const showDetailModal = ref(false)
const currentItem = ref<Customer | null>(null)

const searchForm = reactive({
  name: '',
  industry: '',
  level: '',
  status: ''
})

const formData = reactive({
  name: '',
  contact: '',
  phone: '',
  email: '',
  industry: '',
  level: 'B',
  source: '官网',
  status: 'active',
  address: ''
})

const pagination = reactive({
  page: 1,
  pageSize: 10,
  itemCount: mockCustomers.length,
  showSizePicker: true,
  pageSizes: [10, 20, 50, 100],
  prefix: (info: any) => `共 ${info.itemCount} 条数据`
})

const industryOptions = [
  { label: 'IT互联网', value: 'IT互联网' },
  { label: '贸易', value: '贸易' },
  { label: '制造业', value: '制造业' },
  { label: '咨询服务', value: '咨询服务' },
  { label: '金融', value: '金融' },
  { label: '教育', value: '教育' },
  { label: '医疗健康', value: '医疗健康' }
]

const levelOptions = [
  { label: 'A级', value: 'A' },
  { label: 'B级', value: 'B' },
  { label: 'C级', value: 'C' },
  { label: 'D级', value: 'D' }
]

const sourceOptions = [
  { label: '官网', value: '官网' },
  { label: '展会', value: '展会' },
  { label: '推荐', value: '推荐' },
  { label: '广告', value: '广告' },
  { label: '其他', value: '其他' }
]

const statusOptions = [
  { label: '活跃', value: 'active' },
  { label: '不活跃', value: 'inactive' }
]

const getLevelType = (level?: string) => {
  const map: Record<string, any> = {
    'A': 'error',
    'B': 'warning',
    'C': 'success',
    'D': 'default'
  }
  return level ? map[level] : 'default'
}

const filteredData = computed(() => {
  return mockCustomers.filter(item => {
    const matchName = !searchForm.name || item.name.includes(searchForm.name)
    const matchIndustry = !searchForm.industry || item.industry === searchForm.industry
    const matchLevel = !searchForm.level || item.level === searchForm.level
    const matchStatus = !searchForm.status || item.status === searchForm.status
    return matchName && matchIndustry && matchLevel && matchStatus
  })
})

const tableData = computed(() => {
  const start = (pagination.page - 1) * pagination.pageSize
  const end = start + pagination.pageSize
  return filteredData.value.slice(start, end)
})

const columns: DataTableColumns<Customer> = [
  { title: 'ID', key: 'id', width: 80 },
  { title: '客户名称', key: 'name', width: 180 },
  { title: '联系人', key: 'contact', width: 100 },
  { title: '电话', key: 'phone', width: 130 },
  { title: '行业', key: 'industry', width: 100 },
  {
    title: '客户等级',
    key: 'level',
    width: 100,
    render: (row) => {
      return h(NTag, { type: getLevelType(row.level), size: 'small' }, {
        default: () => `${row.level}级客户`
      })
    }
  },
  {
    title: '状态',
    key: 'status',
    width: 100,
    render: (row) => {
      return h(NTag, { type: row.status === 'active' ? 'success' : 'default', size: 'small' }, {
        default: () => row.status === 'active' ? '活跃' : '不活跃'
      })
    }
  },
  { title: '创建时间', key: 'createTime', width: 120 },
  {
    title: '操作',
    key: 'actions',
    width: 180,
    fixed: 'right',
    render: (row) => {
      return h(NSpace, {}, {
        default: () => [
          h(NButton, { text: true, type: 'primary', size: 'small', onClick: () => handleView(row) }, {
            icon: () => h(NIcon, {}, { default: () => h(EyeOutline) })
          }),
          h(NButton, { text: true, type: 'warning', size: 'small', onClick: () => handleEdit(row) }, {
            icon: () => h(NIcon, {}, { default: () => h(CreateOutline) })
          }),
          h(NButton, { text: true, type: 'error', size: 'small', onClick: () => handleDelete(row) }, {
            icon: () => h(NIcon, {}, { default: () => h(TrashOutline) })
          })
        ]
      })
    }
  }
]

const handleSearch = () => {
  pagination.page = 1
  pagination.itemCount = filteredData.value.length
  message.success('搜索完成')
}

const handleReset = () => {
  searchForm.name = ''
  searchForm.industry = ''
  searchForm.level = ''
  searchForm.status = ''
  pagination.page = 1
  pagination.itemCount = mockCustomers.length
}

const handleView = (row: Customer) => {
  currentItem.value = row
  showDetailModal.value = true
}

const handleEdit = (row: Customer) => {
  Object.assign(formData, row)
  showAddModal.value = true
}

const handleDelete = (row: Customer) => {
  message.success(`删除客户: ${row.name}`)
}

const handleSubmit = () => {
  message.success('保存成功')
  showAddModal.value = false
}

const exportData = () => {
  message.success('导出功能已触发')
}
</script>
