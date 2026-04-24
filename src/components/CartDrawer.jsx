import React from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, ShieldCheck } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import styles from './CartDrawer.module.css';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartDrawer() {
  const { state, dispatch } = useShop();

  if (!state.isCartOpen) return null;

  const cartItems = state.cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    return { ...product, qty: item.qty };
  }).filter(p => p.id);

  const total = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);

  return (
    <>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className={styles.overlay} 
        onClick={() => dispatch({ type: 'TOGGLE_CART' })} 
      />
      <motion.aside 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className={styles.drawer}
      >
        <div className={styles.header}>
          <h2><ShoppingBag size={20} /> Your Cart ({cartItems.length})</h2>
          <button className={styles.closeBtn} onClick={() => dispatch({ type: 'TOGGLE_CART' })}>
            <X size={24} />
          </button>
        </div>

        <div className={styles.items}>
          {cartItems.length === 0 ? (
            <div className={styles.empty}>
              <ShoppingBag size={64} strokeWidth={1} />
              <p>Your cart is empty</p>
              <button 
                className="text-accent font-bold" 
                onClick={() => dispatch({ type: 'TOGGLE_CART' })}
                style={{ color: 'var(--c-accent)' }}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cartItems.map(item => (
              <div key={item.id} className={styles.item}>
                <img src={item.img} alt={item.name} className={styles.itemImg} />
                <div className={styles.itemInfo}>
                  <h3 className={styles.itemName}>{item.name}</h3>
                  <p className={styles.itemPrice}>₹{(item.price * item.qty).toLocaleString()}</p>
                  <div className={styles.qtyControls}>
                    <button 
                      className={styles.qtyBtn}
                      onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { id: item.id, delta: -1 } })}
                    >
                      <Minus size={12} />
                    </button>
                    <span className="font-bold text-sm">{item.qty}</span>
                    <button 
                      className={styles.qtyBtn}
                      onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { id: item.id, delta: 1 } })}
                    >
                      <Plus size={12} />
                    </button>
                    <button 
                      className="ml-auto text-danger" 
                      onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })}
                      style={{ marginLeft: 'auto', color: 'var(--c-danger)' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.total}>
              <span>Subtotal:</span>
              <span className="text-accent" style={{ color: 'var(--c-accent)' }}>₹{total.toLocaleString()}</span>
            </div>
            <button className={styles.checkoutBtn}>
              <ShieldCheck size={20} /> Checkout Securely
            </button>
            <p className="text-[10px] text-center mt-3 text-slate-500">
              Free delivery • 30-day returns • Secure payments
            </p>
          </div>
        )}
      </motion.aside>
    </>
  );
}
