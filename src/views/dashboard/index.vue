<template>
  <div>
    <n-grid :cols="24" :x-gap="16" :y-gap="16">
      <n-gi :span="6" v-for="item in stats" :key="item.title">
        <n-card>
          <div style="display: flex; justify-content: space-between; align-items: center">
            <div>
              <n-text depth="3">{{ item.title }}</n-text>
              <div style="margin-top: 8px; display: flex; align-items: baseline">
                <n-statistic :value="item.value" :value-style="{ fontSize: '28px' }">
                  <template #prefix v-if="item.title.includes('销售额')">
                    <n-text type="success">¥</n-text>
                  </template>
                </n-statistic>
                <n-tag
                  :type="item.trend >= 0 ? 'success' : 'error'"
                  style="margin-left: 8px"
                  size="small"
                >
                  {{ item.trend >= 0 ? '+' : '' }}{{ item.trend }}%
                  <n-icon :size="14" style="margin-left: 2px">
                    <component :is="item.trend >= 0 ? ArrowUpOutline : ArrowDownOutline" />
                  </n-icon>
                </n-tag>
              </div>
            </div>
            <n-avatar :size="48" :color="getStatColor(item.icon)">
              <n-icon :size="28" style="color: #fff">
                <component :is="getStatIcon(item.icon)" />
              </n-icon>
            </n-avatar>
          </div>
        </n-card>
      </n-gi>

      <n-gi :span="16">
        <n-card title="月度销售趋势">
          <div ref="salesChartRef" style="height: 300px"></div>
        </n-card>
      </n-gi>

      <n-gi :span="8">
        <n-card title="线索来源分布">
          <div ref="leadSourceChartRef" style="height: 300px"></div>
        </n-card>
      </n-gi>

      <n-gi :span="12">
        <n-card title="商机阶段分布">
          <div ref="opportunityChartRef" style="height: 300px"></div>
        </n-card>
      </n-gi>

      <n-gi :span="12">
        <n-card title="最近动态">
          <n-timeline>
            <n-timeline-item
              v-for="item in recentActivities"
              :key="item.id"
              :type="getTimelineType(item.type)"
            >
              <template #icon>
                <n-icon>
                  <component :is="getActivityIcon(item.type)" />
                </n-icon>
              </template>
              <div style="display: flex; justify-content: space-between; align-items: center">
                <n-text strong>{{ item.title }}</n-text>
                <n-text depth="3" style="font-size: 12px">{{ item.time }}</n-text>
              </div>
              <n-text depth="2">{{ item.content }}</n-text>
              <n-text depth="3" style="font-size: 12px; display: block; margin-top: 4px">
                操作人：{{ item.user }}
              </n-text>
            </n-timeline-item>
          </n-timeline>
        </n-card>
      </n-gi>
    </n-grid>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
import {
  PeopleOutline,
  CashOutline,
  BusinessOutline,
  CheckmarkCircleOutline,
  ArrowUpOutline,
  ArrowDownOutline,
  DocumentTextOutline,
  AddCircleOutline
} from '@vicons/ionicons5'
import { mockDashboardData } from '@/mock'

const salesChartRef = ref<HTMLElement | null>(null)
const leadSourceChartRef = ref<HTMLElement | null>(null)
const opportunityChartRef = ref<HTMLElement | null>(null)

const stats = mockDashboardData.stats
const recentActivities = mockDashboardData.recentActivities

const getStatColor = (icon: string) => {
  const colors: Record<string, string> = {
    people: '#18a058',
    money: '#2080f0',
    opportunity: '#f0a020',
    approval: '#d03050'
  }
  return colors[icon] || '#18a058'
}

const getStatIcon = (icon: string) => {
  const icons: Record<string, any> = {
    people: PeopleOutline,
    money: CashOutline,
    opportunity: BusinessOutline,
    approval: CheckmarkCircleOutline
  }
  return icons[icon] || PeopleOutline
}

const getTimelineType = (type: string) => {
  const types: Record<string, any> = {
    contract: 'success',
    payment: 'info',
    lead: 'warning',
    opportunity: 'error',
    approval: 'default'
  }
  return types[type] || 'default'
}

const getActivityIcon = (type: string) => {
  const icons: Record<string, any> = {
    contract: DocumentTextOutline,
    payment: CashOutline,
    lead: AddCircleOutline,
    opportunity: BusinessOutline,
    approval: CheckmarkCircleOutline
  }
  return icons[type] || AddCircleOutline
}

const initSalesChart = () => {
  if (!salesChartRef.value) return
  const chart = echarts.init(salesChartRef.value)
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['销售额']
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: mockDashboardData.monthlySales.map(item => item.month)
    },
    yAxis: {
      type: 'value',
      name: '万元'
    },
    series: [
      {
        name: '销售额',
        type: 'line',
        smooth: true,
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(32, 128, 240, 0.3)' },
            { offset: 1, color: 'rgba(32, 128, 240, 0.05)' }
          ])
        },
        lineStyle: {
          color: '#2080f0',
          width: 3
        },
        itemStyle: {
          color: '#2080f0'
        },
        data: mockDashboardData.monthlySales.map(item => item.value)
      }
    ]
  }
  chart.setOption(option)
}

const initLeadSourceChart = () => {
  if (!leadSourceChartRef.value) return
  const chart = echarts.init(leadSourceChartRef.value)
  const option = {
    tooltip: {
      trigger: 'item'
    },
    legend: {
      orient: 'vertical',
      right: '5%',
      top: 'center'
    },
    series: [
      {
        name: '线索来源',
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: 'bold'
          }
        },
        data: mockDashboardData.leadSource.map((item, index) => ({
          value: item.value,
          name: item.name,
          itemStyle: {
            color: ['#18a058', '#2080f0', '#f0a020', '#d03050', '#8a8a8a'][index]
          }
        }))
      }
    ]
  }
  chart.setOption(option)
}

const initOpportunityChart = () => {
  if (!opportunityChartRef.value) return
  const chart = echarts.init(opportunityChartRef.value)
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: mockDashboardData.opportunityStage.map(item => item.name)
    },
    yAxis: {
      type: 'value',
      name: '数量'
    },
    series: [
      {
        name: '商机数量',
        type: 'bar',
        barWidth: '50%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#18a058' },
            { offset: 1, color: '#2db55d' }
          ]),
          borderRadius: [4, 4, 0, 0]
        },
        data: mockDashboardData.opportunityStage.map(item => item.value)
      }
    ]
  }
  chart.setOption(option)
}

onMounted(() => {
  initSalesChart()
  initLeadSourceChart()
  initOpportunityChart()
})
</script>
