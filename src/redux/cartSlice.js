import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    cartItems: [],
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        // Додати в кошик
        addItemToCart(state, action) {
            const newItem = action.payload; // Товар, який ми хочемо додати

            // Перевіряємо, чи є вже такий товар у кошику
            const existingItem = state.cartItems.find(item => item.id === newItem.id);

            if (!existingItem) {
                // Якщо немає -> додаємо новий з кількістю 1
                state.cartItems.push({
                    ...newItem, // копіюємо назву, ціну, картинку
                    quantity: 1,
                });
            } else {
                // Якщо є -> просто збільшуємо кількість
                existingItem.quantity++;
            }
        },

        // Видалити з кошика
        removeItemFromCart(state, action) {
            const id = action.payload; // ID товару, який видаляємо
            state.cartItems = state.cartItems.filter(item => item.id !== id);
        },

        // Дія: "Збільшити кількість" (+)
        increaseQuantity(state, action) {
            const id = action.payload;
            const existingItem = state.cartItems.find(item => item.id === id);
            if (existingItem) {
                existingItem.quantity++;
            }
        },

        // Дія: "Зменшити кількість" (-)
        decreaseQuantity(state, action) {
            const id = action.payload;
            const existingItem = state.cartItems.find(item => item.id === id);
            if (existingItem.quantity === 1) {
                // Якщо лишився 1 -> видаляємо
                state.cartItems = state.cartItems.filter(item => item.id !== id);
            } else {
                // Інакше -> зменшуємо
                existingItem.quantity--;
            }
        },
    },
});

// Експортуємо "накладні" (Actions) для використання в компонентах
export const {
    addItemToCart,
    removeItemFromCart,
    increaseQuantity,
    decreaseQuantity
} = cartSlice.actions;

export default cartSlice.reducer;