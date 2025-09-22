import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginAuth = ({ onLogin }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await onLogin(form);
      navigate('/home');
    } catch (err) {
      setError('ログインに失敗しました');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center">ログイン</h2>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input name="email" type="email" placeholder="メールアドレス" value={form.email} onChange={handleChange} className="p-3 border rounded" required />
          <input name="password" type="password" placeholder="パスワード" value={form.password} onChange={handleChange} className="p-3 border rounded" required />
          {error && <div className="text-red-500 text-sm">{error}</div>}
          <button type="submit" className="w-full py-3 rounded-lg bg-lime-500 text-white font-semibold text-lg mt-4">ログイン</button>
        </form>
      </div>
    </div>
  );
};

export default LoginAuth;
