import { configureStore } from "@reduxjs/toolkit";
import { productsApi } from "../feature/products/productsApi";

export const store = configureStore({
  reducer: { [productsApi.reducerPath]: productsApi.reducer },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware),
});
