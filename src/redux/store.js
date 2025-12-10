import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

// Створюємо Головний Склад
export const store = configureStore({
  reducer: {
    cart: cartReducer, // Наймаємо комірника "cart", щоб він керував відділом кошика
  },
});