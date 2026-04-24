import type { UserInfo } from '@/stores/user'
import type { Notification } from '@/stores/notification'

export const mockUsers: UserInfo[] = [
  {
    id: 1,
    username: 'admin',
    name: '管理员',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    email: 'admin@crm.com',
    phone: '13800138000',
    role: '系统管理员',
    department: '技术部'
  }
]

export const mockLeads = [
  { id: 1, name: '张三', phone: '13800000001', email: 'zhangsan@example.com', source: '官网', status: 'new', intention: '高', createTime: '2024-01-15', owner: '李经理', description: '对产品感兴趣，需要进一步了解' },
  { id: 2, name: '李四', phone: '13800000002', email: 'lisi@example.com', source: '展会', status: 'following', intention: '中', createTime: '2024-01-16', owner: '王销售', description: '已联系，需要发送产品资料' },
  { id: 3, name: '王五', phone: '13800000003', email: 'wangwu@example.com', source: '推荐', status: 'converted', intention: '高', createTime: '2024-01-10', owner: '赵主管', description: '已转为客户，正在跟进' },
  { id: 4, name: '赵六', phone: '13800000004', email: 'zhaoliu@example.com', source: '广告', status: 'new', intention: '低', createTime: '2024-01-18', owner: '孙销售', description: '初步接触，意向不明确' },
  { id: 5, name: '钱七', phone: '13800000005', email: 'qianqi@example.com', source: '官网', status: 'following', intention: '高', createTime: '2024-01-12', owner: '周经理', description: '已约见，对解决方案很感兴趣' }
]

export const mockCustomers = [
  { id: 1, name: '科技有限公司', contact: '张总', phone: '13900000001', email: 'info@tech.com', industry: 'IT互联网', level: 'A', source: '展会', status: 'active', createTime: '2023-12-01', address: '北京市朝阳区科技园区' },
  { id: 2, name: '贸易公司', contact: '李总', phone: '13900000002', email: 'contact@trade.com', industry: '贸易', level: 'B', source: '推荐', status: 'active', createTime: '2023-11-15', address: '上海市浦东新区' },
  { id: 3, name: '制造集团', contact: '王总', phone: '13900000003', email: 'service@manu.com', industry: '制造业', level: 'A', source: '官网', status: 'active', createTime: '2023-10-20', address: '广州市天河区' },
  { id: 4, name: '咨询公司', contact: '赵总', phone: '13900000004', email: 'info@consult.com', industry: '咨询服务', level: 'C', source: '广告', status: 'inactive', createTime: '2023-09-10', address: '深圳市南山区' },
  { id: 5, name: '金融服务公司', contact: '钱总', phone: '13900000005', email: 'contact@finance.com', industry: '金融', level: 'A', source: '展会', status: 'active', createTime: '2023-12-05', address: '杭州市西湖区' }
]

export const mockContacts = [
  { id: 1, name: '张经理', phone: '13800000001', email: 'zhang@tech.com', position: '技术总监', customerName: '科技有限公司', department: '技术部', birthday: '1985-03-15', createTime: '2023-12-01', note: '决策人，对技术方案很关注' },
  { id: 2, name: '李经理', phone: '13800000002', email: 'li@trade.com', position: '采购经理', customerName: '贸易公司', department: '采购部', birthday: '1988-07-22', createTime: '2023-11-15', note: '负责采购，价格敏感' },
  { id: 3, name: '王经理', phone: '13800000003', email: 'wang@manu.com', position: '生产总监', customerName: '制造集团', department: '生产部', birthday: '1980-01-10', createTime: '2023-10-20', note: '关注效率提升' },
  { id: 4, name: '赵经理', phone: '13800000004', email: 'zhao@consult.com', position: '合伙人', customerName: '咨询公司', department: '咨询部', birthday: '1978-11-05', createTime: '2023-09-10', note: '公司决策人' },
  { id: 5, name: '钱经理', phone: '13800000005', email: 'qian@finance.com', position: '风控总监', customerName: '金融服务公司', department: '风控部', birthday: '1982-05-20', createTime: '2023-12-05', note: '关注合规和安全' }
]

