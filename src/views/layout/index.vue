<template>
  <n-layout style="height: 100vh">
    <n-layout-sider
      :collapsed-width="64"
      :width="240"
      :collapsed="collapsed"
      :native-scrollbar="false"
      bordered
    >
      <div class="logo-container">
        <n-h3 v-if="!collapsed" style="margin: 0; color: #18a058">CRM管理系统</n-h3>
        <n-icon v-else :size="32" style="color: #18a058">
          <cube-outline />
        </n-icon>
      </div>
      <n-menu
        :collapsed-width="64"
        :collapsed-icon-size="22"
        :value="activeMenu"
        :collapsed="collapsed"
        @update:value="handleMenuClick"
      >
        <n-menu-item key="dashboard">
          <template #icon>
            <n-icon>
              <home-outline />
            </n-icon>
          </template>
          首页仪表盘
        </n-menu-item>
        <n-menu-item key="leads">
          <template #icon>
            <n-icon>
              <people-outline />
            </n-icon>
          </template>
          线索管理
        </n-menu-item>
        <n-menu-item key="customers">
          <template #icon>
            <n-icon>
              <person-outline />
            </n-icon>
          </template>
          客户管理
        </n-menu-item>
        <n-menu-item key="contacts">
          <template #icon>
            <n-icon>
              <call-outline />
            </n-icon>
          </template>
          联系人管理
        </n-menu-item>
        <n-menu-item key="opportunities">
          <template #icon>
            <n-icon>
              <briefcase-outline />
            </n-icon>
          </template>
          商机管理
        </n-menu-item>
        <n-menu-item key="follow-ups">
          <template #icon>
            <n-icon>
              <chatbubbles-outline />
            </n-icon>
          </template>
          跟进记录
        </n-menu-item>
        <n-menu-item key="contracts">
          <template #icon>
            <n-icon>
              <document-text-outline />
            </n-icon>
          </template>
          合同订单
        </n-menu-item>
        <n-menu-item key="payments">
          <template #icon>
            <n-icon>
              <cash-outline />
            </n-icon>
          </template>
          回款管理
        </n-menu-item>
        <n-menu-item key="approvals">
          <template #icon>
            <n-icon>
              <checkmark-circle-outline />
            </n-icon>
          </template>
          审批中心
        </n-menu-item>
        <n-menu-item key="reports">
          <template #icon>
            <n-icon>
              <bar-chart-outline />
            </n-icon>
          </template>
          报表分析
        </n-menu-item>
        <n-menu-item key="notifications">
          <template #icon>
            <n-icon>
              <notifications-outline />
            </n-icon>
          </template>
          消息通知
        </n-menu-item>
        <n-menu-item key="profile">
          <template #icon>
            <n-icon>
              <person-circle-outline />
            </n-icon>
          </template>
          个人中心
        </n-menu-item>
      </n-menu>
    </n-layout-sider>
    <n-layout>
      <n-layout-header style="height: 64px; padding: 0 20px; border-bottom: 1px solid #e8e8e8; display: flex; align-items: center; justify-content: space-between;">
        <div style="display: flex; align-items: center">
          <n-button quaternary circle @click="collapsed = !collapsed" style="margin-right: 16px">
            <template #icon>
              <n-icon>
                <menu-outline />
              </n-icon>
            </template>
          </n-button>
          <n-breadcrumb>
            <n-breadcrumb-item>首页</n-breadcrumb-item>
            <n-breadcrumb-item>{{ currentTitle }}</n-breadcrumb-item>
          </n-breadcrumb>
        </div>
        <div style="display: flex; align-items: center; gap: 16px">
          <n-popover trigger="hover" placement="bottom-end">
            <template #trigger>
              <n-badge :value="notificationStore.unreadCount" :max="99">
                <n-button quaternary circle>
                  <template #icon>
                    <n-icon>
                      <notifications-outline />
                    </n-icon>
                  </template>
                </n-button>
              </n-badge>
            </template>
            <div style="width: 320px">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px">
                <n-text strong>消息通知</n-text>
                <n-button text type="primary" size="small" @click="handleMarkAllRead">全部已读</n-button>
              </div>
              <n-divider style="margin: 8px 0" />
              <n-scrollbar style="max-height: 300px">
                <n-space vertical style="width: 100%">
                  <n-list v-if="notificationStore.notifications.length > 0">
                    <n-list-item
                      v-for="item in notificationStore.notifications.slice(0, 5)"
                      :key="item.id"
                      :style="{ cursor: 'pointer', opacity: item.read ? 0.6 : 1 }"
                      @click="handleViewNotification(item)"
                    >
                      <template #prefix>
                        <n-avatar :size="32" :color="getNotificationColor(item.type)">
                          <n-icon>
                            <component :is="getNotificationIconName(item.type)" />
                          </n-icon>
                        </n-avatar>
                      </template>
                      <n-ellipsis :line-clamp="2">
                        <div style="font-weight: 500">{{ item.title }}</div>
                        <n-text depth="3" style="font-size: 12px">{{ item.createdAt }}</n-text>
                      </n-ellipsis>
                    </n-list-item>
                  </n-list>
                  <n-empty v-else description="暂无消息" />
                </n-space>
              </n-scrollbar>
              <n-divider style="margin: 8px 0" />
              <n-button text type="primary" block size="small" @click="router.push('/notifications')">查看全部</n-button>
            </div>
          </n-popover>
          <n-dropdown
            :options="userDropdownOptions"
            @select="handleUserDropdownSelect"
            placement="bottom-end"
          >
            <div style="display: flex; align-items: center; cursor: pointer; gap: 8px">
              <n-avatar :src="userStore.userInfo?.avatar" round />
              <div>
                <div style="font-weight: 500">{{ userStore.userInfo?.name }}</div>
                <n-text depth="3" style="font-size: 12px">{{ userStore.userInfo?.role }}</n-text>
              </div>
              <n-icon size="14">
                <chevron-down-outline />
              </n-icon>
            </div>
          </n-dropdown>
        </div>
      </n-layout-header>
      <n-layout-content content-style="padding: 20px">
        <router-view />
      </n-layout-content>
    </n-layout>
  </n-layout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useDialog, useMessage } from 'naive-ui'
