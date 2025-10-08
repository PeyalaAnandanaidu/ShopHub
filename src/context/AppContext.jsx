// src/context/AppContext.jsx
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { getFromLocalStorage, saveToLocalStorage } from '../utils/localStorage';

const AppContext = createContext();

// Make sure cart is properly initialized
const initialState = {
  products: [],
  favorites: getFromLocalStorage('favorites') || [],
  cart: getFromLocalStorage('cart') || [], // Ensure cart is always an array
  loading: false,
  searchQuery: '',
  selectedCategory: 'all'
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    case 'SET_CATEGORY':
      return { ...state, selectedCategory: action.payload };
    case 'TOGGLE_FAVORITE':
      const productId = action.payload;
      const isFavorite = state.favorites.includes(productId);
      const updatedFavorites = isFavorite
        ? state.favorites.filter(id => id !== productId)
        : [...state.favorites, productId];
      
      saveToLocalStorage('favorites', updatedFavorites);
      return { ...state, favorites: updatedFavorites };
    
    // Cart actions - make sure cart is always defined
    case 'ADD_TO_CART':
      const { product, quantity } = action.payload;
      const existingItem = state.cart.find(item => item.id === product.id);
      
      let updatedCart;
      if (existingItem) {
        updatedCart = state.cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        updatedCart = [...state.cart, { ...product, quantity }];
      }
      
      saveToLocalStorage('cart', updatedCart);
      return { ...state, cart: updatedCart };
    
    case 'REMOVE_FROM_CART':
      const filteredCart = state.cart.filter(item => item.id !== action.payload);
      saveToLocalStorage('cart', filteredCart);
      return { ...state, cart: filteredCart };
    
    case 'UPDATE_CART_QUANTITY':
      const { id, newQuantity } = action.payload;
      const modifiedCart = state.cart.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      );
      saveToLocalStorage('cart', modifiedCart);
      return { ...state, cart: modifiedCart };
    
    case 'CLEAR_CART':
      saveToLocalStorage('cart', []);
      return { ...state, cart: [] };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};