import { Mail, Phone, MapPin, Send, Shield, Gamepad2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'react-hot-toast';

const defaultContact = {
  name: '',
  email: '',
  message: '',
};

const Contact = () => {
  const [form, setForm] = useState(defaultContact);
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Message sent! Our support team will reply soon.');
      setForm(defaultContact);
    }, 1000);
  };

  return (
    <div className="min-h-screen py-12 px-4 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      <div className="container mx-auto max-w-4xl space-y-12">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Gamepad2 className="w-8 h-8 text-cyan-400" />
            <Shield className="w-8 h-8 text-purple-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Contact <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">GameVault</span>
          </h1>
          <p className="text-slate-400 text-lg">
            Questions? Suggestions? Need account help? We’re one message away!
          </p>
        </div>

        {/* Contact Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="flex flex-col items-center text-center bg-slate-900/80 border border-slate-700 rounded-xl p-6">
            <Mail className="w-7 h-7 text-purple-400 mb-1" />
            <p className="text-slate-400 text-xs mb-1">Email</p>
            <a href="mailto:support@gamevault.com" className="text-white font-medium hover:text-purple-300 transition">
              support@gamevault.com
            </a>
          </div>
          <div className="flex flex-col items-center text-center bg-slate-900/80 border border-slate-700 rounded-xl p-6">
            <Phone className="w-7 h-7 text-cyan-400 mb-1" />
            <p className="text-slate-400 text-xs mb-1">Call</p>
            <a href="tel:+94123456789" className="text-white font-medium hover:text-cyan-300 transition">
              +94 123 456 789
            </a>
          </div>
          <div className="flex flex-col items-center text-center bg-slate-900/80 border border-slate-700 rounded-xl p-6">
            <MapPin className="w-7 h-7 text-amber-400 mb-1" />
            <p className="text-slate-400 text-xs mb-1">Office (Sri Lanka)</p>
            <span className="text-white font-medium">Colombo Digital Street 12, Sri Lanka</span>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-slate-900/70 border border-slate-700 rounded-2xl p-8 shadow-lg w-full max-w-2xl mx-auto space-y-6 backdrop-blur"
        >
          <h2 className="text-2xl font-bold text-white mb-4 text-center">
            Send us a message
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              type="text"
              placeholder="Full Name"
              className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
            />
            <input
              required
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email Address"
              className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
            />
          </div>
          <div>
            <textarea
              required
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={10}
              minLength={10}
              placeholder="Your Message (minimum 10 characters)"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 resize-y min-h-[180px] sm:min-h-[200px] lg:min-h-[250px]"
              style={{
                fontSize: '1rem',
                lineHeight: '1.75',
                maxHeight: '400px',
              }}
            />
          </div>
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-bold px-8 py-3 rounded-lg flex items-center gap-2 disabled:opacity-60"
            >
              <Send className="w-5 h-5" />
              {loading ? "Sending..." : "Send Message"}
            </button>
          </div>
          <p className="text-xs text-slate-500 text-center mt-2">
            We usually reply within 24 hours.<br />
            For urgent account/billing help, use our hotline or email!
          </p>
        </form>
      </div>
    </div>
  );
};

export default Contact;
