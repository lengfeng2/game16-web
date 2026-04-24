<template>
  <div>
    <n-card title="报表分析">
      <template #header-extra>
        <n-space>
          <n-button type="primary" @click="exportPDF">
            <template #icon>
              <n-icon><document-text-outline /></n-icon>
            </template>
            导出PDF
          </n-button>
          <n-date-picker
            v-model:value="dateRange"
            type="daterange"
            placeholder="选择日期范围"
          />
        </n-space>
      </template>

      <n-grid :cols="24" :x-gap="16" :y-gap="16">
        <n-gi :span="12">
          <n-card title="按区域销售统计">
            <div ref="regionChartRef" style="height: 300px"></div>
          </n-card>
        </n-gi>

        <n-gi :span="12">
          <n-card title="按行业销售统计">
            <div ref="industryChartRef" style="height: 300px"></div>
          </n-card>
        </n-gi>

        <n-gi :span="12">
          <n-card title="客户增长趋势">
            <div ref="customerChartRef" style="height: 300px"></div>
          </n-card>
        </n-gi>

        <n-gi :span="12">
          <n-card title="线索转化率分析">
            <div ref="conversionChartRef" style="height: 300px"></div>
          </n-card>
        </n-gi>

        <n-gi :span="24">
          <n-card title="销售明细表">
            <n-data-table
              :columns="tableColumns"
              :data="tableData"
              :pagination="tablePagination"
              row-key="region"
            />
          </n-card>
        </n-gi>
      </n-grid>
    </n-card>

    <div ref="printContainer" style="display: none">
      <div style="padding: 20px; font-family: Arial, sans-serif">
        <h1 style="text-align: center; color: #18a058; margin-bottom: 30px">CRM销售报表</h1>
        <div style="margin-bottom: 20px">
          <p><strong>报告日期：</strong>{{ currentDate }}</p>
          <p><strong>统计范围：</strong>{{ dateRangeText }}</p>
        </div>
        <h3 style="margin-top: 30px; margin-bottom: 15px; color: #2080f0">按区域销售统计</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px">
          <thead>
            <tr style="background-color: #f3f7ff">
              <th style="border: 1px solid #ddd; padding: 10px; text-align: left">区域</th>
              <th style="border: 1px solid #ddd; padding: 10px; text-align: right">销售额(元)</th>
              <th style="border: 1px solid #ddd; padding: 10px; text-align: right">订单数</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in mockReportData.salesByRegion" :key="item.region">
              <td style="border: 1px solid #ddd; padding: 10px">{{ item.region }}</td>
              <td style="border: 1px solid #ddd; padding: 10px; text-align: right">¥{{ item.sales.toLocaleString() }}</td>
              <td style="border: 1px solid #ddd; padding: 10px; text-align: right">{{ item.orders }}</td>
            </tr>
          </tbody>
          <tfoot>
            <tr style="background-color: #fafafa; font-weight: bold">
              <td style="border: 1px solid #ddd; padding: 10px">合计</td>
              <td style="border: 1px solid #ddd; padding: 10px; text-align: right">¥{{ totalSales.toLocaleString() }}</td>
              <td style="border: 1px solid #ddd; padding: 10px; text-align: right">{{ totalOrders }}</td>
            </tr>
          </tfoot>
        </table>

        <h3 style="margin-top: 30px; margin-bottom: 15px; color: #2080f0">按行业销售统计</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px">
          <thead>
            <tr style="background-color: #f3f7ff">
              <th style="border: 1px solid #ddd; padding: 10px; text-align: left">行业</th>
              <th style="border: 1px solid #ddd; padding: 10px; text-align: right">销售额(元)</th>
              <th style="border: 1px solid #ddd; padding: 10px; text-align: right">客户数</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in mockReportData.salesByIndustry" :key="item.industry">
              <td style="border: 1px solid #ddd; padding: 10px">{{ item.industry }}</td>
              <td style="border: 1px solid #ddd; padding: 10px; text-align: right">¥{{ item.sales.toLocaleString() }}</td>
              <td style="border: 1px solid #ddd; padding: 10px; text-align: right">{{ item.customers }}</td>
            </tr>
          </tbody>
        </table>

        <h3 style="margin-top: 30px; margin-bottom: 15px; color: #2080f0">线索转化率分析</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px">
          <thead>
            <tr style="background-color: #f3f7ff">
              <th style="border: 1px solid #ddd; padding: 10px; text-align: left">来源</th>
              <th style="border: 1px solid #ddd; padding: 10px; text-align: right">线索数</th>
              <th style="border: 1px solid #ddd; padding: 10px; text-align: right">转化数</th>
              <th style="border: 1px solid #ddd; padding: 10px; text-align: right">转化率</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in mockReportData.conversionRate" :key="item.source">
              <td style="border: 1px solid #ddd; padding: 10px">{{ item.source }}</td>
              <td style="border: 1px solid #ddd; padding: 10px; text-align: right">{{ item.leads }}</td>
              <td style="border: 1px solid #ddd; padding: 10px; text-align: right">{{ item.converted }}</td>
              <td style="border: 1px solid #ddd; padding: 10px; text-align: right">{{ item.rate }}%</td>
            </tr>
          </tbody>
        </table>

        <div style="margin-top: 50px; text-align: center; color: #999; font-size: 12px">
          <p>--- 报表结束 ---</p>
          <p>CRM管理系统 © 2024</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import * as echarts from 'echarts'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { useMessage } from 'naive-ui'
