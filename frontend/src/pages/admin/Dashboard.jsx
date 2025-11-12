import { useState, useContext, useEffect } from "react";
import api from "../../services/api";
import { Link, useNavigate } from "react-router-dom";
import { Menu, DollarSign, ShoppingBag, Users, Gamepad2 } from "lucide-react";
import Sidebar from "../../components/admin/Sidebar";
import StatsGrid from "../../components/admin/dashboard/StatsGrid";
import RevenueChart from "../../components/admin/dashboard/RevenueChart";
import GameDistribution from "../../components/admin/dashboard/GameDistribution";
import OrdersBarChart from "../../components/admin/dashboard/OrdersBarChart";
import OrdersTable from "../../components/admin/dashboard/OrdersTable";
import AccountsTable from "../../components/admin/dashboard/AccountsTable";
import UsersList from "../../components/admin/dashboard/UsersList";
import QuotationsTable from "../../components/admin/dashboard/QuotationsTable";
import { shopContext } from "../../context/AuthContext";

const Dashboard = () => {
  const { adminLogin, setadminLogin } = useContext(shopContext);
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState("dashboard");

  const handleLogout = () => {
    setadminLogin(false);
    localStorage.removeItem("adminToken");
    navigate("/login");
  };

  // Dashboard Data
  const revenueData = [
    { month: "Jan", revenue: 4500, orders: 45 },
    { month: "Feb", revenue: 5200, orders: 52 },
    { month: "Mar", revenue: 4800, orders: 48 },
    { month: "Apr", revenue: 6100, orders: 61 },
    { month: "May", revenue: 7200, orders: 72 },
    { month: "Jun", revenue: 8500, orders: 85 },
  ];

  const gameDistribution = [
    { name: "Valorant", value: 35, color: "#8B5CF6" },
    { name: "League of Legends", value: 28, color: "#06B6D4" },
    { name: "CS:GO", value: 20, color: "#10B981" },
    { name: "Fortnite", value: 17, color: "#F59E0B" },
  ];

  const stats = [
    {
      label: "Total Revenue",
      value: "$36,300",
      change: "+12.5%",
      icon: DollarSign,
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-500/20 to-purple-600/20",
    },
    {
      label: "Total Orders",
      value: "363",
      change: "+8.2%",
      icon: ShoppingBag,
      color: "from-cyan-500 to-cyan-600",
      bgColor: "from-cyan-500/20 to-cyan-600/20",
    },
    {
      label: "Active Users",
      value: "1,245",
      change: "+15.3%",
      icon: Users,
      color: "from-green-500 to-green-600",
      bgColor: "from-green-500/20 to-green-600/20",
    },
    {
      label: "Gaming Accounts",
      value: "856",
      change: "+4.7%",
      icon: Gamepad2,
      color: "from-amber-500 to-amber-600",
      bgColor: "from-amber-500/20 to-amber-600/20",
    },
  ];

  // Accounts state will be set from MongoDB only
  const [accounts, setAccounts] = useState([]);

  // Fetch accounts from backend on mount
  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const res = await api.get("/items");
        // API returns { success, items }
        setAccounts(res.items || []);
      } catch (err) {
        // Optionally handle error (e.g., toast)
        setAccounts([]);
      }
    };
    fetchAccounts();
  }, []);

  // Users state will be set from MongoDB only
  const [users, setUsers] = useState([]);

  // Fetch users from backend on mount
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/users");
        // API returns { success, users }
        setUsers(res.users || []);
      } catch (err) {
        setUsers([]);
      }
    };
    fetchUsers();
  }, []);

  const [orders] = useState([
    {
      id: "#ORD-001",
      customer: "John Doe",
      game: "Valorant Diamond",
      amount: 89.99,
      status: "completed",
    },
    {
      id: "#ORD-002",
      customer: "Jane Smith",
      game: "LOL Platinum",
      amount: 120.0,
      status: "pending",
    },
    {
      id: "#ORD-003",
      customer: "Mike Johnson",
      game: "CS:GO Global",
      amount: 199.99,
      status: "processing",
    },
  ]);

  const [quotations] = useState([
    {
      id: "QUO-001",
      customer: "John Doe",
      account: "Valorant Diamond 2",
      requestedPrice: 89.99,
      status: "pending",
    },
    {
      id: "QUO-002",
      customer: "Jane Smith",
      account: "League of Legends Platinum",
      requestedPrice: 120.0,
      status: "approved",
    },
    {
      id: "QUO-003",
      customer: "Mike Johnson",
      account: "CS:GO Global Elite",
      requestedPrice: 199.99,
      status: "rejected",
    },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
      case "active":
      case "approved":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "processing":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "rejected":
      case "sold":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      default:
        return "bg-slate-500/20 text-slate-400 border-slate-500/30";
    }
  };

  // Render Dashboard View
  const renderDashboard = () => (
    <div className="space-y-6">
      <StatsGrid stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart revenueData={revenueData} />
        <GameDistribution gameDistribution={gameDistribution} />
      </div>

      <OrdersBarChart revenueData={revenueData} />

      <OrdersTable orders={orders} getStatusColor={getStatusColor} />
    </div>
  );

  // Render Accounts View
  const handleAddAccount = (newAccount) => {
    // If backend returns created object, append it to local state
    setAccounts((prev) => [newAccount, ...prev]);
  };

  const renderAccounts = () => (
    <AccountsTable
      accounts={accounts}
      getStatusColor={getStatusColor}
      onAdd={handleAddAccount}
    />
  );

  // Render Users View
  const renderUsers = () => (
    <UsersList users={users} getStatusColor={getStatusColor} />
  );

  // Render Orders View
  const renderOrders = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Order Management</h2>
      <div>
        <OrdersTable orders={orders} getStatusColor={getStatusColor} />
      </div>
    </div>
  );

  // Render Quotations View
  const renderQuotations = () => (
    <QuotationsTable quotations={quotations} getStatusColor={getStatusColor} />
  );

  // Render current view
  const renderContent = () => {
    switch (currentView) {
      case "dashboard":
        return renderDashboard();
      case "accounts":
        return renderAccounts();
      case "users":
        return renderUsers();
      case "orders":
        return renderOrders();
      case "quotations":
        return renderQuotations();
      default:
        return renderDashboard();
    }
  };

  return adminLogin ? (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Sidebar */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        currentView={currentView}
        setCurrentView={setCurrentView}
        handleLogout={handleLogout}
      />

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="md:ml-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 bg-slate-900/50 backdrop-blur-lg border-b border-purple-500/20">
          <div className="flex items-center justify-between p-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden text-slate-400 hover:text-white"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex-1 md:flex-none">
              <h1 className="text-xl font-bold text-white">
                {currentView.charAt(0).toUpperCase() + currentView.slice(1)}
              </h1>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 md:p-8">{renderContent()}</main>
      </div>
    </div>
  ) : (
    <></>
  );
};

export default Dashboard;
