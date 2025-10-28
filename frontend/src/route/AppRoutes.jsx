import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from '../components/Login';
import Home from '../components/Home';
import RegisterInfo from '../components/RegisterInfo';
import RegisterAuth from '../components/RegisterAuth';
import LoginAuth from '../components/LoginAuth';


const AppRoutes = () => {
  // 新規登録
  const handleRegister = async (data) => {
    // NestJSのAPIにPOST
    const res = await fetch('http://localhost:3000/user/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || '登録に失敗しました');
    }
    return await res.json();
  };

  // ログイン
  const handleLogin = async ({ email, password }) => {
    await auth.signInWithEmailAndPassword(email, password);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register-info" element={<RegisterInfo />} />
        <Route path="/register-auth" element={<RegisterAuth onRegister={handleRegister} />} />
        <Route path="/login-auth" element={<LoginAuth onLogin={handleLogin} />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
