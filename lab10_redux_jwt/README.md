- **Student:** Luna Valentina Ortega Aguilera
- **Student ID:** 101477171

## Project Overview

This application demonstrates centralized state management using **React Redux (Redux Toolkit)** combined with **JSON Web Token (JWT)** authentication.

## Core Redux Concepts Implemented

0. **State:** Centralized object holding `isAuthenticated`, `user`, `token`, `decodedPayload`, and `logs` (`src/store/authSlice.js`).
1. **Store:** Single source of truth configured via `configureStore()` (`src/store/store.js`) and connected to React using `<Provider>` in `src/main.jsx`.
2. **Reducer:** Pure functions inside `authSlice` that compute the next state based on incoming actions.
3. **Action:** Action creators (`loginSuccess` and `logout`) describing state transitions.
4. **Dispatch:** Triggering state updates from UI events via `useDispatch()` in `src/App.jsx`.
5. **Subscribe:** Listening to store changes via `store.subscribe()` (logged in browser DevTools Console) and `useSelector()` to re-render the UI.

## JWT (JSON Web Token) Concept

A JWT is a compact, URL-safe token composed of three Base64-encoded sections separated by dots (`Header.Payload.Signature`):

- **Header:** Token type (`JWT`) and signing algorithm (`HS256`).
- **Payload:** Claims containing user identity (`sub`, `username`, `role`) and timestamps (`iat`, `exp`).
- **Signature:** Cryptographic verification ensuring the token has not been tampered with.

Upon dispatching `loginSuccess`, a JWT is generated, stored in the Redux store, decoded for inspection, and formatted as `Authorization: Bearer <token>`.

## How to Run

```bash
npm install
npm run dev
```
