import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { loginSuccess, logout } from './store/authSlice';

function App() {
  const [usernameInput, setUsernameInput] = useState('LunaOrtega');
  // Reading state from the Store (Subscribed via useSelector)
  const { isAuthenticated, user, token, decodedPayload, logs } = useSelector(
    (state) => state.auth
  );
  // 4 - DISPATCH
  const dispatch = useDispatch();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!usernameInput.trim()) return;
    dispatch(loginSuccess({ username: usernameInput }));
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div style={{ maxWidth: '750px', margin: '30px auto', fontFamily: 'sans-serif', padding: '20px' }}>
      <h1>COMP 3123 — React Redux &amp; JWT Demonstration</h1>
      <p>Demonstrating State, Store, Reducer, Action, Dispatch, Subscribe &amp; JSON Web Tokens.</p>

      <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', marginBottom: '20px' }}>
        {!isAuthenticated ? (
          <form onSubmit={handleLogin}>
            <h3>Authenticate &amp; Generate JWT</h3>
            <input
              type="text"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              placeholder="Enter username"
              style={{ padding: '8px', marginRight: '10px', width: '220px' }}
            />
            <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
              Dispatch Login Action
            </button>
          </form>
        ) : (
          <div>
            <h3>Authenticated Session Active</h3>
            <p><strong>Logged-in User:</strong> {user}</p>
            <p><strong>Authorization Header:</strong></p>
            <code style={{ display: 'block', background: '#f4f4f4', padding: '10px', wordBreak: 'break-all' }}>
              Authorization: Bearer {token}
            </code>

            <p style={{ marginTop: '12px' }}><strong>Decoded JWT Payload:</strong></p>
            <pre style={{ background: '#f4f4f4', padding: '10px' }}>
              {JSON.stringify(decodedPayload, null, 2)}
            </pre>

            <button onClick={handleLogout} style={{ padding: '8px 16px', marginTop: '10px', cursor: 'pointer' }}>
              Dispatch Logout Action
            </button>
          </div>
        )}
      </div>

      <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', background: '#fafafa' }}>
        <h3>Redux Lifecycle Activity Log</h3>
        <ul>
          {logs.map((entry, idx) => (
            <li key={idx} style={{ marginBottom: '6px' }}>{entry}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
