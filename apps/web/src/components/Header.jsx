export default function Header() {
  return (
    <header className="hero">
      <nav className="nav">
        <div className="brand">
          <div className="brandMark">玩</div>
          <div>
            <strong>玩趣修</strong>
            <span>Wanquxiu AI Repair</span>
          </div>
        </div>
        <div className="navLinks">
          <a href="#publish">发布需求</a>
          <a href="#repairers">维修师</a>
          <a href="#orders">订单</a>
          <a href="#cases">案例</a>
        </div>
      </nav>

      <section className="heroContent">
        <div className="heroText">
          <p className="eyebrow">AI 驱动的玩具维修线上撮合小程序原型</p>
          <h1>把零散维修需求，整理成清晰可报价的订单流程</h1>
          <p className="heroDesc">
            用户上传故障描述后，AI 先完成故障初筛、追问清单、报价话术和风险提示，维修师再基于结构化信息快速沟通。
          </p>
          <div className="heroActions">
            <a className="primaryBtn" href="#publish">体验 AI 初筛</a>
            <a className="secondaryBtn" href="#workflow">查看业务流程</a>
          </div>
        </div>
        <div className="phoneMock">
          <div className="phoneTop" />
          <div className="miniCard active">
            <span>故障类型</span>
            <strong>发声模块 / 灯光模块 / 线路接触</strong>
          </div>
          <div className="miniCard">
            <span>AI 追问</span>
            <strong>是否进水、摔落、自行拆修？</strong>
          </div>
          <div className="miniCard">
            <span>报价建议</span>
            <strong>60-180 元，拆检后确认</strong>
          </div>
        </div>
      </section>
    </header>
  );
}
