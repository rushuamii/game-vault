import { useState } from 'react';
import { FileText, DollarSign, MessageSquare } from 'lucide-react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Input from '../common/Input';
import { toast } from 'react-hot-toast';

const QuotationForm = ({ isOpen, onClose, account }) => {
  const [formData, setFormData] = useState({
    requestedPrice: account?.price || '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock quotation submission
    console.log('Quotation submitted:', {
      account: account?.game,
      ...formData
    });
    
    toast.success('Quotation request submitted! Admin will review soon.');
    onClose();
    
    // Reset form
    setFormData({
      requestedPrice: '',
      message: '',
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Request Quotation" size="md">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Account Info */}
        <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4">
          <h3 className="text-white font-semibold mb-2">Selected Account</h3>
          <p className="text-slate-300">{account?.game} - {account?.rank}</p>
          <p className="text-purple-400 font-semibold text-lg mt-1">
            Listed Price: ${account?.price}
          </p>
        </div>

        {/* Requested Price */}
        <Input
          label="Your Offer Price ($)"
          icon={DollarSign}
          type="number"
          step="0.01"
          value={formData.requestedPrice}
          onChange={(e) => setFormData({ ...formData, requestedPrice: e.target.value })}
          placeholder="Enter your price offer"
          required
        />

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Message to Seller
            <span className="text-red-400 ml-1">*</span>
          </label>
          <div className="relative">
            <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 min-h-[120px]"
              placeholder="Tell us what you're looking for in this account..."
              required
            />
          </div>
          <p className="text-slate-400 text-xs mt-1">
            Include any specific requirements or questions
          </p>
        </div>

        {/* Info Note */}
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
          <p className="text-blue-400 text-sm">
            💡 The admin will review your quotation request and respond within 24 hours. 
            You can track the status in your profile.
          </p>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" icon={FileText}>
            Submit Request
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default QuotationForm;
