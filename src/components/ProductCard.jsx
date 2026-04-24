import React from 'react';
import { Star, ShoppingCart, Heart, Eye } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import styles from './ProductCard.module.css';
import { motion } from 'framer-motion';

export default function ProductCard({ product }) {
  const { state, dispatch } = useShop();
  const isWishlisted = state.wishlist.includes(product.id);

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={styles.card}
    >
      <div className={styles.imgWrap}>
        {product.badge && <span className={styles.badge}>{product.badge}</span>}
        <button 
          className={`${styles.wishlistBtn} ${isWishlisted ? styles.wishlistActive : ''}`}
          onClick={() => dispatch({ type: 'TOGGLE_WISHLIST', payload: product.id })}
        >
          <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
        <img src={product.img} alt={product.name} className={styles.img} />
      </div>

      <div className={styles.info}>
        <span className={styles.brand}>{product.brand}</span>
        <h3 className={styles.name}>{product.name}</h3>
        
        <div className={styles.stars}>
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={14} 
              fill={i < Math.floor(product.rating) ? 'var(--c-accent)' : 'none'} 
              color={i < Math.floor(product.rating) ? 'var(--c-accent)' : '#cbd5e1'}
            />
          ))}
          <span className={styles.rating}>{product.rating}</span>
          <span className={styles.reviews}>({product.reviews.toLocaleString()})</span>
        </div>

        <div className={styles.priceSection}>
          <span className={styles.price}>
            <sup>₹</sup>{product.price.toLocaleString()}
          </span>
          <span className={styles.original}>₹{product.original.toLocaleString()}</span>
          <span className={styles.discount}>-{product.discount}%</span>
        </div>
      </div>

      <div className={styles.actions}>
        <button 
          className={styles.addBtn}
          onClick={() => dispatch({ type: 'ADD_TO_CART', payload: product })}
        >
          <ShoppingCart size={16} /> Add
        </button>
        <button className={styles.viewBtn}>
          <Eye size={16} />
        </button>
      </div>
    </motion.div>
  );
}
