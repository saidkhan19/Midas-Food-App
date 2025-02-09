import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import config from "../config";

const getInitialCartState = () => {
  const item = localStorage.getItem("cart");

  if (item) return JSON.parse(item);

  return {
    items: [],
    promocode: {
      status: "idle",
      message: "",
      value: null,
      discount: null,
    },
  };
};

export const retrievePromocode = createAsyncThunk(
  "cart/retrievePromocode",
  async (promocode, { rejectWithValue }) => {
    const response = await fetch(`${config.backendURL}/api/promocode/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ promocode }),
    });

    const data = await response.json();

    if (!response.ok) {
      return rejectWithValue({
        status: response.status,
        message: data?.error,
      });
    }

    return data;
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState: getInitialCartState,
  reducers: {
    addItem(state, action) {
      const { id, quantity } = action.payload;
      const existingItem = state.items.find((item) => item.id === id);

      if (!existingItem) {
        state.items.push({ id, quantity });
      } else {
        existingItem.quantity += quantity;
      }
    },
    removeItem(state, action) {
      const { id, quantity } = action.payload;
      const existingItem = state.items.find((item) => item.id === id);
      if (!existingItem) return;

      state.totalQuantity -= quantity;

      if (existingItem.quantity <= quantity) {
        state.items = state.items.filter((item) => item.id !== id);
      } else {
        existingItem.quantity -= quantity;
      }
    },
    setItemQuantity(state, action) {
      const { id, newQuantity } = action.payload;
      const existingItem = state.items.find((item) => item.id === id);

      if (existingItem) {
        existingItem.quantity = newQuantity;
      }
    },
    deleteItemFromCart(state, action) {
      const id = action.payload;

      state.items = state.items.filter((item) => item.id !== id);
    },
    resetPromocodeStatus(state) {
      state.promocode.status = "idle";
    },
  },
  extraReducers: (builder) => {
    builder.addCase(retrievePromocode.pending, (state) => {
      state.promocode.status = "loading";
    });
    builder.addCase(retrievePromocode.fulfilled, (state, action) => {
      const { value, discount } = action.payload;

      state.promocode = {
        status: "succeeded",
        message: `Промокод -${discount}% активирован.`,
        value,
        discount,
      };
    });
    builder.addCase(retrievePromocode.rejected, (state, action) => {
      const message =
        action.payload?.message ||
        action.error?.message ||
        "Не удалось активировать промокод.";

      state.promocode = {
        status: "failed",
        message,
        value: null,
        discount: null,
      };
    });
  },
});

export const cartActions = cartSlice.actions;

export default cartSlice;
