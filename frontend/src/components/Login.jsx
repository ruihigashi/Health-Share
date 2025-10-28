import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md mx-auto flex flex-col items-center mt-20 sm:mt-32">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-2">Health Share</h1>
        <p className="text-xs sm:text-sm text-gray-400 mb-10 text-center">1人じゃないから続けられる</p>
        <div className="w-full flex flex-col gap-4">
          <button
            className="w-full py-3 rounded-lg bg-lime-500 text-white font-semibold text-base sm:text-lg shadow hover:bg-lime-600 transition-colors"
            onClick={() => navigate('/login-auth')}
          >
            ログイン
          </button>
          <button
            className="w-full py-3 rounded-lg border-2 border-lime-500 text-lime-500 font-semibold text-base sm:text-lg bg-white hover:bg-lime-50 transition-colors"
            onClick={() => navigate('/register-info')}
          >
            新規登録
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
