import { statusSteps } from '../data/mockData.js';

export default function Workflow() {
  return (
    <section className="section" id="workflow">
      <div className="sectionHeading compact">
        <p className="eyebrow">Workflow</p>
        <h2>平台核心业务流程</h2>
        <p>前期不追求功能复杂，先把需求发布、AI 初筛、报价沟通、订单留痕和评价反馈跑通。</p>
      </div>
      <div className="timeline">
        {statusSteps.map((step, index) => (
          <article className="timelineItem" key={step.title}>
            <div className="timelineIndex">{String(index + 1).padStart(2, '0')}</div>
            <div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
