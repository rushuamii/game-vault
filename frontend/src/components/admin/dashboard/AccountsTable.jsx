import { Edit, Trash2 } from "lucide-react";
import { useState } from "react";
import api from "../../../services/api";

const AccountsTable = ({ accounts, getStatusColor, onAdd }) => {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: "",
    rank: "",
    region: "",
    price: "",
    status: "active",
  });
  const [thumbnail, setThumbnail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleFile = (e) => {
    setThumbnail(e.target.files?.[0] || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("rank", form.rank);
      formData.append("status", form.status);
      formData.append("title", form.title);
      formData.append("region", form.region);
      formData.append("price", form.price);
      if (thumbnail) formData.append("thumbnail", thumbnail);

      const res = await api.post("/items/add", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // Response interceptor in api returns response.data, so res should be created item
      const created = res?.item || res;
      if (onAdd) onAdd(created);
      // reset form
      setForm({ title: "", rank: "", region: "", price: "", status: "active" });
      setThumbnail(null);
      setShowForm(false);
    } catch (err) {
      setError(err.message || "Failed to add account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Gaming Accounts</h2>
        <button
          onClick={() => setShowForm((s) => !s)}
          className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all"
        >
          <span className="sr-only">Add</span>
          <span>{showForm ? "Cancel" : "Add Account"}</span>
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-slate-800/60 p-4 rounded-lg border border-slate-700 space-y-4"
        >
          {error && <div className="text-red-400">{error}</div>}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Title / Game"
              className="p-2 rounded bg-slate-900 text-white"
              required
            />
            <input
              name="rank"
              value={form.rank}
              onChange={handleChange}
              placeholder="Rank"
              className="p-2 rounded bg-slate-900 text-white"
              required
            />
            <input
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="Price"
              type="number"
              step="0.01"
              className="p-2 rounded bg-slate-900 text-white"
              required
            />
          </div>

          <div className="flex items-center space-x-3">
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="p-2 rounded bg-slate-900 text-white"
            >
              <option value="active">Active</option>
              <option value="sold">Sold</option>
            </select>
            <input
              name="region"
              value={form.region}
              onChange={handleChange}
              placeholder="Region"
              className="p-2 rounded bg-slate-900 text-white"
            />
            <input type="file" accept="image/*" onChange={handleFile} />
            <button
              disabled={loading}
              type="submit"
              className="ml-auto bg-green-600 px-4 py-2 rounded text-white"
            >
              {loading ? "Adding..." : "Create"}
            </button>
          </div>
        </form>
      )}

      <div className="bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-900/50 border-b border-slate-700">
            <tr>
              <th className="text-left py-4 px-4 text-slate-400 font-semibold">
                ID
              </th>
              <th className="text-left py-4 px-4 text-slate-400 font-semibold">
                Name
              </th>
              <th className="text-left py-4 px-4 text-slate-400 font-semibold">
                Rank
              </th>
              <th className="text-left py-4 px-4 text-slate-400 font-semibold">
                Price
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
            {accounts.map((account) => (
              <tr
                key={account._id || account.id}
                className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors"
              >
                <td className="py-4 px-4 text-slate-300">
                  #{account._id || account.id}
                </td>
                <td className="py-4 px-4 text-white font-semibold">
                  {account.title || account.game}
                </td>
                <td className="py-4 px-4 text-slate-300">{account.rank}</td>
                <td className="py-4 px-4 text-white font-semibold">
                  ${account.price}
                </td>
                <td className="py-4 px-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                      account.status
                    )}`}
                  >
                    {account.status}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-2">
                    <button className="text-blue-400 hover:text-blue-300">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="text-red-400 hover:text-red-300">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AccountsTable;
