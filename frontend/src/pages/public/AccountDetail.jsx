import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Shield,
  Star,
  MapPin,
  Calendar,
  Gamepad2,
  ShoppingCart,
  MessageSquare, // 👈 Added for WhatsApp icon
} from "lucide-react";
import Button from "../../components/common/Button";
import api from "../../services/api";
import useCartStore from "../../store/cartStore";

// --- ENVIRONMENT VARIABLE (Accessing using Vite Standard) ---
// Ensure this is set in your .env file as VITE_WHATSAPP_NUMBER=94787571089
const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER; 

const AccountDetail = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const addToCart = useCartStore((state) => state.addToCart);

  // --- HANDLERS ---

  // WhatsApp Handler: Constructs and opens the pre-filled message link
  const handleRequestToBuy = () => {
    // This check handles the "WhatsApp number or account details missing" alert.
    if (!account || !WHATSAPP_NUMBER) {
      alert("Configuration Error: WhatsApp number or account details missing.");
      return;
    }

    const message = `Hello, I'm interested in buying the following gaming account:

Game: ${account.game || 'N/A'}
Title: ${account.title}
Price: $${account.price}
Account ID: ${account._id || account.id}

Please let me know the next steps for purchase.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
  };
  
  const handleAddToCart = () => {
    const item = {
      id: account?._id || account?.id,
      title: account?.title,
      price: account?.price,
      thumbnail: account?.thumbnail,
    };
    const added = addToCart(item);
    if (!added) {
      // simple feedback; project may use a toast system instead
      alert("Item is already in the cart");
    }
  };

  useEffect(() => {
    const loadAccount = async () => {
      try {
        const res = await api.get(`/items/${id}`);
        // Ensure optional fields are present to avoid runtime errors when rendering
        const item = res.item
          ? {
              ...res.item,
              stats: res.item.stats || { wins: 0, kd: 0, hoursPlayed: 0 },
              features: res.item.features || [],
              seller: res.item.seller || null,
              images: res.item.images || [],
            }
          : null;
        setAccount(item);
      } catch (err) {
        setError(err.message || "Failed to load account details");
      } finally {
        setLoading(false);
      }
    };
    loadAccount();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (error || !account) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-400">{error || "Account not found"}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Back Button */}
        <Link
          to="/browse"
          className="inline-flex items-center space-x-2 text-slate-400 hover:text-white mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Browse</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Images */}
          <div className="space-y-4">
            {/* Image */}
            <div className="aspect-square rounded-lg overflow-hidden bg-slate-800">
              <img
                src={account.thumbnail || account.image}
                alt={account.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Additional Images */}
            {account.images && account.images.length > 0 && (
              <div className="grid grid-cols-4 gap-4">
                {account.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-lg overflow-hidden bg-slate-800
                      ${
                        selectedImage === index ? "ring-2 ring-purple-500" : ""
                      }`}
                  >
                    <img
                      src={image}
                      alt={`${account.title} thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column - Details */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center space-x-2 text-purple-400 mb-2">
                <Gamepad2 className="w-10 h-auto" />
                <span className="text-sm font-semibold">{account.game}</span>
              </div>
              <h1 className="text-4xl font-bold text-white mb-2 flex flex-row gap-4">
              <p className="text-amber-200">Acount Name: </p>  {account.title}
              </h1>
              <div className="flex items-center space-x-4 text-lg text-slate-400 ">
               <div className="flex flex-row gap-4 text-white text-xl">  <p className="text-amber-200">Acount Rank: </p> {account.rank}</div>
                {account.level && (
                  <>
                    <span>•</span>
                    <span>Level {account.level}</span>
                  </>
                )}
              </div>
            </div>

            {/* Price Box */}
            <div className="bg-gradient-to-br from-purple-900/30 to-cyan-900/30 border border-purple-500/30 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-slate-400 text-sm mb-1">Current Price</p>
                  <p className="text-4xl font-bold text-white">
                    ${account.price}
                  </p>
                </div>
                <Shield className="w-12 h-12 text-purple-400" />
              </div>

              <div className="space-y-3">
                {/* MODIFIED BUTTON: "Request to Buy" now calls the WhatsApp handler */}
                <Button 
                    variant="primary" 
                    fullWidth 
                    size="lg"
                    onClick={handleRequestToBuy} // 👈 Calls WhatsApp function
                    className="bg-green-500 hover:bg-green-600 text-white flex items-center justify-center" // 👈 Added green styling and flex
                >
                    <MessageSquare className="w-5 h-5 mr-2" /> Request to Buy
                </Button>
                
                {/* Original Add to Cart Button */}
                <Button variant="primary" fullWidth onClick={handleAddToCart}>
                  <ShoppingCart className="w-5 h-5 mr-2" /> Add to Cart
                </Button>
              </div>

              <div className="mt-4 p-3 bg-slate-800/50 rounded-lg">
                <div className="flex items-center space-x-2 text-green-400 text-sm">
                  <Shield className="w-4 h-4" />
                  <span>Protected by Escrow Service</span>
                </div>
              </div>
            </div>

            {/* Seller Info */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-4">
                Seller Information
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Seller</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-white font-semibold">
                      {account.seller?.name ?? "CodeBuilder Company"}
                    </span>
                    {account.seller?.verified && (
                      <Shield className="w-4 h-4 text-green-400" />
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Phone Number</span>
                  <div className="flex items-center space-x-1">
                    
                    <span className="text-white font-semibold">
                      078- 7571089
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">E- mail</span>
                  <span className="text-white font-semibold">
                    kavindiarunika@gmail.com
                  </span>
                </div>
                
                
              </div>
            </div>
          </div>
        </div>

        {/* Removed Description, What's Included and Account Statistics as requested */}
      </div>
    </div>
  );
};

export default AccountDetail;