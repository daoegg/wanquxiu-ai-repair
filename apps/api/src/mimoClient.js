const DEFAULT_FAULT_MAP = [
  { keywords: ['不响', '声音', '喇叭', '发声', '音效', '杂音'], label: '发声模块故障' },
  { keywords: ['不亮', '灯', '发光', 'led', '闪烁'], label: '灯光模块故障' },
  { keywords: ['断', '裂', '摔', '外壳', '破损', '缺角'], label: '外壳/结构损坏' },
  { keywords: ['接触', '线路', '电线', '焊点', '短路', '电池仓'], label: '线路接触不良' },
  { keywords: ['配件', '缺失', '丢了', '少了', '替换'], label: '配件缺失' },
  { keywords: ['改造', '改色', '灯带', '加装', '定制'], label: '改造需求' }
];

function pickFaultTypes(text) {
  const lower = String(text || '').toLowerCase();
  const matched = DEFAULT_FAULT_MAP
    .filter((item) => item.keywords.some((keyword) => lower.includes(keyword.toLowerCase())))
    .map((item) => item.label);
  return matched.length > 0 ? [...new Set(matched)] : ['故障信息不足，需要维修师进一步确认'];
}

function estimateRange(faultTypes, budget) {
  const hasElectronic = faultTypes.some((type) => /发声|灯光|线路/.test(type));
  const hasShell = faultTypes.some((type) => /外壳|配件|改造/.test(type));
  let min = hasElectronic ? 60 : 40;
  let max = hasElectronic ? 180 : 120;
  if (hasShell) max += 80;
  if (budget && Number(budget) > 0) {
    max = Math.min(Math.max(max, Number(budget)), Number(budget));
  }
  return `${min}-${max} 元，需以拆检和图片细节为准`;
}

function createLocalDiagnosis(payload) {
  const text = [payload.title, payload.category, payload.description].filter(Boolean).join(' ');
  const faultTypes = pickFaultTypes(text);
  const quoteRange = estimateRange(faultTypes, payload.budget);

  return {
    provider: 'local-prototype',
    summary: `${payload.category || '玩具'}维修需求：${payload.title || '未填写标题'}。用户描述为：${payload.description || '暂无详细描述'}。`,
    faultTypes,
    repairerQuestions: [
      '玩具是否进水、摔落或曾经自行拆修？',
      '故障是一直存在，还是偶尔出现？',
      '是否可以补充电池仓、主板位置、损坏位置的近距离图片？',
      '是否接受拆机检测后再确认最终报价？'
    ],
    quoteSuggestion: quoteRange,
    messageTemplate: `您好，已收到您的“${payload.title || '玩具维修'}”需求。根据当前描述，初步判断可能涉及${faultTypes.join('、')}。建议您补充损坏位置近照、玩具型号和故障出现时间。当前只能给出初步价格区间，最终报价需要结合图片和拆检结果确认。`,
    riskTips: [
      '电子玩具拆修可能存在原卡扣老化、外壳留下轻微拆卸痕迹的风险。',
      '改造类需求需要提前确认是否接受不可逆改动。',
      '如缺少原厂配件，可能需要使用替代件，外观或手感可能存在差异。'
    ],
    shippingNotes: [
      '寄送前请拍摄玩具外观、配件和包装照片留存。',
      '建议拆下电池并使用气泡膜包裹易碎部位。',
      '贵重模型建议选择可保价物流。'
    ],
    orderSummaryFields: ['故障类型', '维修范围', '预估费用', '维修周期', '风险确认', '售后承诺']
  };
}

function safeJsonFromText(text) {
  try {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    return JSON.parse(jsonMatch ? jsonMatch[0] : text);
  } catch {
    return null;
  }
}

async function callMimoCompatibleApi(payload) {
  const { MIMO_API_KEY, MIMO_BASE_URL, MIMO_MODEL } = process.env;
  if (!MIMO_API_KEY || !MIMO_BASE_URL || !MIMO_MODEL) {
    return null;
  }

  const prompt = `你是玩具维修撮合平台“玩趣修”的 AI 故障初筛助手。请根据用户维修需求输出 JSON，不要输出 Markdown。字段包括：summary, faultTypes, repairerQuestions, quoteSuggestion, messageTemplate, riskTips, shippingNotes, orderSummaryFields。

用户需求：
标题：${payload.title || ''}
品类：${payload.category || ''}
预算：${payload.budget || ''}
描述：${payload.description || ''}`;

  const response = await fetch(`${MIMO_BASE_URL.replace(/\/$/, '')}/v1/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${MIMO_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: MIMO_MODEL,
      messages: [
        { role: 'system', content: '你擅长把维修需求整理成结构化信息，输出必须是合法 JSON。' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.3
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`MiMo API request failed: ${response.status} ${errorText}`);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;
  const parsed = content ? safeJsonFromText(content) : null;

  if (!parsed) {
    return null;
  }

  return {
    provider: 'mimo-compatible-api',
    ...parsed
  };
}

export async function diagnoseRepairNeed(payload) {
  try {
    const remoteDiagnosis = await callMimoCompatibleApi(payload);
    if (remoteDiagnosis) return remoteDiagnosis;
    return createLocalDiagnosis(payload);
  } catch (error) {
    return {
      ...createLocalDiagnosis(payload),
      provider: 'local-fallback',
      warning: error.message
    };
  }
}
