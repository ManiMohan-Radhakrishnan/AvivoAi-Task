import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice';

export const store = configureStore({
    // input
    reducer: {
        users: userReducer,
        // users: user,

    },
});
