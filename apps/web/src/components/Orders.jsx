export default function Orders({ orders }) {
  return (
    <section className="section" id="orders">
      <div className="sectionHeading compact">
        <p className="eyebrow">Orders</p>
        <h2>订单留痕看板</h2>
        <p>把私聊沟通转化为平台记录，便于报价确认、售后追踪和纠纷协助。</p>
      </div>
      <div className="tableWrap">
        <table>
          <thead>
            <tr>
              <th>订单号</th>
              <th>需求</th>
              <th>维修师</th>
              <th>金额</th>
              <th>状态</th>
              <th>售后</th>
              <th>日期</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.title}</td>
                <td>{order.repairer}</td>
                <td>¥{order.amount}</td>
                <td><span className="statusPill">{order.status}</span></td>
                <td>{order.afterSale}</td>
                <td>{order.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
