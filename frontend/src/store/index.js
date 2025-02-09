import { configureStore } from "@reduxjs/toolkit";

import cartSlice from "./cart";
import { saveCartToLocalStorage } from "./middleware";

export const store = configureStore({
  reducer: { cart: cartSlice.reducer },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(saveCartToLocalStorage),
});
