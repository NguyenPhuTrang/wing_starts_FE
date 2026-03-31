import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [name, setName] = useState<string>('');

  const handleSubmit = () => {
    alert(isLogin ? '登入成功！' : '註冊成功！');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-pink-50 flex items-center justify-center px-4 py-10">
      <div className="bg-white rounded-3xl shadow-lg w-full max-w-md p-8">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-4xl mb-2">⭐</div>
          <h1 className="text-2xl font-bold text-pink-600">Stars House</h1>
          <p className="text-gray-400 text-sm mt-1">Wing Stars 官方商城</p>
        </div>

        {/* Tab Switch */}
        <div className="flex bg-pink-50 rounded-2xl p-1 mb-6">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2 rounded-xl text-sm font-medium border-0 cursor-pointer transition-all ${
              isLogin
                ? 'bg-white text-pink-600 shadow-sm'
                : 'bg-transparent text-gray-400'
            }`}
          >
            會員登入
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2 rounded-xl text-sm font-medium border-0 cursor-pointer transition-all ${
              !isLogin
                ? 'bg-white text-pink-600 shadow-sm'
                : 'bg-transparent text-gray-400'
            }`}
          >
            新用戶註冊
          </button>
        </div>

        {/* Form */}
        <div className="space-y-4">

          {/* Name (Register only) */}
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                姓名
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="請輸入姓名"
                className="w-full px-4 py-3 rounded-xl border border-pink-100 text-sm outline-none focus:border-pink-400 transition-colors"
              />
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              電子郵件
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="請輸入電子郵件"
              className="w-full px-4 py-3 rounded-xl border border-pink-100 text-sm outline-none focus:border-pink-400 transition-colors"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              密碼
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="請輸入密碼"
              className="w-full px-4 py-3 rounded-xl border border-pink-100 text-sm outline-none focus:border-pink-400 transition-colors"
            />
          </div>

          {/* Forgot Password */}
          {isLogin && (
            <div className="text-right">
              <button className="text-xs text-pink-400 hover:text-pink-600 bg-transparent border-0 cursor-pointer">
                忘記密碼？
              </button>
            </div>
          )}

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="w-full py-3 bg-pink-600 text-white font-semibold rounded-full border-0 cursor-pointer hover:bg-pink-700 transition-colors mt-2"
          >
            {isLogin ? '登入' : '註冊'}
          </button>

        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 border-t border-pink-100" />
          <span className="text-xs text-gray-400">或</span>
          <div className="flex-1 border-t border-pink-100" />
        </div>

        {/* Social Login */}
        <button className="w-full py-3 border border-pink-100 rounded-full text-sm text-gray-600 font-medium hover:bg-pink-50 transition-colors bg-white cursor-pointer">
          使用 Google 登入
        </button>

        {/* Back */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate('/')}
            className="text-sm text-gray-400 hover:text-pink-600 bg-transparent border-0 cursor-pointer"
          >
            ← 回首頁
          </button>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
