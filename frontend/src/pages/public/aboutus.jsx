// src/pages/public/About.jsx

import { Gamepad2, Shield, Zap, Star, Users } from 'lucide-react';

const team = [
  {
    name: 'Kavindika Arunika',
    title: 'Founder & Lead Engineer',
    avatar: '/images/default-avatar.png',
    bio: "Gaming marketplace builder, passionate full-stack developer & startup enthusiast."
  },
  {
    name: 'Thilina Perera',
    title: 'Backend Developer',
    avatar: '/images/default-avatar.png',
    bio: "API magician and security specialist, ensures safe game trades worldwide."
  },
  {
    name: 'Nethmi Silva',
    title: 'UI/UX Designer',
    avatar: '/images/default-avatar.png',
    bio: "Pixel-perfect designer blending gaming vibes with stunning usability."
  }
];

const About = () => (
  <div className="min-h-screen py-12 px-4 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
    <div className="container mx-auto max-w-4xl space-y-10">
      {/* Hero/About Intro */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Shield className="w-8 h-8 text-purple-400" />
          <Gamepad2 className="w-8 h-8 text-cyan-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          About <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">GameVault</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          The safest and fastest way for gamers to buy and sell premium gaming accounts with verified sellers, instant delivery, and world-class customer support.
        </p>
      </div>

      {/* Mission Section */}
      <section className="bg-slate-800/80 border border-slate-700 rounded-2xl p-8 shadow-lg mb-8 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-3">Our Mission</h2>
        <p className="text-slate-300 text-base">
          We empower gamers across the globe by creating a trusted, secure marketplace for digital accounts. Our mission is to build a gaming community where trading is safe, transparent, rewarding, and truly instant. We believe every gamer no matter their level should be able to level up, cash out, or start fresh with confidence.
        </p>
      </section>

      {/* Trust/Why Choose Us */}
      <section>
        <h2 className="text-xl font-bold text-white mb-6 text-center">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          <div className="flex flex-col items-center bg-slate-900/80 border border-slate-700 rounded-xl p-5">
            <Shield className="w-7 h-7 text-purple-400 mb-2"/>
            <h3 className="text-white font-semibold mb-1">100% Secure</h3>
            <p className="text-slate-400 text-xs text-center">Escrow-protected payments & verified sellers your trust is our code.</p>
          </div>
          <div className="flex flex-col items-center bg-slate-900/80 border border-slate-700 rounded-xl p-5">
            <Zap className="w-7 h-7 text-cyan-400 mb-2"/>
            <h3 className="text-white font-semibold mb-1">Instant Delivery</h3>
            <p className="text-slate-400 text-xs text-center">Accounts are delivered instantly after payment no waiting, no drama.</p>
          </div>
          <div className="flex flex-col items-center bg-slate-900/80 border border-slate-700 rounded-xl p-5">
            <Star className="w-7 h-7 text-amber-400 mb-2"/>
            <h3 className="text-white font-semibold mb-1">Rated & Verified</h3>
            <p className="text-slate-400 text-xs text-center">Top-rated, strictly-vetted sellers shop with confidence every time.</p>
          </div>
          <div className="flex flex-col items-center bg-slate-900/80 border border-slate-700 rounded-xl p-5">
            <Users className="w-7 h-7 text-green-400 mb-2"/>
            <h3 className="text-white font-semibold mb-1">24/7 Support</h3>
            <p className="text-slate-400 text-xs text-center">Real humans, not bots, always ready for your questionsany hour, any platform.</p>
          </div>
        </div>
      </section>

    

      {/* Vision/Call to Action */}
      <section className="text-center mt-16 mb-8">
        <h2 className="text-xl font-bold text-white mb-2">Join Us On The Next Level</h2>
        <p className="text-slate-300 mb-4 max-w-xl mx-auto">
          Whether you're finding the perfect account, turning your skills into value, or simply joining a new community—GameVault is your home base. Ready to level up? Explore, trade, and enjoy gaming freedom!
        </p>
        <a
          href="/browse"
          className="inline-block bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:scale-105 transition-transform"
        >
          Browse Our Accounts
        </a>
      </section>
    </div>
  </div>
);

export default About;