export const mockOpportunities = [
  { id: 1, name: 'ERP系统升级', customerName: '科技有限公司', amount: 500000, stage: '需求确认', probability: 70, expectedCloseDate: '2024-03-15', owner: '李经理', createTime: '2024-01-10', description: '客户需要升级现有ERP系统，提升业务效率' },
  { id: 2, name: 'CRM系统采购', customerName: '贸易公司', amount: 300000, stage: '方案演示', probability: 50, expectedCloseDate: '2024-03-20', owner: '王销售', createTime: '2024-01-12', description: '贸易公司需要CRM系统管理客户关系' },
  { id: 3, name: 'MES系统实施', customerName: '制造集团', amount: 800000, stage: '商务谈判', probability: 80, expectedCloseDate: '2024-02-28', owner: '赵主管', createTime: '2024-01-05', description: '制造集团需要MES系统实现生产数字化' },
  { id: 4, name: 'OA系统建设', customerName: '咨询公司', amount: 200000, stage: '初步接触', probability: 30, expectedCloseDate: '2024-04-01', owner: '孙销售', createTime: '2024-01-18', description: '咨询公司需要OA系统提升内部协作' },
  { id: 5, name: '数据分析平台', customerName: '金融服务公司', amount: 600000, stage: '合同签署', probability: 90, expectedCloseDate: '2024-02-15', owner: '周经理', createTime: '2024-01-08', description: '金融公司需要数据分析平台进行风险评估' }
]

export const mockFollowUps = [
  { id: 1, customerName: '科技有限公司', contactName: '张经理', type: '电话沟通', content: '与张经理电话沟通，了解ERP升级的具体需求，客户希望提升库存管理效率。', result: '已确定需要进一步演示方案', nextFollowTime: '2024-02-01 10:00', createTime: '2024-01-25 14:30', operator: '李经理' },
  { id: 2, customerName: '贸易公司', contactName: '李经理', type: '邮件发送', content: '给李经理发送了CRM系统的产品资料和报价单。', result: '等待回复', nextFollowTime: '2024-01-30 09:00', createTime: '2024-01-24 16:00', operator: '王销售' },
  { id: 3, customerName: '制造集团', contactName: '王经理', type: '上门拜访', content: '上门拜访王经理，现场演示了MES系统的主要功能，客户对实时数据监控很感兴趣。', result: '客户表示愿意进一步商谈', nextFollowTime: '2024-02-05 14:00', createTime: '2024-01-23 09:30', operator: '赵主管' },
  { id: 4, customerName: '咨询公司', contactName: '赵经理', type: '微信沟通', content: '通过微信与赵经理联系，初步介绍了OA系统的功能，赵经理表示需要与团队讨论。', result: '需要跟进', nextFollowTime: '2024-01-28 11:00', createTime: '2024-01-22 15:00', operator: '孙销售' },
  { id: 5, customerName: '金融服务公司', contactName: '钱经理', type: '线上会议', content: '与钱经理进行线上会议，详细讨论了数据分析平台的功能和价格，客户对风险评估模型很关注。', result: '已达成初步合作意向', nextFollowTime: '2024-02-10 10:00', createTime: '2024-01-21 10:00', operator: '周经理' }
]

export const mockContracts = [
  { id: 1, contractNo: 'HT202401001', name: '科技有限公司ERP系统服务合同', customerName: '科技有限公司', amount: 500000, status: 'signed', signDate: '2024-01-15', startDate: '2024-02-01', endDate: '2025-01-31', createTime: '2024-01-10', operator: '李经理' },
  { id: 2, contractNo: 'HT202401002', name: '贸易公司CRM系统采购合同', customerName: '贸易公司', amount: 300000, status: 'pending', signDate: '', startDate: '2024-03-01', endDate: '2025-02-28', createTime: '2024-01-12', operator: '王销售' },
  { id: 3, contractNo: 'HT202401003', name: '制造集团MES系统实施合同', customerName: '制造集团', amount: 800000, status: 'signed', signDate: '2024-01-20', startDate: '2024-02-15', endDate: '2025-02-14', createTime: '2024-01-05', operator: '赵主管' },
  { id: 4, contractNo: 'HT202401004', name: '咨询公司OA系统建设合同', customerName: '咨询公司', amount: 200000, status: 'draft', signDate: '', startDate: '', endDate: '', createTime: '2024-01-18', operator: '孙销售' },
  { id: 5, contractNo: 'HT202401005', name: '金融服务公司数据分析平台合同', customerName: '金融服务公司', amount: 600000, status: 'signed', signDate: '2024-01-25', startDate: '2024-02-01', endDate: '2025-01-31', createTime: '2024-01-08', operator: '周经理' }
]

