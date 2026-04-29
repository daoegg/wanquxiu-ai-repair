export const repairers = [
  {
    id: 'r001',
    name: '阿泽电子玩具维修',
    city: '广州',
    avatar: 'AZ',
    rating: 4.9,
    finishedOrders: 128,
    responseMinutes: 18,
    tags: ['电子玩具', '声光故障', '线路焊接', '轻改造'],
    intro: '擅长电子玩具声光模块、线路接触不良、简单改色和配件加固。'
  },
  {
    id: 'r002',
    name: '模型手作工坊',
    city: '佛山',
    avatar: 'MX',
    rating: 4.8,
    finishedOrders: 86,
    responseMinutes: 25,
    tags: ['模型手办', '外壳修复', '补色', '透明件处理'],
    intro: '擅长模型手办外观修补、断件粘接、补色和细节修复。'
  },
  {
    id: 'r003',
    name: '潮玩养护站',
    city: '深圳',
    avatar: 'CW',
    rating: 4.7,
    finishedOrders: 64,
    responseMinutes: 35,
    tags: ['潮玩', '清洁养护', '外观改造', '包装修复'],
    intro: '面向潮玩收藏用户，提供清洁、轻修复、展示保养和改造建议。'
  }
];

export const cases = [
  {
    id: 'c001',
    title: '电子恐龙玩具发声模块修复',
    category: '高端电子玩具',
    problem: '按键无反应，喇叭偶尔有杂音。',
    solution: '检测电池仓、开关触点和喇叭线路，重新焊接松动线路并清洁触点。',
    priceRange: '60-120 元',
    duration: '2-3 天',
    tags: ['发声故障', '线路接触不良', '焊接']
  },
  {
    id: 'c002',
    title: '机甲模型关节松动与外壳补色',
    category: '模型手办',
    problem: '关节松动，肩甲有掉漆和白痕。',
    solution: '局部加固关节，清洁表面后补色并做保护处理。',
    priceRange: '80-180 元',
    duration: '3-5 天',
    tags: ['关节松动', '外壳磨损', '补色']
  },
  {
    id: 'c003',
    title: '潮玩展示底座灯光改造',
    category: '潮玩改造',
    problem: '用户希望增加展示灯光，但不破坏本体。',
    solution: '采用可拆卸式灯带和外置电源方案，保留原结构，降低改造风险。',
    priceRange: '100-260 元',
    duration: '4-7 天',
    tags: ['灯光改造', '无损改造', '展示优化']
  }
];

export const orders = [
  {
    id: 'o202604001',
    title: '电动恐龙玩具灯光不亮',
    user: '李同学',
    repairer: '阿泽电子玩具维修',
    amount: 88,
    status: '报价待确认',
    afterSale: '无',
    createdAt: '2026-04-22'
  },
  {
    id: 'o202604002',
    title: '手办断件修复与补色',
    user: '陈同学',
    repairer: '模型手作工坊',
    amount: 156,
    status: '维修中',
    afterSale: '无',
    createdAt: '2026-04-24'
  },
  {
    id: 'o202604003',
    title: '潮玩底座灯光改造',
    user: '小许',
    repairer: '潮玩养护站',
    amount: 220,
    status: '已完成',
    afterSale: '用户已评价',
    createdAt: '2026-04-25'
  }
];

export const stats = {
  visits30d: 6344,
  visitors30d: 2252,
  exposure30d: 34449,
  views30d: 5847,
  inquiries30d: 163,
  paidOrders30d: 23,
  expectedRepairers: '10-20',
  expectedMonthlyOrders: '35-70'
};
