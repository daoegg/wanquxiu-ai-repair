export const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8787';

export const defaultForm = {
  title: '电动恐龙玩具按键后不发声，灯偶尔闪一下',
  category: '高端电子玩具',
  description: '玩具之前摔过一次，现在按开关有时没反应，喇叭偶尔有杂音，灯光也不稳定。希望先判断能不能修，预算 150 元以内。',
  budget: 150,
  contact: '微信：demo-user'
};

export const statusSteps = [
  { title: '提交需求', description: '用户上传故障描述、预算、联系方式和图片。' },
  { title: 'AI 初筛', description: '系统整理故障类型、追问清单、报价话术和风险提示。' },
  { title: '维修师报价', description: '维修师根据图片和描述给出方案、周期和价格。' },
  { title: '寄送维修', description: '用户确认订单后寄送，平台留存过程记录。' },
  { title: '确认评价', description: '用户确认收货并评价，平台处理售后反馈。' }
];
