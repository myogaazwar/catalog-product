import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ProductModel } from '../types/model.types';

export type CartItemModel = ProductModel & {
  quantity: number;
};

type CartSlice = {
  items: CartItemModel[];
  isOpen: boolean;
};

const initialState: CartSlice = {
  items: [],
  isOpen: false,
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    openCartSideBar(state) {
      state.isOpen = true;
    },
    closeCartSidebar(state) {
      state.isOpen = false;
    },

    addToCart(state, action: PayloadAction<ProductModel>) {
      const existingProduct = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },

    increaseQuantity(state, action: PayloadAction<string>) {
      const item = state.items.find((item) => item.id === action.payload);

      if (item) {
        item.quantity += 1;
      }
    },

    decreaseQuantity(state, action: PayloadAction<string>) {
      const item = state.items.find((item) => item.id === action.payload);

      if (!item) {
        return;
      }

      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.items = state.items.filter((i) => i.id !== item.id);
      }
    },

    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    clearCart(state) {
      state.items = [];
    },
  },
});

export const {
  openCartSideBar,
  closeCartSidebar,
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;
export default cartSlice.reducer;
