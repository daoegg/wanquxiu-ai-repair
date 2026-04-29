export default function Cases({ cases }) {
  return (
    <section className="section" id="cases">
      <div className="sectionHeading compact">
        <p className="eyebrow">Cases</p>
        <h2>维修案例库</h2>
        <p>用真实案例建立用户信任，也帮助 AI 后续形成维修知识库。</p>
      </div>
      <div className="caseGrid">
        {cases.map((item) => (
          <article className="caseCard" key={item.id}>
            <div className="caseImageMock">
              <span>Before</span>
              <span>After</span>
            </div>
            <div className="caseBody">
              <small>{item.category}</small>
              <h3>{item.title}</h3>
              <p><b>问题：</b>{item.problem}</p>
              <p><b>方案：</b>{item.solution}</p>
              <div className="metricRow">
                <span>{item.priceRange}</span>
                <span>{item.duration}</span>
              </div>
              <div className="tagList">
                {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
