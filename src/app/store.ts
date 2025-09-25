import { configureStore } from "@reduxjs/toolkit";
import counterReducers from "../components/features/counters/countersSlice";

const store = configureStore({
    reducer: {
        counters: counterReducers,
    },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;