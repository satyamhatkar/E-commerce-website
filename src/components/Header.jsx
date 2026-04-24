import React, { useState } from 'react';
import { Search, ShoppingCart, Heart, MapPin, Menu, User, ChevronDown, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES } from '../data/products';
import styles from './Header.module.css';

export default function Header() {
  const { state, dispatch } = useShop();

  const cartCount = state.cart.reduce((acc, item) => acc + item.qty, 0);

  const handleCategorySelect = (catId) => {
    dispatch({ type: 'SET_CATEGORY', payload: catId });
    const productsSection = document.getElementById('products-grid');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearch = () => {
    // Scroll to products section or filter (UI logic handled in App.jsx usually, 
    // but here we just show an alert or interaction)
    const productsSection = document.querySelector('.section');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={styles.header}>
      {/* Top Banner */}
      <div className={styles.topBanner}>
        <span>🎉 FREE delivery on orders above ₹499 | <a href="#">Join Prime for exclusive deals!</a></span>
      </div>

      {/* Main Nav */}
      <nav className={styles.mainNav}>
        {/* Logo */}
        <div className={styles.logo} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className={styles.logoIcon}>
            <Sparkles size={22} />
          </div>
          <span className={styles.logoText}>SHOPNEST</span>
        </div>

        {/* Location */}
        <div className={styles.location}>
          <span className={styles.locationLabel}><MapPin size={12} /> Deliver to</span>
          <span className={styles.locationValue}>Hyderabad, India</span>
        </div>

        {/* Search */}
        <div className={styles.searchBar}>
          <select 
            className={styles.searchCat}
            value={state.activeCategory}
            onChange={(e) => handleCategorySelect(e.target.value)}
          >
            <option value="all">All</option>
            {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input 
            type="text" 
            placeholder="Search premium products..." 
            className={styles.searchInput}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button className={styles.searchBtn} onClick={handleSearch}>
            <Search size={20} />
          </button>
        </div>

        {/* Right Actions */}
        <div className={styles.actions}>
          <div 
            className={styles.navItem} 
            onClick={() => state.user ? dispatch({ type: 'LOGOUT' }) : dispatch({ type: 'TOGGLE_AUTH' })}
            style={{ cursor: 'pointer' }}
          >
            <span className={styles.navItemLabel}>Hello, {state.user ? state.user.name : 'Sign In'}</span>
            <span className={styles.navItemValue}>{state.user ? 'Log Out' : 'Account'} <ChevronDown size={14} /></span>
          </div>

          <button className={styles.iconBtn}>
            <Heart size={24} />
            {state.wishlist.length > 0 && (
              <span className={styles.badge}>{state.wishlist.length}</span>
            )}
          </button>

          <button 
            className={`${styles.iconBtn} ${styles.cartBtn}`}
            onClick={() => dispatch({ type: 'TOGGLE_CART' })}
          >
            <div style={{ position: 'relative', display: 'flex' }}>
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className={styles.badge}>{cartCount}</span>
              )}
            </div>
          </button>
        </div>
      </nav>

      {/* Subnav */}
      <div className={styles.subNav}>
        <button 
          className={`${styles.subNavItem} ${state.activeCategory === 'all' ? styles.subNavItemActive : ''}`} 
          style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}
          onClick={() => handleCategorySelect('all')}
        >
          <Menu size={16} /> All
        </button>
        {CATEGORIES.map(cat => (
          <button 
            key={cat.id} 
            className={`${styles.subNavItem} ${state.activeCategory === cat.id ? styles.subNavItemActive : ''}`}
            onClick={() => handleCategorySelect(cat.id)}
          >
            {cat.name}
          </button>
        ))}
        <button 
          className={styles.subNavItem} 
          style={{ color: 'var(--c-accent)', fontWeight: '700' }}
          onClick={() => handleCategorySelect('deals')}
        >
          Today's Deals
        </button>
        <button 
          className={styles.subNavItem}
          onClick={() => {
            // Trigger AIChatAssistant open (currently state is local there, but we can use a scroll or event)
            document.querySelector('[whileHover]')?.click(); // Hacky way to open chat if it's the only one
          }}
        >
          Customer Service
        </button>
        <button 
          className={styles.subNavItem}
          onClick={() => dispatch({ type: 'TOGGLE_AUTH' })}
        >
          Prime
        </button>
      </div>
    </header>
  );
}
