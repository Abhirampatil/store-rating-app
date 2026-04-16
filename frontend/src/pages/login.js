import { useState } from 'react';
import axios from 'axios';

function Login({ setToken }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => {
    try {
      const res = await axios.post('http://localhost:5000/auth/login', {
        email,
        password
      });

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      setToken(res.data.token);
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  const signup = async () => {
    try {
      await axios.post('http://localhost:5000/auth/signup', {
        name: "Test User Name Example",
        email,
        password,
        address: "Pune",
        role: "NORMAL_USER"
      });

      alert("Signup successful. Now login.");
    } catch (err) {
      alert("Signup failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Login / Signup</h2>

      <input
        placeholder="Email"
        onChange={e => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={e => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={login}>Login</button>
      <button onClick={signup} style={{ marginLeft: 10 }}>
        Signup
      </button>
    </div>
  );
}

export default Login;