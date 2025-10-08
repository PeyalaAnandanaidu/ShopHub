// src/hooks/useProducts.js
import { useEffect } from 'react';
import { useApp } from '../context/AppContext';

export const useProducts = () => {
  const { state, dispatch } = useApp();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await fetch('https://dummyjson.com/products');
      const data = await response.json();
      dispatch({ type: 'SET_PRODUCTS', payload: data.products });
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const filteredProducts = state.products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(state.searchQuery.toLowerCase());
    const matchesCategory = state.selectedCategory === 'all' || 
                           product.category === state.selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...new Set(state.products.map(product => product.category))];

  return {
    products: filteredProducts,
    loading: state.loading,
    categories,
    searchQuery: state.searchQuery,
    selectedCategory: state.selectedCategory
  };
};