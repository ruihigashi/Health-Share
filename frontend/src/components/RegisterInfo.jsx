import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RegisterInfo = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    height: '',
    weight: '',
    birthday: '',
    gender: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleNext = (e) => {
    e.preventDefault();
    // 入力値を次画面に渡す
    navigate('/register-auth', { state: form });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center">お客様情報入力</h2>
        <form className="flex flex-col gap-4" onSubmit={handleNext}>
          <input name="name" type="text" placeholder="名前" value={form.name} onChange={handleChange} className="p-3 border rounded" required />
          <input name="height" type="number" placeholder="身長 (cm)" value={form.height} onChange={handleChange} className="p-3 border rounded" required />
          <input name="weight" type="number" placeholder="体重 (kg)" value={form.weight} onChange={handleChange} className="p-3 border rounded" required />
          <input name="birthday" type="date" placeholder="生年月日" value={form.birthday} onChange={handleChange} className="p-3 border rounded" required />
          <select name="gender" value={form.gender} onChange={handleChange} className="p-3 border rounded" required>
            <option value="">性別を選択</option>
            <option value="male">男性</option>
            <option value="female">女性</option>
            <option value="other">その他</option>
          </select>
          <button type="submit" className="w-full py-3 rounded-lg bg-lime-500 text-white font-semibold text-lg mt-4">次へ</button>
        </form>
      </div>
    </div>
  );
};

export default RegisterInfo;