import { DocumentTextOutline } from '@vicons/ionicons5'
import { mockReportData } from '@/mock'

const message = useMessage()

const regionChartRef = ref<HTMLElement | null>(null)
const industryChartRef = ref<HTMLElement | null>(null)
const customerChartRef = ref<HTMLElement | null>(null)
const conversionChartRef = ref<HTMLElement | null>(null)
const printContainer = ref<HTMLElement | null>(null)

const dateRange = ref<[number, number] | null>(null)

const currentDate = computed(() => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
})

const dateRangeText = computed(() => {
  if (dateRange.value) {
    const start = new Date(dateRange.value[0])
    const end = new Date(dateRange.value[1])
    return `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, '0')}-${String(start.getDate()).padStart(2, '0')} 至 ${end.getFullYear()}-${String(end.getMonth() + 1).padStart(2, '0')}-${String(end.getDate()).padStart(2, '0')}`
  }
  return '2024-01-01 至 2024-12-31'
})

const totalSales = computed(() => {
  return mockReportData.salesByRegion.reduce((sum, item) => sum + item.sales, 0)
})

const totalOrders = computed(() => {
  return mockReportData.salesByRegion.reduce((sum, item) => sum + item.orders, 0)
})

const tableData = mockReportData.salesByRegion

const tableColumns = [
  { title: '区域', key: 'region', width: 150 },
  {
    title: '销售额',
    key: 'sales',
    width: 150,
    render: (row: any) => {
      return <n-text type="success" strong>¥{row.sales.toLocaleString()}</n-text>
    }
  },
  { title: '订单数', key: 'orders', width: 100 }
]

const tablePagination = {
  page: 1,
  pageSize: 10,
  itemCount: tableData.length,
  showSizePicker: true,
  pageSizes: [10, 20, 50],
  prefix: (info: any) => `共 ${info.itemCount} 条数据`
}

const initRegionChart = () => {
  if (!regionChartRef.value) return
  const chart = echarts.init(regionChartRef.value)
  const option = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: { type: 'category', data: mockReportData.salesByRegion.map(item => item.region) },
    yAxis: { type: 'value', name: '万元' },
    series: [
      {
        name: '销售额',
        type: 'bar',
        barWidth: '50%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#2080f0' },
            { offset: 1, color: '#63b2ff' }
          ]),
          borderRadius: [4, 4, 0, 0]
        },
        data: mockReportData.salesByRegion.map(item => item.sales / 10000)
      }
    ]
  }
  chart.setOption(option)
}

const initIndustryChart = () => {
  if (!industryChartRef.value) return
  const chart = echarts.init(industryChartRef.value)
  const option = {
    tooltip: { trigger: 'item' },
    legend: { orient: 'vertical', right: '5%', top: 'center' },
    series: [
      {
        name: '销售占比',
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: { borderRadius: 10, borderColor: '#fff', borderWidth: 2 },
        label: { show: false },
        emphasis: { label: { show: true, fontSize: 14, fontWeight: 'bold' } },
        data: mockReportData.salesByIndustry.map((item, index) => ({
          value: item.sales,
          name: item.industry,
          itemStyle: {
            color: ['#18a058', '#2080f0', '#f0a020', '#d03050', '#8a8a8a'][index]
          }
        }))
      }
    ]
  }
  chart.setOption(option)
}

