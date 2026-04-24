<template>
  <div>
    <n-card title="线索管理">
      <template #header-extra>
        <n-space>
          <n-button type="primary" @click="showAddModal = true">
            <template #icon>
              <n-icon>
                <add-outline />
              </n-icon>
            </template>
            新增线索
          </n-button>
          <n-button @click="exportData">
            <template #icon>
              <n-icon>
                <download-outline />
              </n-icon>
            </template>
            导出
          </n-button>
        </n-space>
      </template>

      <n-form :model="searchForm" inline style="margin-bottom: 16px">
        <n-form-item label="线索名称">
          <n-input v-model:value="searchForm.name" placeholder="请输入线索名称" clearable />
        </n-form-item>
        <n-form-item label="状态">
          <n-select
            v-model:value="searchForm.status"
            placeholder="请选择状态"
            :options="statusOptions"
            clearable
          />
        </n-form-item>
        <n-form-item label="意向程度">
          <n-select
            v-model:value="searchForm.intention"
            placeholder="请选择意向程度"
            :options="intentionOptions"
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
      title="新增线索"
      style="width: 600px"
    >
      <n-form :model="formData" label-placement="left" label-width="100">
        <n-form-item label="线索名称" required>
          <n-input v-model:value="formData.name" placeholder="请输入线索名称" />
        </n-form-item>
        <n-form-item label="手机号">
          <n-input v-model:value="formData.phone" placeholder="请输入手机号" />
        </n-form-item>
        <n-form-item label="邮箱">
          <n-input v-model:value="formData.email" placeholder="请输入邮箱" />
        </n-form-item>
        <n-form-item label="来源">
          <n-select
            v-model:value="formData.source"
            placeholder="请选择来源"
            :options="sourceOptions"
          />
        </n-form-item>
        <n-form-item label="状态">
          <n-select
            v-model:value="formData.status"
            placeholder="请选择状态"
            :options="statusOptions"
          />
        </n-form-item>
        <n-form-item label="意向程度">
          <n-select
            v-model:value="formData.intention"
            placeholder="请选择意向程度"
            :options="intentionOptions"
          />
        </n-form-item>
        <n-form-item label="负责人">
          <n-input v-model:value="formData.owner" placeholder="请输入负责人" />
        </n-form-item>
        <n-form-item label="描述">
          <n-input
            v-model:value="formData.description"
            type="textarea"
            placeholder="请输入描述"
            :rows="3"
          />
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
      title="线索详情"
      style="width: 500px"
    >
      <n-descriptions :column="2" label-placement="left">
        <n-descriptions-item label="线索名称">{{ currentItem?.name }}</n-descriptions-item>
        <n-descriptions-item label="手机号">{{ currentItem?.phone }}</n-descriptions-item>
        <n-descriptions-item label="邮箱">{{ currentItem?.email }}</n-descriptions-item>
        <n-descriptions-item label="来源">{{ currentItem?.source }}</n-descriptions-item>
        <n-descriptions-item label="状态">
          <n-tag :type="getStatusType(currentItem?.status)">
            {{ getStatusText(currentItem?.status) }}
          </n-tag>
        </n-descriptions-item>
        <n-descriptions-item label="意向程度">
          <n-tag :type="getIntentionType(currentItem?.intention)">
            {{ currentItem?.intention }}
          </n-tag>
        </n-descriptions-item>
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

<script setup lang="tsx">
import { ref, reactive, computed, h } from 'vue'
import { NTag, NButton, NIcon, NSpace, useMessage, DataTableColumns } from 'naive-ui'
import { AddOutline, DownloadOutline, EyeOutline, CreateOutline, TrashOutline } from '@vicons/ionicons5'
import { mockLeads } from '@/mock'

interface Lead {
  id: number
  name: string
  phone: string
  email: string
  source: string
  status: string
  intention: string
  createTime: string
  owner: string
  description: string
}

const message = useMessage()

const loading = ref(false)
const showAddModal = ref(false)
const showDetailModal = ref(false)
const currentItem = ref<Lead | null>(null)

