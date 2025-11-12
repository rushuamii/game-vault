const OrdersTable = ({ orders, getStatusColor }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
      <h3 className="text-lg font-bold text-white mb-6">Recent Orders</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left py-3 px-4 text-slate-400 font-semibold">
                Order ID
              </th>
              <th className="text-left py-3 px-4 text-slate-400 font-semibold">
                Customer
              </th>
              <th className="text-left py-3 px-4 text-slate-400 font-semibold">
                Game Account
              </th>
              <th className="text-left py-3 px-4 text-slate-400 font-semibold">
                Amount
              </th>
              <th className="text-left py-3 px-4 text-slate-400 font-semibold">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors"
              >
                <td className="py-4 px-4 text-white font-medium">{order.id}</td>
                <td className="py-4 px-4 text-slate-300">{order.customer}</td>
                <td className="py-4 px-4 text-slate-300">{order.game}</td>
                <td className="py-4 px-4 text-white font-semibold">
                  ${order.amount}
                </td>
                <td className="py-4 px-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersTable;
