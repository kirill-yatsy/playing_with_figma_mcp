import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { Eye, EyeOff, User, Lock } from 'lucide-react';
import { login } from '../api/auth';
import { useAuthStore } from '../stores/authStore';
import logoSvg from '../assets/logo.svg';

interface FormErrors {
  username?: string;
  password?: string;
  api?: string;
}

export default function LoginPage() {
  const navigate = useNavigate();
  const setToken = useAuthStore((s) => s.setToken);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const mutation = useMutation({
    mutationFn: () => login(username, password),
    onSuccess: (data) => {
      setToken(data.accessToken, rememberMe);
      navigate('/products');
    },
    onError: (error: Error) => {
      setErrors({ api: error.message });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: FormErrors = {};
    if (!username.trim()) newErrors.username = 'Поле обязательно для заполнения';
    if (!password.trim()) newErrors.password = 'Поле обязательно для заполнения';
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      mutation.mutate();
    }
  };

  return (
    <div className="min-h-screen bg-[#f9f9f9] flex items-center justify-center">
      <div
        className="bg-white rounded-[40px] overflow-hidden w-[527px] shadow-[0px_24px_32px_0px_rgba(0,0,0,0.04)] p-[6px]"
      >
        <div
          className="rounded-[34px] border border-[#ededed] flex flex-col items-center gap-8 p-[48px] overflow-hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(35,35,35,0.03) 0%, rgba(35,35,35,0) 50%), #ffffff',
          }}
        >
          {/* Logo */}
          <div
            className="w-[52px] h-[52px] rounded-full border border-[rgba(237,237,237,0.7)] flex items-center justify-center shadow-[0px_0px_0px_2px_white,0px_12px_8px_0px_rgba(0,0,0,0.03)] shrink-0"
            style={{
              background:
                'linear-gradient(0deg, rgba(35,35,35,0) 50%, rgba(35,35,35,0.06) 100%), #ffffff',
            }}
          >
            <img src={logoSvg} alt="Лого" className="w-[35px] h-[34px]" />
          </div>

          {/* Heading */}
          <div className="text-center flex flex-col gap-3 w-full">
            <h1
              className="font-inter font-semibold text-[40px] leading-[1.1] tracking-[-0.6px] text-[#232323] whitespace-nowrap"
            >
              Добро пожаловать!
            </h1>
            <p className="font-inter font-medium text-[18px] leading-[1.5] text-[#e0e0e0]">
              Пожалуйста, авторизируйтесь
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full">
            {/* Username */}
            <div className="flex flex-col gap-1.5">
              <label className="font-inter font-medium text-[18px] text-[#232323] tracking-[-0.27px]">
                Логин
              </label>
              <div
                className={`flex gap-3.5 items-center bg-white rounded-[12px] px-4 py-[14px] border-[1.5px] transition-colors ${
                  errors.username ? 'border-red-400' : 'border-[#ededed] focus-within:border-[#242edb]'
                }`}
              >
                <User size={24} className="text-[#b2b3b9] shrink-0" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setErrors((prev) => ({ ...prev, username: undefined, api: undefined }));
                  }}
                  placeholder="Введите логин"
                  className="flex-1 font-inter font-medium text-[18px] text-[#232323] tracking-[-0.27px] outline-none bg-transparent placeholder:text-[#d0d0d0] placeholder:font-normal"
                />
              </div>
              {errors.username && (
                <p className="text-red-500 text-sm font-inter">{errors.username}</p>
              )}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="font-inter font-medium text-[18px] text-[#232323] tracking-[-0.27px]">
                Пароль
              </label>
              <div
                className={`flex gap-3.5 items-center bg-white rounded-[12px] px-4 py-[14px] border-[1.5px] transition-colors ${
                  errors.password ? 'border-red-400' : 'border-[#ededed] focus-within:border-[#242edb]'
                }`}
              >
                <Lock size={24} className="text-[#b2b3b9] shrink-0" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors((prev) => ({ ...prev, password: undefined, api: undefined }));
                  }}
                  placeholder="Введите пароль"
                  className="flex-1 font-inter font-medium text-[18px] text-[#232323] tracking-[-0.27px] outline-none bg-transparent placeholder:text-[#d0d0d0] placeholder:font-normal"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="shrink-0 text-[#b2b3b9] hover:text-[#555] transition-colors"
                >
                  {showPassword ? <Eye size={24} /> : <EyeOff size={24} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm font-inter">{errors.password}</p>
              )}
            </div>

            {/* Remember me */}
            <button
              type="button"
              onClick={() => setRememberMe((v) => !v)}
              className="flex gap-[10px] items-center cursor-pointer w-fit"
            >
              <span
                className={`w-[22px] h-[22px] rounded-[4px] border shrink-0 flex items-center justify-center transition-colors ${
                  rememberMe
                    ? 'bg-[#242edb] border-[#242edb]'
                    : 'bg-white border-[#d1d1d1] hover:border-[#b2b3b9]'
                }`}
              >
                {rememberMe && (
                  <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                    <path d="M1 5L4.5 8.5L11 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span className="font-inter font-medium text-[16px] text-[#9c9c9c]">
                Запомнить данные
              </span>
            </button>

            {/* API error */}
            {errors.api && (
              <p className="text-red-500 text-sm font-inter text-center bg-red-50 py-2 px-3 rounded-[8px]">
                {errors.api}
              </p>
            )}

            {/* Actions */}
            <div className="flex flex-col gap-4">
              <button
                type="submit"
                disabled={mutation.isPending}
                className="w-full py-4 rounded-[12px] border border-[#367aff] text-white font-inter font-semibold text-[18px] tracking-[-0.18px] transition-opacity disabled:opacity-70 relative overflow-hidden"
                style={{
                  background:
                    'linear-gradient(0deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.12) 100%), #242edb',
                }}
              >
                {mutation.isPending ? 'Входим...' : 'Войти'}
              </button>

              {/* Divider */}
              <div className="flex items-center gap-2.5">
                <div className="flex-1 h-px bg-[#ebebeb]" />
                <span className="font-inter font-medium text-[16px] text-[#ebebeb]">или</span>
                <div className="flex-1 h-px bg-[#ebebeb]" />
              </div>
            </div>
          </form>

          {/* Register link */}
          <p className="font-inter text-[18px] text-[#6c6c6c] text-center">
            Нет аккаунта?{' '}
            <span className="font-semibold text-[#242edb] underline cursor-pointer hover:text-[#1e27c0]">
              Создать
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
