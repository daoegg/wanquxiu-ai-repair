export default function Repairers({ repairers }) {
  return (
    <section className="section" id="repairers">
      <div className="sectionHeading compact">
        <p className="eyebrow">Repairers</p>
        <h2>维修师展示</h2>
        <p>维修师端沉淀能力标签、历史案例、响应速度和用户评分。</p>
      </div>
      <div className="cardGrid">
        {repairers.map((repairer) => (
          <article className="repairerCard" key={repairer.id}>
            <div className="repairerTop">
              <div className="avatar">{repairer.avatar}</div>
              <div>
                <h3>{repairer.name}</h3>
                <p>{repairer.city} · 平均 {repairer.responseMinutes} 分钟响应</p>
              </div>
            </div>
            <p>{repairer.intro}</p>
            <div className="metricRow">
              <span>⭐ {repairer.rating}</span>
              <span>完成 {repairer.finishedOrders} 单</span>
            </div>
            <div className="tagList">
              {repairer.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