export const mockPayments = [
  { id: 1, paymentNo: 'SK202401001', contractNo: 'HT202401001', customerName: '科技有限公司', amount: 250000, paymentType: '首付款', status: 'received', receivedDate: '2024-01-20', dueDate: '2024-01-25', operator: '李经理' },
  { id: 2, paymentNo: 'SK202401002', contractNo: 'HT202401003', customerName: '制造集团', amount: 400000, paymentType: '首付款', status: 'received', receivedDate: '2024-01-22', dueDate: '2024-01-28', operator: '赵主管' },
  { id: 3, paymentNo: 'SK202401003', contractNo: 'HT202401005', customerName: '金融服务公司', amount: 300000, paymentType: '首付款', status: 'pending', receivedDate: '', dueDate: '2024-02-05', operator: '周经理' },
  { id: 4, paymentNo: 'SK202401004', contractNo: 'HT202401001', customerName: '科技有限公司', amount: 250000, paymentType: '尾款', status: 'pending', receivedDate: '', dueDate: '2024-07-01', operator: '李经理' },
  { id: 5, paymentNo: 'SK202401005', contractNo: 'HT202401003', customerName: '制造集团', amount: 400000, paymentType: '尾款', status: 'pending', receivedDate: '', dueDate: '2024-08-15', operator: '赵主管' }
]

export const mockApprovals = [
  { id: 1, approvalNo: 'SP202401001', title: '科技有限公司合同审批', type: '合同审批', applicant: '李经理', applyTime: '2024-01-10', status: 'approved', currentStep: '已完成', approvalHistory: [
    { step: '部门经理审批', approver: '部门经理', status: 'approved', opinion: '同意', time: '2024-01-11' },
    { step: '法务审核', approver: '法务专员', status: 'approved', opinion: '合同条款无问题', time: '2024-01-12' },
    { step: '总经理审批', approver: '总经理', status: 'approved', opinion: '同意', time: '2024-01-13' }
  ] },
  { id: 2, approvalNo: 'SP202401002', title: '贸易公司折扣申请', type: '折扣审批', applicant: '王销售', applyTime: '2024-01-15', status: 'pending', currentStep: '部门经理审批', approvalHistory: [
    { step: '部门经理审批', approver: '部门经理', status: 'pending', opinion: '', time: '' }
  ] },
  { id: 3, approvalNo: 'SP202401003', title: '制造集团合同审批', type: '合同审批', applicant: '赵主管', applyTime: '2024-01-05', status: 'approved', currentStep: '已完成', approvalHistory: [
    { step: '部门经理审批', approver: '部门经理', status: 'approved', opinion: '同意', time: '2024-01-06' },
    { step: '法务审核', approver: '法务专员', status: 'approved', opinion: '合同合规', time: '2024-01-07' },
    { step: '总经理审批', approver: '总经理', status: 'approved', opinion: '同意', time: '2024-01-08' }
  ] },
  { id: 4, approvalNo: 'SP202401004', title: '咨询公司优惠申请', type: '折扣审批', applicant: '孙销售', applyTime: '2024-01-20', status: 'rejected', currentStep: '已驳回', approvalHistory: [
    { step: '部门经理审批', approver: '部门经理', status: 'rejected', opinion: '折扣力度过大', time: '2024-01-21' }
  ] },
  { id: 5, approvalNo: 'SP202401005', title: '金融服务公司合同审批', type: '合同审批', applicant: '周经理', applyTime: '2024-01-08', status: 'pending', currentStep: '法务审核', approvalHistory: [
    { step: '部门经理审批', approver: '部门经理', status: 'approved', opinion: '同意', time: '2024-01-09' },
    { step: '法务审核', approver: '法务专员', status: 'pending', opinion: '', time: '' }
  ] }
]

