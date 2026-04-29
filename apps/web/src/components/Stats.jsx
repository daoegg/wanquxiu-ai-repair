function StatCard({ label, value, hint }) {
  return (
    <article className="statCard">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{hint}</small>
    </article>
  );
}

export default function Stats({ stats }) {
  if (!stats) return null;

  return (
    <section className="section gridSection">
      <div className="sectionHeading">
        <p className="eyebrow">Demand Validation</p>
        <h2>前期需求验证数据</h2>
        <p>用于展示项目不是空想，而是有真实咨询、曝光和订单基础。</p>
      </div>
      <div className="statsGrid">
        <StatCard label="近 30 天访问" value={stats.visits30d} hint="店铺访问次数" />
        <StatCard label="近 30 天访客" value={stats.visitors30d} hint="独立访客" />
        <StatCard label="商品曝光" value={stats.exposure30d} hint="搜索和推荐曝光" />
        <StatCard label="商品浏览" value={stats.views30d} hint="详情页浏览" />
        <StatCard label="询单" value={stats.inquiries30d} hint="用户主动咨询" />
        <StatCard label="支付订单" value={stats.paidOrders30d} hint={`询单转化约 ${stats.conversionRate}`} />
      </div>
    </section>
  );
}
