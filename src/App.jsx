import React, { useState } from 'react';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import AuthModal from './components/AuthModal';
import AIChatAssistant from './components/AIChatAssistant';
import { PRODUCTS, CATEGORIES } from './data/products';
import { Sparkles, ArrowRight, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from './context/ShopContext';

function App() {
  const { state, dispatch } = useShop();

  const filteredProducts = state.activeCategory === 'all' 
    ? PRODUCTS 
    : state.activeCategory === 'deals'
      ? PRODUCTS.filter(p => p.discount > 20)
      : PRODUCTS.filter(p => p.category === state.activeCategory);

  const handleCategoryChange = (catId) => {
    dispatch({ type: 'SET_CATEGORY', payload: catId });
    const productsSection = document.getElementById('products-grid');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <AnimatePresence>
        <CartDrawer />
        <AuthModal />
      </AnimatePresence>
      
      <main>
        <HeroSlider />

        {/* Categories Bar */}
        <div className="bg-white border-b overflow-x-auto scrollbar-hide py-4">
          <div className="container flex gap-8">
            <button 
              onClick={() => handleCategoryChange('all')}
              className={`flex flex-col items-center gap-2 min-w-max transition-colors ${state.activeCategory === 'all' ? 'text-accent' : 'text-slate-500 hover:text-slate-800'}`}
              style={{ color: state.activeCategory === 'all' ? 'var(--c-accent)' : '' }}
            >
              <div className={`p-4 rounded-full ${state.activeCategory === 'all' ? 'bg-amber-100' : 'bg-slate-100'}`} style={{ backgroundColor: state.activeCategory === 'all' ? '#fef3c7' : '#f1f5f9' }}>
                <Zap size={24} />
              </div>
              <span className="text-xs font-bold">All Deals</span>
            </button>
            {CATEGORIES.map(cat => (
              <button 
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`flex flex-col items-center gap-2 min-w-max transition-colors ${state.activeCategory === cat.id ? 'text-accent' : 'text-slate-500 hover:text-slate-800'}`}
                style={{ color: state.activeCategory === cat.id ? 'var(--c-accent)' : '' }}
              >
                <div className={`p-4 rounded-full ${state.activeCategory === cat.id ? 'bg-amber-100' : 'bg-slate-100'}`} style={{ backgroundColor: state.activeCategory === cat.id ? '#fef3c7' : '#f1f5f9' }}>
                  <Sparkles size={24} />
                </div>
                <span className="text-xs font-bold">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <section id="products-grid" className="section">
          <div className="container">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black font-heading flex items-center gap-3">
                {state.activeCategory === 'all' ? 'Featured Products' : 
                 state.activeCategory === 'deals' ? "Today's Hot Deals" :
                 `${CATEGORIES.find(c => c.id === state.activeCategory)?.name} Collection`}
                <span className="bg-accent/10 text-accent text-xs px-2 py-1 rounded-full" style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--c-accent)' }}>
                  {filteredProducts.length} items
                </span>
              </h2>
              <button 
                className="text-sm font-bold flex items-center gap-1 text-slate-500 hover:text-accent"
                onClick={() => handleCategoryChange('all')}
              >
                View all <ArrowRight size={16} />
              </button>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '2rem'
            }}>
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Promo Section */}
        <section className="section bg-slate-900 text-white overflow-hidden" style={{ backgroundColor: 'var(--c-primary)' }}>
          <div className="container relative">
            <div className="max-w-xl relative z-10">
              <span className="text-accent font-black tracking-widest text-xs" style={{ color: 'var(--c-accent)' }}>EXCLUSIVE ACCESS</span>
              <h2 className="text-5xl font-black mt-4 mb-6 font-heading leading-tight">Join Prime for<br />Ultimate Rewards.</h2>
              <p className="text-slate-400 mb-8 text-lg">Experience free fast shipping, exclusive video content, and early access to world-class deals.</p>
              <button 
                className="bg-accent text-primary px-10 py-4 rounded-md font-black hover:scale-105 transition-transform" 
                style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-primary)' }}
                onClick={() => dispatch({ type: 'TOGGLE_AUTH' })}
              >
                START 30-DAY FREE TRIAL
              </button>
            </div>
            <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[100px]" style={{ backgroundColor: 'rgba(245, 158, 11, 0.2)' }} />
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 text-white py-20" style={{ backgroundColor: '#020617' }}>
        <div className="container grid md:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-6" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ cursor: 'pointer' }}>
              <Sparkles className="text-accent" style={{ color: 'var(--c-accent)' }} />
              <span className="text-2xl font-black font-heading">SHOPNEST</span>
            </div>
            <p className="text-slate-500 text-sm">Elevating the shopping experience with AI-powered discovery and premium logistics.</p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="text-sm text-slate-400 space-y-4">
              <li><a href="#" className="hover:text-accent">About Us</a></li>
              <li><a href="#" className="hover:text-accent">Careers</a></li>
              <li><a href="#" className="hover:text-accent">Press</a></li>
              <li><a href="#" className="hover:text-accent">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Support</h4>
            <ul className="text-sm text-slate-400 space-y-4">
              <li><a href="#" className="hover:text-accent">Help Center</a></li>
              <li><a href="#" className="hover:text-accent">Safety Center</a></li>
              <li><a href="#" className="hover:text-accent">Community</a></li>
              <li><a href="#" className="hover:text-accent">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Legal</h4>
            <ul className="text-sm text-slate-400 space-y-4">
              <li><a href="#" className="hover:text-accent">Cookies Policy</a></li>
              <li><a href="#" className="hover:text-accent">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-accent">Terms of Service</a></li>
            </ul>
          </div>
        </div>
      </footer>

      <AIChatAssistant />
    </div>
  );
}

export default App;
