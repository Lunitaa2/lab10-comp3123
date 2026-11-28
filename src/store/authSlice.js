import { createSlice } from '@reduxjs/toolkit';

// 0 - STATE (Initial State)
const initialState = {
  isAuthenticated: false,
  user: null,
  token: null,
  decodedPayload: null,
  logs: ['[0 - State] Initialized unauthenticated state']
};

// Helper to create a realistic mock JWT (Header.Payload.Signature)
const generateMockJWT = (username) => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payloadObj = {
    sub: '101477171',
    username,
    role: 'student',
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 3600
  };
  const payload = btoa(JSON.stringify(payloadObj));
  const signature = btoa(`signed_secret_${username}`);
  return {
    token: `${header}.${payload}.${signature}`,
    decodedPayload: payloadObj
  };
};

// 2 - REDUCER & 3 - ACTIONS
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      const { token, decodedPayload } = generateMockJWT(action.payload.username);
      state.isAuthenticated = true;
      state.user = action.payload.username;
      state.token = token;
      state.decodedPayload = decodedPayload;
      state.logs.push(`[3 - Action] Dispatched LOGIN_SUCCESS for "${action.payload.username}"`);
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
      state.decodedPayload = null;
      state.logs.push('[3 - Action] Dispatched LOGOUT — JWT cleared from Store');
    }
  }
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
