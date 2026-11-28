import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';

// 1 - STORE
export const store = configureStore({
  reducer: {
    auth: authReducer
  }
});

// 5 - SUBSCRIBE (Listens to every state change in the Redux store)
store.subscribe(() => {
  const currentState = store.getState().auth;
  console.log('[5 - Subscribe] Store updated:', {
    isAuthenticated: currentState.isAuthenticated,
    user: currentState.user,
    hasToken: Boolean(currentState.token)
  });
});
