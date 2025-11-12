import { useState } from 'react';
import { X, Upload, Send } from 'lucide-react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { toast } from 'react-hot-toast';
import useCartStore from '../../store/cartStore';

const CheckoutModal = ({ isOpen, onClose, total, items }) => {
  const clearCart = useCartStore((state) => state.clearCart);
  const [receipt, setReceipt] = useState(null);
  const [receiptPreview, setReceiptPreview] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const handleReceiptChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setReceipt(file);
      setReceiptPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!receipt) {
      toast.error('Please upload payment receipt!');
      return;
    }

    // Create FormData for email
    const emailData = new FormData();
    emailData.append('receipt', receipt);
    emailData.append('name', formData.name);
    emailData.append('email', formData.email);
    emailData.append('phone', formData.phone);
    emailData.append('total', total.toFixed(2));
    emailData.append('items', JSON.stringify(items));

    // Mock sending email (Replace with actual backend API)
    try {
      // Simulating API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // In production, send to your backend:
      // const response = await fetch('/api/orders/submit', {
      //   method: 'POST',
      //   body: emailData
      // });

      toast.success('Receipt sent successfully! We will contact you soon.');
      clearCart();
      onClose();
      
      // Reset form
      setFormData({ name: '', email: '', phone: '' });
      setReceipt(null);
      setReceiptPreview('');
    } catch (error) {
      toast.error('Failed to send receipt. Please try again.');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Checkout" size="lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Order Summary */}
        <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4">
          <h3 className="text-white font-semibold mb-3">Order Summary</h3>
          <div className="space-y-2 mb-3">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-slate-300">{item.name}</span>
                <span className="text-white font-semibold">${item.price}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-700 pt-2 flex justify-between text-lg font-bold">
            <span className="text-white">Total:</span>
            <span className="text-purple-400">${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Banking Instructions */}
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
          <h3 className="text-blue-400 font-semibold mb-2">Payment Instructions</h3>
          <p className="text-slate-300 text-sm mb-3">
            Please make payment to our bank account and upload the receipt below:
          </p>
          <div className="bg-slate-900/50 rounded p-3 space-y-1 text-sm">
            <p className="text-white"><strong>Bank:</strong> Your Bank Name</p>
            <p className="text-white"><strong>Account Name:</strong> GameVault</p>
            <p className="text-white"><strong>Account Number:</strong> 1234567890</p>
            <p className="text-white"><strong>Amount:</strong> ${total.toFixed(2)}</p>
          </div>
        </div>

        {/* Customer Details */}
        <div className="space-y-4">
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
            placeholder="Your Full Name *"
            required
          />
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
            placeholder="Your Email *"
            required
          />
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
            placeholder="Your Phone Number *"
            required
          />
        </div>

        {/* Receipt Upload */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Upload Payment Receipt *
          </label>
          <div className="relative">
            <input
              type="file"
              accept="image/*"
              onChange={handleReceiptChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              required
            />
            <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center hover:border-purple-500 transition-all">
              <Upload className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <p className="text-slate-300 mb-1">Click to upload receipt</p>
              <p className="text-slate-500 text-sm">PNG, JPG up to 5MB</p>
            </div>
          </div>

          {/* Receipt Preview */}
          {receiptPreview && (
            <div className="mt-4">
              <p className="text-slate-300 text-sm mb-2">Preview:</p>
              <img
                src={receiptPreview}
                alt="Receipt Preview"
                className="max-w-xs rounded-lg border border-slate-700"
              />
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" icon={Send}>
            Send Receipt
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default CheckoutModal;
