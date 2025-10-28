import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const RegisterAuth = ({ onRegister }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.email) return 'メールアドレスを入力してください';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) return '正しいメールアドレスを入力してください';
    if (!form.password) return 'パスワードを入力してください';
    if (form.password.length < 6) return 'パスワードは6文字以上で入力してください';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (v) {
      setError(v);
      return;
    }
    try {
      await onRegister({ ...location.state, ...form });
      navigate('/home');
    } catch (err) {
      setError(err.message || '登録に失敗しました');
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center">メールアドレス登録</h2>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input name="email" type="email" placeholder="メールアドレス" value={form.email} onChange={handleChange} className="p-3 border rounded" required />
          <div className="relative">
            <input
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="パスワード"
              value={form.password}
              onChange={handleChange}
              className="p-3 border rounded w-full pr-10"
              required
            />
            <button
              type="button"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              tabIndex={-1}
              onClick={() => setShowPassword((v) => !v)}
              aria-label="パスワード表示切替"
            >
              {showPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12S5.25 5.25 12 5.25 21.75 12 21.75 12 18.75 18.75 12 18.75 2.25 12 2.25 12z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18M9.88 9.88A3.75 3.75 0 0112 8.25a3.75 3.75 0 013.75 3.75c0 .61-.15 1.18-.41 1.68m-1.34 1.34A3.75 3.75 0 018.25 12c0-.61.15-1.18.41-1.68m1.34-1.34A3.75 3.75 0 0112 15.75a3.75 3.75 0 01-3.75-3.75c0-.61.15-1.18.41-1.68m1.34-1.34A3.75 3.75 0 0112 8.25c.61 0 1.18.15 1.68.41m1.34 1.34A3.75 3.75 0 0115.75 12c0 .61-.15 1.18-.41 1.68m-1.34 1.34A3.75 3.75 0 0112 15.75c-.61 0-1.18-.15-1.68-.41m-1.34-1.34A3.75 3.75 0 018.25 12c0-.61.15-1.18.41-1.68m1.34-1.34z" />
                </svg>
              )}
            </button>
          </div>
          {error && <div className="text-red-500 text-sm">{error}</div>}
          <button type="submit" className="w-full py-3 rounded-lg bg-lime-500 text-white font-semibold text-lg mt-4">登録</button>
        </form>
      </div>
    </div>
  );
};

export default RegisterAuth;
