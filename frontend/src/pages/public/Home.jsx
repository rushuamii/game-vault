import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap, TrendingUp, Star } from 'lucide-react';
import { ShoppingCart } from 'lucide-react';
import useCartStore from '../../store/cartStore';
import { toast } from 'react-hot-toast';

const Home = () => {
  const featuredGames = [
    {
      id: 1,
      name: 'Valorant',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500',
      accounts: 245,
      avgPrice: '$89'
    },
    {
      id: 2,
      name: 'League of Legends',
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500',
      accounts: 189,
      avgPrice: '$120'
    },
    {
      id: 3,
      name: 'CS:GO',
      image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=500',
      accounts: 312,
      avgPrice: '$75'
    },
    {
      id: 4,
      name: 'Fortnite',
      image: 'https://images.unsplash.com/photo-1589241062272-c0a000072dfa?w=500',
      accounts: 156,
      avgPrice: '$65'
    },
  ];

  // Inside Home component, add:
const addToCart = useCartStore((state) => state.addToCart);

  const stats = [
    { label: 'Active Users', value: '50+', icon: TrendingUp },
    { label: 'Accounts Sold', value: '10+', icon: Star },
    { label: 'Avg Rating', value: '4.9/5', icon: Star },
    { label: 'Success Rate', value: '99%', icon: Shield },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Image - LIGHT PURPLE OVERLAY */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-3.jpg"
            alt="Gaming"
            className="w-full h-full object-cover"
          />
          {/* Light Purple Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-purple-800/30 to-purple-900/40" />
          {/* Additional Subtle Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-700/20 to-slate-950/60" />
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-purple-500/30 backdrop-blur-md border border-purple-400/40 rounded-full px-4 py-2 shadow-xl">
              <Shield className="w-4 h-4 text-purple-200" />
              <span className="text-purple-100 text-sm font-medium">
                100% Secure Marketplace
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight drop-shadow-xl">
              Trade Gaming Accounts
              <span className="block bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent mt-2">
                Safely & Instantly
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-xl text-white/95 max-w-2xl mx-auto drop-shadow-lg">
              Buy and sell premium gaming accounts from top titles. Verified sellers, 
              instant delivery, and 24/7 support.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                to="/browse"
                className="group bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all flex items-center space-x-2"
              >
                <span>Browse Accounts</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/register"
                className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/30 hover:border-white/50 transition-all"
              >
                Start Selling
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-8 pt-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center bg-white/10 backdrop-blur-md px-6 py-3 rounded-lg border border-white/20 shadow-xl">
                  <div className="text-3xl font-bold text-white drop-shadow-lg">{stat.value}</div>
                  <div className="text-sm text-purple-100">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" />
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-slate-900/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why Choose GameVault?
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We provide the safest and most efficient platform for trading gaming accounts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-xl p-8 hover:border-purple-500/50 transition-all group">
              <div className="bg-purple-500/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">100% Secure</h3>
              <p className="text-slate-400">
                Every transaction is protected with escrow service. Your money is safe until you receive your account.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-xl p-8 hover:border-cyan-500/50 transition-all group">
              <div className="bg-cyan-500/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Instant Delivery</h3>
              <p className="text-slate-400">
                Get your account credentials immediately after payment. No waiting, no hassle.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-xl p-8 hover:border-purple-500/50 transition-all group">
              <div className="bg-purple-500/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Star className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Verified Sellers</h3>
              <p className="text-slate-400">
                All sellers are verified and rated. Buy with confidence from trusted sellers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Games Section */}
   {/* Featured Games Section */}
<section className="py-20 px-4">
  <div className="container mx-auto">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
        Popular Games
      </h2>
      <p className="text-slate-400 max-w-2xl mx-auto">
        Browse accounts from the most popular gaming titles
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {featuredGames.map((game) => (
        <div
          key={game.id}
          className="group relative overflow-hidden rounded-xl bg-slate-800/50 border border-slate-700 hover:border-purple-500/50 transition-all"
        >
          <Link to="/browse" className="block">
            <div className="aspect-square overflow-hidden">
              <img
                src={game.image}
                alt={game.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>
          </Link>
          <div className="p-4">
            <h3 className="text-lg font-bold text-white mb-2">{game.name}</h3>
            <div className="flex items-center justify-between text-sm mb-3">
              <span className="text-slate-400">{game.accounts} accounts</span>
              <span className="text-purple-400 font-semibold">{game.avgPrice}</span>
            </div>
            {/* Add to Cart Button */}
            <button
              onClick={() => {
                const success = addToCart({
                  id: game.id,
                  name: game.name,
                  price: parseFloat(game.avgPrice.replace('$', '')),
                  image: game.image
                });
                if (success) {
                  toast.success(`${game.name} added to cart!`);
                } else {
                  toast.error('Already in cart!');
                }
              }}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-4 py-2 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="bg-gradient-to-r from-purple-900/30 to-cyan-900/30 border border-purple-500/20 rounded-2xl p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
              Join thousands of gamers buying and selling accounts on the most trusted marketplace
            </p>
            <Link
              to="/register"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all"
            >
              <span>Create Free Account</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
