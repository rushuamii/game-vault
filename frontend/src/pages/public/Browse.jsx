import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import { shopContext } from "../../context/AuthContext";
import Login from "../auth/Login";
import api from "../../services/api";

const Browse = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGame, setSelectedGame] = useState("all");
  const { userLogin, setuserLogin, userRegister, setUserRegister } =
    useContext(shopContext);
  const [accounts, setAccounts] = useState([]);

  // Load items from backend and show only active items
  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/items"); // returns { success, items }
        const items = res.items || [];
        const active = items.filter((i) => i.status === "active");
        setAccounts(active);
      } catch (err) {
        console.error("Failed to load items", err);
        setAccounts([]);
      }
    };
    load();
  }, []);

  return userLogin || userRegister ? (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Browse Gaming Accounts
          </h1>
          <p className="text-slate-400">
            Find your perfect gaming account from verified sellers
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by game, rank, or region..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
              />
            </div>

            {/* Game Filter */}
            <select
              value={selectedGame}
              onChange={(e) => setSelectedGame(e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
            >
              <option value="all">All Games</option>
              <option value="valorant">Valorant</option>
              <option value="lol">League of Legends</option>
              <option value="csgo">CS:GO</option>
              <option value="fortnite">Fortnite</option>
            </select>

            {/* Filter Button */}
            <button className="flex items-center space-x-2 bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg transition-colors">
              <SlidersHorizontal className="w-5 h-5" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Account Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {accounts.map((account) => (
            <Link
              to={`/account/${account._id}`}
              key={account._id}
              className="bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden hover:border-purple-500/50 transition-all group cursor-pointer"
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden relative">
                <img
                  src={account.thumbnail}
                  alt={account.title || account.game}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 bg-purple-500 text-white text-xs font-bold px-2 py-1 rounded">
                  {account.rank}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-lg font-bold text-white mb-2">
                  {account.title || account.game}
                </h3>
                <div className="flex items-center justify-between text-sm text-slate-400 mb-3">
                  <span>Region: {account.region}</span>
                  <span className="flex items-center">
                    ⭐ {account.rating || "—"}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-slate-700">
                  <span className="text-slate-400 text-sm">
                    by {account.seller || "Seller"}
                  </span>
                  <span className="text-2xl font-bold text-purple-400">
                    ${account.price}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  ) : (
    <Login />
  );
};

export default Browse;