export const mockNotifications: Notification[] = [
  { id: 1, title: '新的审批任务', content: '您有一个新的审批任务需要处理：贸易公司折扣申请', type: 'approval', read: false, createdAt: '2024-01-25 10:00' },
  { id: 2, title: '合同到期提醒', content: '科技有限公司的合同将于30天后到期，请及时跟进', type: 'system', read: false, createdAt: '2024-01-24 16:00' },
  { id: 3, title: '回款提醒', content: '金融服务公司的首付款已到账，金额：300,000元', type: 'message', read: true, createdAt: '2024-01-23 09:00' },
  { id: 4, title: '商机跟进提醒', content: '您有3个商机需要在本周内跟进，请及时处理', type: 'task', read: true, createdAt: '2024-01-22 14:00' },
  { id: 5, title: '系统更新通知', content: 'CRM系统将于本周六凌晨2:00-4:00进行系统维护，请提前保存数据', type: 'system', read: true, createdAt: '2024-01-21 17:00' }
]

export const mockDashboardData = {
  stats: [
    { title: '总客户数', value: 1285, trend: 12.5, icon: 'people' },
    { title: '本月销售额', value: 2580000, trend: 8.3, icon: 'money' },
    { title: '待跟进商机', value: 36, trend: -5.2, icon: 'opportunity' },
    { title: '待审批事项', value: 8, trend: 15.0, icon: 'approval' }
  ],
  monthlySales: [
    { month: '1月', value: 180 },
    { month: '2月', value: 210 },
    { month: '3月', value: 195 },
    { month: '4月', value: 250 },
    { month: '5月', value: 280 },
    { month: '6月', value: 320 }
  ],
  leadSource: [
    { name: '官网', value: 35 },
    { name: '展会', value: 25 },
    { name: '推荐', value: 20 },
    { name: '广告', value: 15 },
    { name: '其他', value: 5 }
  ],
  opportunityStage: [
    { name: '初步接触', value: 15 },
    { name: '需求确认', value: 25 },
    { name: '方案演示', value: 20 },
    { name: '商务谈判', value: 18 },
    { name: '合同签署', value: 12 }
  ],
  recentActivities: [
    { id: 1, type: 'contract', title: '新合同签署', content: '科技有限公司签署了ERP系统服务合同', time: '10分钟前', user: '李经理' },
    { id: 2, type: 'payment', title: '回款到账', content: '制造集团首付款400,000元已到账', time: '30分钟前', user: '赵主管' },
    { id: 3, type: 'lead', title: '新线索', content: '孙销售新增了一条线索：咨询公司', time: '1小时前', user: '孙销售' },
    { id: 4, type: 'opportunity', title: '商机推进', content: '金融服务公司商机已推进到合同签署阶段', time: '2小时前', user: '周经理' },
    { id: 5, type: 'approval', title: '审批通过', content: '制造集团合同审批已全部通过', time: '3小时前', user: '总经理' }
  ]
}

export const mockReportData = {
  salesByRegion: [
    { region: '华东', sales: 1200000, orders: 45 },
    { region: '华南', sales: 950000, orders: 38 },
    { region: '华北', sales: 800000, orders: 32 },
    { region: '西南', sales: 450000, orders: 22 },
    { region: '西北', sales: 300000, orders: 15 },
    { region: '东北', sales: 250000, orders: 12 }
  ],
  salesByIndustry: [
    { industry: 'IT互联网', sales: 1500000, customers: 45 },
    { industry: '制造业', sales: 1200000, customers: 38 },
    { industry: '贸易', sales: 850000, customers: 32 },
    { industry: '金融', sales: 750000, customers: 25 },
    { industry: '咨询服务', sales: 400000, customers: 20 }
  ],
  customerTrend: [
    { month: '1月', newCustomers: 25, activeCustomers: 120 },
    { month: '2月', newCustomers: 32, activeCustomers: 135 },
    { month: '3月', newCustomers: 28, activeCustomers: 142 },
    { month: '4月', newCustomers: 35, activeCustomers: 155 },
    { month: '5月', newCustomers: 40, activeCustomers: 168 },
    { month: '6月', newCustomers: 38, activeCustomers: 175 }
  ],
  conversionRate: [
    { source: '官网', leads: 150, converted: 45, rate: 30 },
    { source: '展会', leads: 120, converted: 30, rate: 25 },
    { source: '推荐', leads: 80, converted: 28, rate: 35 },
    { source: '广告', leads: 100, converted: 20, rate: 20 },
    { source: '其他', leads: 50, converted: 8, rate: 16 }
  ]
}
