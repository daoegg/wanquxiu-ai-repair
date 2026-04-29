import { useState } from 'react';
import { apiBaseUrl, defaultForm } from '../data/mockData.js';

export default function RepairNeedForm({ onDiagnosis, onOrderCreated }) {
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function diagnose() {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${apiBaseUrl}/api/diagnose`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (!response.ok) throw new Error('AI 初筛失败，请检查后端服务是否启动。');
      const data = await response.json();
      onDiagnosis(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function createOrder() {
    setCreating(true);
    setError('');
    try {
      const response = await fetch(`${apiBaseUrl}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: form.title,
          user: '演示用户',
          amount: form.budget,
          status: '需求已提交'
        })
      });
      if (!response.ok) throw new Error('创建订单失败。');
      const data = await response.json();
      onOrderCreated(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setCreating(false);
    }
  }

  return (
    <section className="section formLayout" id="publish">
      <div className="sectionHeading stickyHeading">
        <p className="eyebrow">AI Agent Demo</p>
        <h2>发布维修需求</h2>
        <p>输入用户原始描述后，点击“AI 初筛”，系统会生成维修师可直接使用的结构化信息。</p>
        <div className="featureList">
          <span>故障分类</span>
          <span>报价话术</span>
          <span>风险提示</span>
          <span>售后摘要</span>
        </div>
      </div>

      <div className="formCard">
        <label>
          需求标题
          <input value={form.title} onChange={(event) => updateField('title', event.target.value)} />
        </label>
        <div className="twoColumns">
          <label>
            玩具品类
            <select value={form.category} onChange={(event) => updateField('category', event.target.value)}>
              <option>高端电子玩具</option>
              <option>模型手办</option>
              <option>潮玩改造</option>
              <option>儿童电动玩具</option>
              <option>其他</option>
            </select>
          </label>
          <label>
            预算上限 / 元
            <input type="number" value={form.budget} onChange={(event) => updateField('budget', event.target.value)} />
          </label>
        </div>
        <label>
          故障描述
          <textarea rows="7" value={form.description} onChange={(event) => updateField('description', event.target.value)} />
        </label>
        <label>
          联系方式
          <input value={form.contact} onChange={(event) => updateField('contact', event.target.value)} />
        </label>
        <div className="uploadBox">
          <strong>图片上传原型</strong>
          <p>真实上线时接入对象存储；当前用于演示“用户上传损坏图片后由 AI 整理需求”。</p>
        </div>
        {error && <p className="errorText">{error}</p>}
        <div className="formActions">
          <button className="primaryBtn buttonReset" onClick={diagnose} disabled={loading}>
            {loading ? 'AI 正在初筛...' : 'AI 初筛维修需求'}
          </button>
          <button className="secondaryBtn buttonReset" onClick={createOrder} disabled={creating}>
            {creating ? '正在创建...' : '生成演示订单'}
          </button>
        </div>
      </div>
    </section>
  );
}