const searchForm = reactive({
  name: '',
  status: '',
  intention: ''
})

const formData = reactive({
  name: '',
  phone: '',
  email: '',
  source: '',
  status: 'new',
  intention: '中',
  owner: '',
  description: ''
})

const pagination = reactive({
  page: 1,
  pageSize: 10,
  itemCount: mockLeads.length,
  showSizePicker: true,
  pageSizes: [10, 20, 50, 100],
  prefix: (info: any) => `共 ${info.itemCount} 条数据`
})

const sourceOptions = [
  { label: '官网', value: '官网' },
  { label: '展会', value: '展会' },
  { label: '推荐', value: '推荐' },
  { label: '广告', value: '广告' },
  { label: '其他', value: '其他' }
]

const statusOptions = [
  { label: '新建', value: 'new' },
  { label: '跟进中', value: 'following' },
  { label: '已转化', value: 'converted' },
  { label: '已流失', value: 'lost' }
]

const intentionOptions = [
  { label: '高', value: '高' },
  { label: '中', value: '中' },
  { label: '低', value: '低' }
]

const getStatusText = (status?: string) => {
  const map: Record<string, string> = {
    new: '新建',
    following: '跟进中',
    converted: '已转化',
    lost: '已流失'
  }
  return status ? map[status] : '-'
}

const getStatusType = (status?: string) => {
  const map: Record<string, any> = {
    new: 'default',
    following: 'warning',
    converted: 'success',
    lost: 'error'
  }
  return status ? map[status] : 'default'
}

const getIntentionType = (intention?: string) => {
  const map: Record<string, any> = {
    '高': 'error',
    '中': 'warning',
    '低': 'success'
  }
  return intention ? map[intention] : 'default'
}

const filteredData = computed(() => {
  return mockLeads.filter(item => {
    const matchName = !searchForm.name || item.name.includes(searchForm.name)
    const matchStatus = !searchForm.status || item.status === searchForm.status
    const matchIntention = !searchForm.intention || item.intention === searchForm.intention
    return matchName && matchStatus && matchIntention
  })
})

const tableData = computed(() => {
  const start = (pagination.page - 1) * pagination.pageSize
  const end = start + pagination.pageSize
  return filteredData.value.slice(start, end)
})

const columns: DataTableColumns<Lead> = [
  {
    title: 'ID',
    key: 'id',
    width: 80
  },
  {
    title: '线索名称',
    key: 'name',
    width: 120
  },
  {
    title: '手机号',
    key: 'phone',
    width: 130
  },
  {
    title: '邮箱',
    key: 'email',
    width: 180
  },
  {
    title: '来源',
    key: 'source',
    width: 100
  },
  {
    title: '状态',
    key: 'status',
    width: 100,
    render: (row) => {
      return h(NTag, { type: getStatusType(row.status), size: 'small' }, {
        default: () => getStatusText(row.status)
      })
    }
  },
  {
    title: '意向程度',
    key: 'intention',
    width: 100,
    render: (row) => {
      return h(NTag, { type: getIntentionType(row.intention), size: 'small' }, {
        default: () => row.intention
      })
    }
  },
  {
    title: '负责人',
    key: 'owner',
    width: 100
  },
  {
    title: '创建时间',
    key: 'createTime',
    width: 120
  },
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
  searchForm.status = ''
  searchForm.intention = ''
  pagination.page = 1
  pagination.itemCount = mockLeads.length
}

const handleView = (row: Lead) => {
  currentItem.value = row
  showDetailModal.value = true
}

const handleEdit = (row: Lead) => {
  formData.name = row.name
  formData.phone = row.phone
  formData.email = row.email
  formData.source = row.source
  formData.status = row.status
  formData.intention = row.intention
  formData.owner = row.owner
  formData.description = row.description
  showAddModal.value = true
}

const handleDelete = (row: Lead) => {
  message.success(`删除线索: ${row.name}`)
}

const handleSubmit = () => {
  message.success('保存成功')
  showAddModal.value = false
}

const exportData = () => {
  message.success('导出功能已触发')
}
</script>
