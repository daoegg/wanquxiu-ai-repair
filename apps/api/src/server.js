import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { diagnoseRepairNeed } from './mimoClient.js';
import { cases, orders as defaultOrders, repairers, stats } from './mockData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.resolve(__dirname, '../data');
const ordersFile = path.join(dataDir, 'orders.json');

const app = express();
const port = Number(process.env.PORT || 8787);

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '2mb' }));

async function ensureOrdersFile() {
  await fs.mkdir(dataDir, { recursive: true });
  try {
    await fs.access(ordersFile);
  } catch {
    await fs.writeFile(ordersFile, JSON.stringify(defaultOrders, null, 2), 'utf8');
  }
}

async function readOrders() {
  await ensureOrdersFile();
  const text = await fs.readFile(ordersFile, 'utf8');
  return JSON.parse(text);
}

async function writeOrders(nextOrders) {
  await ensureOrdersFile();
  await fs.writeFile(ordersFile, JSON.stringify(nextOrders, null, 2), 'utf8');
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    name: 'wanquxiu-api',
    timestamp: new Date().toISOString(),
    aiProvider: process.env.MIMO_API_KEY ? 'mimo-compatible-api-or-fallback' : 'local-prototype'
  });
});

app.get('/api/stats', (_req, res) => {
  const conversionRate = `${((stats.paidOrders30d / stats.inquiries30d) * 100).toFixed(1)}%`;
  res.json({ ...stats, conversionRate });
});

app.get('/api/repairers', (_req, res) => {
  res.json(repairers);
});

app.get('/api/cases', (_req, res) => {
  res.json(cases);
});

app.get('/api/orders', async (_req, res, next) => {
  try {
    res.json(await readOrders());
  } catch (error) {
    next(error);
  }
});

app.post('/api/orders', async (req, res, next) => {
  try {
    const orders = await readOrders();
    const nextOrder = {
      id: `o${new Date().toISOString().slice(0, 10).replaceAll('-', '')}${randomUUID().slice(0, 4)}`,
      title: req.body.title || '未命名维修需求',
      user: req.body.user || '演示用户',
      repairer: req.body.repairer || '待匹配维修师',
      amount: Number(req.body.amount || 0),
      status: req.body.status || '需求已提交',
      afterSale: '无',
      createdAt: new Date().toISOString().slice(0, 10)
    };
    const nextOrders = [nextOrder, ...orders];
    await writeOrders(nextOrders);
    res.status(201).json(nextOrder);
  } catch (error) {
    next(error);
  }
});

app.post('/api/diagnose', async (req, res, next) => {
  try {
    const payload = req.body || {};
    if (!payload.description && !payload.title) {
      res.status(400).json({ message: '请至少填写标题或故障描述。' });
      return;
    }
    const diagnosis = await diagnoseRepairNeed(payload);
    res.json(diagnosis);
  } catch (error) {
    next(error);
  }
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({
    message: '服务器处理失败',
    detail: process.env.NODE_ENV === 'production' ? undefined : error.message
  });
});

app.listen(port, () => {
  console.log(`Wanquxiu API running at http://localhost:${port}`);
});
