import React, { createContext, useContext, useReducer, useEffect } from 'react';

const ShopContext = createContext();

const initialState = {
  cart: JSON.parse(localStorage.getItem('sn-cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('sn-wishlist') || '[]'),
  user: JSON.parse(localStorage.getItem('sn-user') || 'null'),
  theme: localStorage.getItem('sn-theme') || 'light',
  isCartOpen: false,
  isAuthOpen: false,
  activeCategory: 'all',
};

function shopReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.cart.find(item => item.id === action.payload.id);
      const newCart = existing
        ? state.cart.map(item => item.id === action.payload.id ? { ...item, qty: item.qty + 1 } : item)
        : [...state.cart, { ...action.payload, qty: 1 }];
      return { ...state, cart: newCart, isCartOpen: true };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(item => item.id !== action.payload) };
    case 'UPDATE_QTY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id ? { ...item, qty: Math.max(1, item.qty + action.payload.delta) } : item
        ),
      };
    case 'TOGGLE_WISHLIST': {
      const exists = state.wishlist.includes(action.payload);
      const newWishlist = exists
        ? state.wishlist.filter(id => id !== action.payload)
        : [...state.wishlist, action.payload];
      return { ...state, wishlist: newWishlist };
    }
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
    case 'TOGGLE_CART':
      return { ...state, isCartOpen: !state.isCartOpen };
    case 'TOGGLE_AUTH':
      return { ...state, isAuthOpen: !state.isAuthOpen };
    case 'LOGIN':
      return { ...state, user: action.payload, isAuthOpen: false };
    case 'LOGOUT':
      return { ...state, user: null };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'SET_CATEGORY':
      return { ...state, activeCategory: action.payload };
    default:
      return state;
  }
}

export function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(shopReducer, initialState);

  useEffect(() => {
    localStorage.setItem('sn-cart', JSON.stringify(state.cart));
  }, [state.cart]);

  useEffect(() => {
    localStorage.setItem('sn-wishlist', JSON.stringify(state.wishlist));
  }, [state.wishlist]);

  useEffect(() => {
    localStorage.setItem('sn-user', JSON.stringify(state.user));
  }, [state.user]);

  useEffect(() => {
    localStorage.setItem('sn-theme', state.theme);
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  return (
    <ShopContext.Provider value={{ state, dispatch }}>
      {children}
    </ShopContext.Provider>
  );
}

export const useShop = () => useContext(ShopContext);