const initCustomerChart = () => {
  if (!customerChartRef.value) return
  const chart = echarts.init(customerChartRef.value)
  const option = {
    tooltip: { trigger: 'axis' },
    legend: { data: ['新增客户', '活跃客户'] },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: { type: 'category', boundaryGap: false, data: mockReportData.customerTrend.map(item => item.month) },
    yAxis: { type: 'value', name: '数量' },
    series: [
      {
        name: '新增客户',
        type: 'line',
        smooth: true,
        areaStyle: { color: 'rgba(24, 160, 88, 0.2)' },
        lineStyle: { color: '#18a058', width: 3 },
        itemStyle: { color: '#18a058' },
        data: mockReportData.customerTrend.map(item => item.newCustomers)
      },
      {
        name: '活跃客户',
        type: 'line',
        smooth: true,
        areaStyle: { color: 'rgba(32, 128, 240, 0.2)' },
        lineStyle: { color: '#2080f0', width: 3 },
        itemStyle: { color: '#2080f0' },
        data: mockReportData.customerTrend.map(item => item.activeCustomers)
      }
    ]
  }
  chart.setOption(option)
}

const initConversionChart = () => {
  if (!conversionChartRef.value) return
  const chart = echarts.init(conversionChartRef.value)
  const option = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { data: ['线索数', '转化数'] },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: { type: 'category', data: mockReportData.conversionRate.map(item => item.source) },
    yAxis: { type: 'value', name: '数量' },
    series: [
      {
        name: '线索数',
        type: 'bar',
        barWidth: '30%',
        itemStyle: { color: '#2080f0', borderRadius: [4, 4, 0, 0] },
        data: mockReportData.conversionRate.map(item => item.leads)
      },
      {
        name: '转化数',
        type: 'bar',
        barWidth: '30%',
        itemStyle: { color: '#18a058', borderRadius: [4, 4, 0, 0] },
        data: mockReportData.conversionRate.map(item => item.converted)
      }
    ]
  }
  chart.setOption(option)
}

const exportPDF = async () => {
  message.loading('正在生成PDF...', { duration: 0 })
  
  try {
    const doc = new jsPDF()
    
    doc.setFontSize(20)
    doc.setTextColor(24, 160, 88)
    doc.text('CRM销售报表', 105, 25, { align: 'center' })
    
    doc.setFontSize(10)
    doc.setTextColor(102, 102, 102)
    doc.text(`报告日期：${currentDate.value}`, 20, 40)
    doc.text(`统计范围：${dateRangeText.value}`, 20, 48)
    
    let startY = 65
    
    doc.setFontSize(14)
    doc.setTextColor(32, 128, 240)
    doc.text('按区域销售统计', 20, startY)
    startY += 10
    
    const regionData = mockReportData.salesByRegion.map((item, index) => [
      index + 1,
      item.region,
      `¥${item.sales.toLocaleString()}`,
      item.orders.toString()
    ])
    regionData.push(['', '合计', `¥${totalSales.value.toLocaleString()}`, totalOrders.value.toString()])
    
    autoTable(doc, {
      startY,
      head: [['序号', '区域', '销售额', '订单数']],
      body: regionData,
      theme: 'grid',
      headStyles: { fillColor: [243, 247, 255], textColor: [0, 0, 0], fontStyle: 'bold' },
      styles: { fontSize: 10, cellPadding: 5 }
    })
    
    const finalY = (doc as any).lastAutoTable.finalY + 20
    
    doc.setFontSize(14)
    doc.setTextColor(32, 128, 240)
    doc.text('线索转化率分析', 20, finalY)
    
    const conversionData = mockReportData.conversionRate.map((item, index) => [
      index + 1,
      item.source,
      item.leads.toString(),
      item.converted.toString(),
      `${item.rate}%`
    ])
    
    autoTable(doc, {
      startY: finalY + 10,
      head: [['序号', '来源', '线索数', '转化数', '转化率']],
      body: conversionData,
      theme: 'grid',
      headStyles: { fillColor: [243, 247, 255], textColor: [0, 0, 0], fontStyle: 'bold' },
      styles: { fontSize: 10, cellPadding: 5 }
    })
    
    const pageCount = doc.internal.getNumberOfPages()
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i)
      doc.setFontSize(8)
      doc.setTextColor(153, 153, 153)
      doc.text(`CRM管理系统 © 2024 | 第 ${i} 页 / 共 ${pageCount} 页`, 105, 290, { align: 'center' })
    }
    
    doc.save(`CRM销售报表_${currentDate.value}.pdf`)
    message.destroy()
    message.success('PDF导出成功')
  } catch (error) {
    message.destroy()
    message.error('PDF导出失败')
    console.error(error)
  }
}

onMounted(() => {
  initRegionChart()
  initIndustryChart()
  initCustomerChart()
  initConversionChart()
})
</script>
