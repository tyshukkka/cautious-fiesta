// src/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterSlice';
import feedbackReducer from './feedbackSlice';
import userReducer from './userSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    feedbacks: feedbackReducer,
    user: userReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          'user/login/fulfilled', 
          'user/register/fulfilled', 
          'user/updateProfile/fulfilled',
          'feedbacks/create/fulfilled',
          'feedbacks/update/fulfilled'
        ],
      },
    }),
});