import { useUserStore } from '@/stores/user'
import { useNotificationStore } from '@/stores/notification'
import { mockNotifications } from '@/mock'

const router = useRouter()
const route = useRoute()
const dialog = useDialog()
const message = useMessage()

const userStore = useUserStore()
const notificationStore = useNotificationStore()

const collapsed = ref(false)

const userDropdownOptions = [
  { label: '个人中心', key: 'profile' },
  { label: '设置', key: 'settings' },
  { type: 'divider' as const, key: 'd1' },
  { label: '退出登录', key: 'logout' }
]

const activeMenu = computed(() => route.name?.toString() || 'dashboard')
const currentTitle = computed(() => route.meta.title as string || '首页')

const getNotificationColor = (type: string) => {
  const colors: Record<string, string> = {
    system: '#18a058',
    message: '#2080f0',
    approval: '#d03050',
    task: '#f0a020'
  }
  return colors[type] || '#18a058'
}

const getNotificationIconName = (type: string) => {
  const icons: Record<string, string> = {
    system: 'alert-circle-outline',
    message: 'mail-outline',
    approval: 'checkmark-circle-outline',
    task: 'calendar-outline'
  }
  return icons[type] || 'alert-circle-outline'
}

const handleMenuClick = (key: string) => {
  router.push(`/${key}`)
}

const handleUserDropdownSelect = (key: string) => {
  if (key === 'logout') {
    dialog.warning({
      title: '确认退出',
      content: '确定要退出登录吗？',
      positiveText: '确定',
      negativeText: '取消',
      onPositiveClick: () => {
        userStore.logout()
        router.push('/login')
        message.success('已退出登录')
      }
    })
  } else if (key === 'profile') {
    router.push('/profile')
  }
}

const handleViewNotification = (item: any) => {
  if (!item.read) {
    notificationStore.markAsRead(item.id)
  }
  router.push('/notifications')
}

const handleMarkAllRead = () => {
  notificationStore.markAllAsRead()
  message.success('已全部标记为已读')
}

onMounted(() => {
  userStore.initFromStorage()
  notificationStore.setNotifications(mockNotifications)
})
</script>

<style scoped>
.logo-container {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid #e8e8e8;
}
</style>
