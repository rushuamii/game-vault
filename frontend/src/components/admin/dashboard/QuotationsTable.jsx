const QuotationsTable = ({ quotations, getStatusColor }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Quotation Management</h2>

      <div className="bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-900/50 border-b border-slate-700">
            <tr>
              <th className="text-left py-4 px-4 text-slate-400 font-semibold">
                Quote ID
              </th>
              <th className="text-left py-4 px-4 text-slate-400 font-semibold">
                Customer
              </th>
              <th className="text-left py-4 px-4 text-slate-400 font-semibold">
                Account
              </th>
              <th className="text-left py-4 px-4 text-slate-400 font-semibold">
                Requested Price
              </th>
              <th className="text-left py-4 px-4 text-slate-400 font-semibold">
                Status
              </th>
              <th className="text-left py-4 px-4 text-slate-400 font-semibold">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {quotations.map((quotation) => (
              <tr
                key={quotation.id}
                className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors"
              >
                <td className="py-4 px-4 text-white font-semibold">
                  {quotation.id}
                </td>
                <td className="py-4 px-4 text-slate-300">
                  {quotation.customer}
                </td>
                <td className="py-4 px-4 text-slate-300">
                  {quotation.account}
                </td>
                <td className="py-4 px-4 text-white font-semibold">
                  ${quotation.requestedPrice}
                </td>
                <td className="py-4 px-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                      quotation.status
                    )}`}
                  >
                    {quotation.status}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <button className="text-purple-400 hover:text-purple-300">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default QuotationsTable;
