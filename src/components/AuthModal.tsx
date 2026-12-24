
import { useState, type FormEvent } from 'react';
import {
  X,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  LogIn,
} from 'lucide-react';
import { supabase } from '../lib/supabase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin?: (user: { name: string; email: string }) => void;
}

export function AuthModal({
  isOpen,
  onClose,
  onLogin,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const cleanEmail = email.trim().toLowerCase();

    if (mode === 'register' && name.trim().length < 2) {
      setError('يرجى إدخال اسم صحيح');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('يرجى إدخال بريد إلكتروني صحيح');
      return;
    }

    if (password.length < 8) {
      setError('كلمة المرور يجب أن تتكون من 8 أحرف على الأقل');
      return;
    }

    setLoading(true);

    try {
      if (mode === 'register') {
        const { data, error: authError } =
          await supabase.auth.signUp({
            email: cleanEmail,
            password,
            options: {
              data: {
                full_name: name.trim(),
              },
            },
          });

        if (authError) throw authError;

        if (data.session && data.user) {
          onLogin?.({
            name: name.trim(),
            email: cleanEmail,
          });

          setSuccess('تم إنشاء حسابك وتسجيل دخولك بنجاح!');
          setTimeout(onClose, 1200);
        } else {
          setSuccess(
            'تم إنشاء حسابك. تحقق من بريدك الإلكتروني واضغط رابط التأكيد لتفعيل الحساب.'
          );
        }
      } else {
        const { data, error: authError } =
          await supabase.auth.signInWithPassword({
            email: cleanEmail,
            password,
          });

        if (authError) throw authError;

        if (data.user) {
          const userName =
            data.user.user_metadata?.full_name || cleanEmail;

          onLogin?.({
            name: userName,
            email: cleanEmail,
          });

          setSuccess('تم تسجيل الدخول بنجاح!');

          setTimeout(onClose, 1000);
        }
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : '';

      if (message.toLowerCase().includes('invalid login credentials')) {
        setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
      } else if (
        message.toLowerCase().includes('user already registered')
      ) {
        setError('هذا البريد الإلكتروني مسجل بالفعل');
      } else if (
        message.toLowerCase().includes('email not confirmed')
      ) {
        setError('يرجى تأكيد بريدك الإلكتروني أولاً');
      } else if (
        message.toLowerCase().includes('password')
      ) {
        setError('كلمة المرور غير مقبولة. تأكد من أنها 8 أحرف على الأقل');
      } else {
        setError('حدث خطأ أثناء العملية. يرجى المحاولة مرة أخرى.');
      }

      console.error('Authentication error:', err);
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (nextMode: 'login' | 'register') => {
    setMode(nextMode);
    setError('');
    setSuccess('');
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      dir="rtl"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute left-4 top-4 z-10 rounded-full bg-gray-100 p-2 text-gray-600 transition hover:bg-gray-200"
          aria-label="إغلاق"
        >
          <X size={20} />
        </button>

        <div className="bg-gradient-to-br from-emerald-700 to-teal-600 px-6 pb-8 pt-10 text-center text-white">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
            {mode === 'login' ? (
              <LogIn size={32} />
            ) : (
              <UserPlus size={32} />
            )}
          </div>

          <h2 className="text-2xl font-extrabold">
            {mode === 'login'
              ? 'مرحباً بعودتك!'
              : 'أنشئ حسابك الآن'}
          </h2>

          <p className="mt-2 text-sm text-emerald-50">
            {mode === 'login'
              ? 'سجل الدخول لمواصلة التسوق والبيع'
              : 'انضم إلى مجتمع شري وبيع'}
          </p>
        </div>

        <div className="p-6">
          <div className="mb-6 grid grid-cols-2 rounded-xl bg-gray-100 p-1">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`rounded-lg py-3 text-sm font-bold transition ${
                mode === 'login'
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-gray-500'
              }`}
            >
              تسجيل الدخول
            </button>

            <button
              type="button"
              onClick={() => switchMode('register')}
              className={`rounded-lg py-3 text-sm font-bold transition ${
                mode === 'register'
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-gray-500'
              }`}
            >
              حساب جديد
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="mb-2 block text-sm font-bold text-gray-700">
                  الاسم الكامل
                </label>

                <div className="relative">
                  <User
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                    size={19}
                  />

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="أدخل اسمك الكامل"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pr-12 pl-4 outline-none transition focus:border-emerald-500 focus:bg-white"
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-bold text-gray-700">
                البريد الإلكتروني
              </label>

              <div className="relative">
                <Mail
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={19}
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pr-12 pl-4 outline-none transition focus:border-emerald-500 focus:bg-white"
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-gray-700">
                كلمة المرور
              </label>

              <div className="relative">
                <Lock
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={19}
                />

                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="8 أحرف على الأقل"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pr-12 pl-12 outline-none transition focus:border-emerald-500 focus:bg-white"
                  required
                  minLength={8}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  aria-label="إظهار كلمة المرور"
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 p-3 text-center text-sm text-red-700">
                {error}
              </p>
            )}

            {success && (
              <p className="rounded-xl bg-emerald-50 p-3 text-center text-sm text-emerald-800">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-emerald-600 py-4 font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? 'يرجى الانتظار...'
                : mode === 'login'
                  ? 'تسجيل الدخول'
                  : 'إنشاء الحساب'}
            </button>
          </form>

          <p className="mt-6 text-center text-xs leading-6 text-gray-400">
            بالمتابعة، فإنك توافق على شروط الاستخدام وسياسة الخصوصية الخاصة بتطبيق شري وبيع.
          </p>
        </div>
      </div>
    </div>
  );
}
