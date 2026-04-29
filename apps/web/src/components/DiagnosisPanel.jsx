function TagList({ items }) {
  if (!Array.isArray(items) || items.length === 0) return <p className="muted">暂无</p>;
  return (
    <div className="tagList">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}

function BulletList({ items }) {
  if (!Array.isArray(items) || items.length === 0) return <p className="muted">暂无</p>;
  return (
    <ul className="cleanList">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function DiagnosisPanel({ diagnosis }) {
  return (
    <section className="section diagnosisSection">
      <div className="sectionHeading compact">
        <p className="eyebrow">AI Output</p>
        <h2>AI 初筛结果</h2>
        <p>这里是 MiMo / 本地 Agent 返回的结构化维修沟通结果。</p>
      </div>

      {!diagnosis ? (
        <div className="emptyState">
          <strong>还没有初筛结果</strong>
          <p>请先在上方填写维修需求，然后点击“AI 初筛维修需求”。</p>
        </div>
      ) : (
        <div className="diagnosisGrid">
          <article className="wideCard">
            <div className="cardHeader">
              <span>需求摘要</span>
              <small>{diagnosis.provider}</small>
            </div>
            <p>{diagnosis.summary}</p>
            {diagnosis.warning && <p className="warningText">远程 API 调用失败，已切换本地原型：{diagnosis.warning}</p>}
          </article>

          <article className="infoCard">
            <span>故障类型</span>
            <TagList items={diagnosis.faultTypes} />
          </article>

          <article className="infoCard">
            <span>报价建议</span>
            <strong>{diagnosis.quoteSuggestion}</strong>
          </article>

          <article className="wideCard">
            <span>维修师追问清单</span>
            <BulletList items={diagnosis.repairerQuestions} />
          </article>

          <article className="wideCard">
            <span>报价沟通话术</span>
            <div className="messageBox">{diagnosis.messageTemplate}</div>
          </article>

          <article className="infoCard">
            <span>风险提示</span>
            <BulletList items={diagnosis.riskTips} />
          </article>

          <article className="infoCard">
            <span>寄送注意事项</span>
            <BulletList items={diagnosis.shippingNotes} />
          </article>
        </div>
      )}
    </section>
  );
}
