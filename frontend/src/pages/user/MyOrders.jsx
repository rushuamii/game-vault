import { Package, Eye, Download } from 'lucide-react';
import { useState } from 'react';
import Modal from '../../components/common/Modal';

const MyOrders = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Mock data - would come from API
  const orders = [
    {
      id: 'ORD-001',
      account: 'Valorant Diamond 2',
      price: 89.99,
      status: 'completed',
      orderDate: '2025-10-10',
      accountCredentials: 'username@email.com / password123',
    },
    {
      id: 'ORD-002',
      account: 'League of Legends Platinum',
      price: 120.00,
      status: 'processing',
      orderDate: '2025-10-12',
      accountCredentials: null,
    },
  ];

  const openDetail = (order) => {
    setSelectedOrder(order);
    setIsDetailModalOpen(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'processing':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default:
        return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 py-8 px-4">
      <div className="container mx-auto max-w-6xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white">My Orders</h1>
          <p className="text-slate-400 mt-1">Track your gaming account purchases</p>
        </div>

        {/* Orders Grid */}
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-purple-500/50 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <Package className="w-5 h-5 text-purple-400" />
                    <h3 className="text-lg font-bold text-white">{order.account}</h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                    <span>Order ID: {order.id}</span>
                    <span>•</span>
                    <span>{new Date(order.orderDate).toLocaleDateString()}</span>
                    <span>•</span>
                    <span className="text-white font-semibold">${order.price}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                  <button
                    onClick={() => openDetail(order)}
                    className="text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detail Modal */}
        <Modal
          isOpen={isDetailModalOpen}
          onClose={() => setIsDetailModalOpen(false)}
          title="Order Details"
          size="lg"
        >
          {selectedOrder && (
            <div className="space-y-6">
              <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4">
                <h3 className="text-white font-semibold mb-3">Order Information</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Order ID:</span>
                    <span className="text-white font-semibold">{selectedOrder.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Account:</span>
                    <span className="text-white">{selectedOrder.account}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Price:</span>
                    <span className="text-white font-semibold">${selectedOrder.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Status:</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(selectedOrder.status)}`}>
                      {selectedOrder.status}
                    </span>
                  </div>
                </div>
              </div>

              {selectedOrder.accountCredentials && (
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <h3 className="text-green-400 font-semibold mb-2">🎉 Account Credentials</h3>
                  <p className="text-white font-mono bg-slate-900 p-3 rounded">
                    {selectedOrder.accountCredentials}
                  </p>
                  <p className="text-slate-400 text-sm mt-2">
                    ⚠️ Keep these credentials safe and change the password immediately
                  </p>
                </div>
              )}
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
};

export default MyOrders;
