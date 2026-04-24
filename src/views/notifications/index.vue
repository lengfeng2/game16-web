<template>
  <div>
    <n-card title="消息通知">
      <template #header-extra>
        <n-space>
          <n-select
            v-model:value="filterType"
            placeholder="消息类型"
            :options="typeOptions"
            clearable
            style="width: 150px"
          />
          <n-button type="primary" @click="handleMarkAllRead" :disabled="unreadCount === 0">
            全部已读
          </n-button>
        </n-space>
      </template>

      <n-space vertical style="width: 100%">
        <n-list v-if="filteredNotifications.length > 0">
          <n-list-item
            v-for="item in filteredNotifications"
            :key="item.id"
            :style="{ background: item.read ? '#fff' : '#f0fff4', cursor: 'pointer' }"
            @click="handleView(item)"
          >
            <template #prefix>
              <n-avatar :size="40" :color="getNotificationColor(item.type)">
                <n-icon :size="22">
                  <component :is="getNotificationIcon(item.type)" />
                </n-icon>
              </n-avatar>
            </template>
            <template #suffix>
              <n-space vertical align="end">
                <n-tag v-if="!item.read" type="error" size="small">未读</n-tag>
                <n-text depth="3" style="font-size: 12px">{{ item.createdAt }}</n-text>
              </n-space>
            </template>
            <n-ellipsis :line-clamp="2">
              <div style="font-weight: 500; margin-bottom: 4px">{{ item.title }}</div>
              <n-text depth="3" style="font-size: 13px">{{ item.content }}</n-text>
            </n-ellipsis>
          </n-list-item>
        </n-list>
        <n-empty v-else description="暂无消息" />
      </n-space>

      <div style="margin-top: 20px; display: flex; justify-content: center">
        <n-pagination
          v-model:page="pagination.page"
          v-model:page-size="pagination.pageSize"
          :item-count="pagination.itemCount"
          show-size-picker
          :page-sizes="[10, 20, 50]"
          :prefix="(info: any) => `共 ${info.itemCount} 条消息`"
        />
      </div>
    </n-card>

    <n-modal
      v-model:show="showDetailModal"
      preset="dialog"
      title="消息详情"
      style="width: 500px"
    >
      <n-descriptions :column="1" label-placement="top">
        <n-descriptions-item label="消息类型">
          <n-tag :type="getNotificationType(currentItem?.type)">
            {{ getNotificationTypeText(currentItem?.type) }}
          </n-tag>
        </n-descriptions-item>
        <n-descriptions-item label="消息标题">{{ currentItem?.title }}</n-descriptions-item>
        <n-descriptions-item label="发送时间">{{ currentItem?.createdAt }}</n-descriptions-item>
        <n-descriptions-item label="消息内容">
          <n-text>{{ currentItem?.content }}</n-text>
        </n-descriptions-item>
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
import { ref, computed, onMounted } from 'vue'
import { useMessage } from 'naive-ui'
import { AlertCircleOutline, MailOutline, CheckmarkCircleOutline, CalendarOutline } from '@vicons/ionicons5'
import { useNotificationStore } from '@/stores/notification'
import type { Notification } from '@/stores/notification'
import { mockNotifications } from '@/mock'

const message = useMessage()
const notificationStore = useNotificationStore()

const filterType = ref<string | null>(null)
const showDetailModal = ref(false)
const currentItem = ref<Notification | null>(null)

const pagination = reactive({
  page: 1,
  pageSize: 10,
  itemCount: mockNotifications.length
})

const typeOptions = [
  { label: '系统通知', value: 'system' },
  { label: '消息提醒', value: 'message' },
  { label: '审批通知', value: 'approval' },
  { label: '任务提醒', value: 'task' }
]

const unreadCount = computed(() => {
  return notificationStore.notifications.filter(n => !n.read).length
})

const filteredNotifications = computed(() => {
  let list = notificationStore.notifications
  if (filterType.value) {
    list = list.filter(n => n.type === filterType.value)
  }
  const start = (pagination.page - 1) * pagination.pageSize
  const end = start + pagination.pageSize
  pagination.itemCount = list.length
  return list.slice(start, end)
})

const getNotificationColor = (type?: string) => {
  const colors: Record<string, string> = {
    system: '#18a058',
    message: '#2080f0',
    approval: '#d03050',
    task: '#f0a020'
  }
  return colors[type || 'system']
}

const getNotificationIcon = (type?: string) => {
  const icons: Record<string, any> = {
    system: AlertCircleOutline,
    message: MailOutline,
    approval: CheckmarkCircleOutline,
    task: CalendarOutline
  }
  return icons[type || 'system']
}

const getNotificationType = (type?: string) => {
  const map: Record<string, any> = {
    system: 'success',
    message: 'info',
    approval: 'error',
    task: 'warning'
  }
  return map[type || 'system']
}

const getNotificationTypeText = (type?: string) => {
  const map: Record<string, string> = {
    system: '系统通知',
    message: '消息提醒',
    approval: '审批通知',
    task: '任务提醒'
  }
  return map[type || 'system']
}

const handleView = (item: Notification) => {
  if (!item.read) {
    notificationStore.markAsRead(item.id)
  }
  currentItem.value = item
  showDetailModal.value = true
}

const handleMarkAllRead = () => {
  notificationStore.markAllAsRead()
  message.success('已全部标记为已读')
}

onMounted(() => {
  if (notificationStore.notifications.length === 0) {
    notificationStore.setNotifications(mockNotifications)
  }
})
</script>
