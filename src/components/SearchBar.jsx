// src/components/SearchBar.jsx
import React from 'react';
import { useApp } from '../context/AppContext';

const SearchBar = () => {
  const { state, dispatch } = useApp();

  const categories = ['all', ...new Set(state.products.map(product => product.category))];

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-8 p-6 bg-white rounded-lg shadow-md">
      <div className="flex-1">
        <input
          type="text"
          placeholder="Search products..."
          value={state.searchQuery}
          onChange={(e) => dispatch({ type: 'SET_SEARCH_QUERY', payload: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      
      <div className="sm:w-64">
        <select
          value={state.selectedCategory}
          onChange={(e) => dispatch({ type: 'SET_CATEGORY', payload: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default SearchBar;