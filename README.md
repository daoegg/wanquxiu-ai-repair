# 玩趣修 Wanquxiu Prototype

玩趣修是一个 **AI 驱动的玩具维修线上撮合小程序原型系统**，面向高端电子玩具、模型手办、潮玩和改造需求用户，提供维修需求发布、故障初筛、维修师展示、报价沟通、订单记录、评价反馈和售后摘要等能力。

> 这个仓库适合用于 GitHub 展示、创新创业项目答辩演示、MiMo Token 活动申请材料补充。当前版本是 Web 原型 + Node API 原型，不包含真实支付、真实物流和真实微信登录。

## 核心功能

- 用户发布维修需求：标题、品类、故障描述、预算、联系方式。
- AI 故障初筛：把用户描述整理为故障类型、维修师追问清单、报价沟通话术、风险提示、寄送注意事项。
- 维修师展示：维修师能力标签、评分、历史订单、案例。
- 案例展示：维修前后对比、处理方式、费用区间。
- 订单看板：订单状态、金额、维修师、售后状态。
- 数据概览：访问量、询单数、订单数、转化率等演示数据。
- MiMo 适配预留：默认使用本地 AI 原型；如 MiMo 提供 OpenAI 兼容接口，可通过 `.env` 接入。

## 技术栈

- 前端：React + Vite + 原生 CSS
- 后端：Node.js + Express
- 数据：内置 Mock Data + 本地 JSON 文件
- AI：本地规则引擎 / 可选 MiMo API 适配

## 快速开始

### 1. 克隆仓库

```bash
git clone <你的仓库地址>
cd wanquxiu-prototype
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

```bash
cp .env.example .env
```

不接 MiMo API 也可以直接运行。系统会使用本地启发式 AI 原型。

如你的 MiMo API 是 OpenAI Chat Completions 兼容接口，可在 `.env` 中填写：

```bash
MIMO_API_KEY=你的key
MIMO_BASE_URL=https://你的-mimo-api-base-url
MIMO_MODEL=你的模型名
```

如果接口格式不同，修改 `apps/api/src/mimoClient.js` 里的 `callMimoCompatibleApi` 即可。

### 4. 启动开发环境

```bash
npm run dev
```

默认地址：

- 前端：http://localhost:5173
- 后端：http://localhost:8787/api/health

## 项目结构

```text
wanquxiu-prototype/
├─ apps/
│  ├─ api/                 # Express API 原型
│  │  ├─ src/
│  │  │  ├─ server.js
│  │  │  ├─ mimoClient.js
│  │  │  └─ mockData.js
│  │  └─ data/
│  │     └─ orders.json
│  └─ web/                 # React Web 原型
│     ├─ src/
│     │  ├─ components/
│     │  ├─ data/
│     │  ├─ App.jsx
│     │  ├─ main.jsx
│     │  └─ styles.css
│     └─ index.html
├─ .env.example
├─ package.json
└─ README.md
```

## 推荐 GitHub 提交命令

```bash
git init
git add .
git commit -m "feat: add Wanquxiu AI repair matching prototype"
git branch -M main
git remote add origin <你的GitHub仓库地址>
git push -u origin main
```

## 后续可迭代方向

- 接入微信小程序端。
- 接入真实用户登录、维修师认证和案例审核。
- 接入对象存储，用于上传损坏图片和维修结果图片。
- 接入真实 MiMo API，增强故障识别、报价辅助和售后总结。
- 接入支付、物流和消息通知。

## 免责声明

本项目为课程、竞赛、创业验证和 API 活动申请使用的原型系统。真实上线前，需要补充用户协议、隐私政策、支付合规、维修纠纷处理规则、平台责任边界和数据安全措施。
