import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  LockKeyhole,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';

type LoginMode = 'citizen' | 'admin';

const captchaCodes = ['G7K4P', 'M2R8Q', 'T6N3W', 'H9C5L'];

function App() {
  const [mode, setMode] = useState<LoginMode>('citizen');
  const [captchaIndex, setCaptchaIndex] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState('');

  const isAdmin = mode === 'admin';
  const captchaCode = captchaCodes[captchaIndex];

  function switchMode(nextMode: LoginMode) {
    setMode(nextMode);
    setShowPassword(false);
    setNotice('');
  }

  function refreshCaptcha() {
    setCaptchaIndex((currentIndex) => (currentIndex + 1) % captchaCodes.length);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const userId = (form.elements.namedItem('user-id') as HTMLInputElement).value.trim();
    const password = (form.elements.namedItem('password') as HTMLInputElement).value;
    const otp = (form.elements.namedItem('otp') as HTMLInputElement).value;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^(\+91)?\d{10}$/;
    const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;
    const otpPattern = /^\d{6}$/;

    if (!userId) {
      alert('Please enter your User ID or Admin ID.');
      return;
    }
    if (userId.includes('@') && !emailPattern.test(userId)) {
      alert('Please enter a valid email address.');
      return;
    }
    if (/^\+?\d+$/.test(userId) && !phonePattern.test(userId)) {
      alert('Please enter a valid 10-digit Indian mobile number, optionally starting with +91.');
      return;
    }
    if (!passwordPattern.test(password)) {
      alert('Password must be at least 8 characters and include a letter, a number and a symbol.');
      return;
    }
    if (!otpPattern.test(otp)) {
      alert('Please enter the 6-digit OTP.');
      return;
    }

    setNotice('This student project is a user-interface demonstration. No login request was sent.');
  }

  function handleAction(label: string) {
    setNotice(`${label} is shown for demonstration only and is not connected to a live service.`);
  }

  return (
    <div className="min-h-screen bg-[#f4f7f8] text-[#132b42]">
      <a className="skip-link" href="#login-heading">
        Skip to login
      </a>

      <header className="border-b border-[#d9e1e6] bg-white">
        <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-6 px-5 py-5 sm:px-8 lg:py-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <img
              className="h-[68px] w-[68px] object-contain sm:h-[78px] sm:w-[78px]"
              src="/image.png"
              alt="Government of India emblem"
            />
            <div className="border-l border-[#d7dfe4] pl-4 sm:pl-5">
              <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#536879] sm:text-xs">
                Government of India
              </p>
              <h1 className="max-w-[220px] text-base font-bold leading-tight text-[#102a43] sm:max-w-none sm:text-lg">
                Digital Service Access
              </h1>
              <p className="mt-1 text-xs text-[#607486] sm:text-sm">Secure login portal</p>
            </div>
          </div>
          <div className="hidden items-center gap-2 text-right text-xs leading-5 text-[#5d7182] md:flex">
            <ShieldCheck className="text-[#087c48]" size={19} aria-hidden="true" />
            <span>Safe and accessible<br />service access</span>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[600px] justify-center px-5 py-8 sm:px-8 sm:py-10 lg:py-12">
        <section className="login-panel w-full overflow-hidden rounded-lg border border-[#d7e0e5] bg-white shadow-[0_16px_45px_rgba(21,48,70,0.09)]" aria-labelledby="login-heading">
          <div className="border-b border-[#e2e8eb] px-6 pt-6 sm:px-8 sm:pt-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#3b667f]">
              <LockKeyhole size={16} aria-hidden="true" />
              Secure sign in
            </div>
            <h2 id="login-heading" className="mt-3 text-2xl font-bold text-[#102a43]">Access your account</h2>
            <p className="mt-2 text-sm leading-6 text-[#647789]">All fields marked with <span className="font-bold text-[#b5442e]">*</span> are required.</p>

            <div className="mt-6 flex gap-1" role="tablist" aria-label="Select login type">
              <button
                className={`login-tab ${!isAdmin ? 'login-tab-active' : ''}`}
                id="citizen-tab"
                type="button"
                role="tab"
                aria-selected={!isAdmin}
                aria-controls="citizen-panel"
                onClick={() => switchMode('citizen')}
              >
                <span>Citizen / Customer</span>
                <small>For public users</small>
              </button>
              <button
                className={`login-tab ${isAdmin ? 'login-tab-active' : ''}`}
                id="admin-tab"
                type="button"
                role="tab"
                aria-selected={isAdmin}
                aria-controls="admin-panel"
                onClick={() => switchMode('admin')}
              >
                <span>Admin Login</span>
                <small>For authorised staff</small>
              </button>
            </div>
          </div>

          <div className="px-6 py-6 sm:px-8 sm:py-8" id={isAdmin ? 'admin-panel' : 'citizen-panel'} role="tabpanel" aria-labelledby={isAdmin ? 'admin-tab' : 'citizen-tab'}>
            <form onSubmit={handleSubmit} noValidate>
              <div className="space-y-5">
                <div>
                  <label className="field-label" htmlFor="user-id">
                    {isAdmin ? 'Admin ID / Username' : 'User ID / Registered email / Mobile number'} <span aria-hidden="true">*</span>
                  </label>
                  <input className="field-input" id="user-id" name="user-id" type="text" autoComplete="username" placeholder={isAdmin ? 'Enter your admin ID' : 'Enter your user ID, email or mobile number'} required />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between gap-4">
                    <label className="field-label mb-0" htmlFor="password">Password <span aria-hidden="true">*</span></label>
                    <button className="text-xs font-semibold text-[#176c77] underline decoration-[#a6c8c9] underline-offset-4 transition-colors hover:text-[#0d4750]" type="button" onClick={() => handleAction('Password recovery')}>Forgot password?</button>
                  </div>
                  <div className="relative">
                    <input className="field-input pr-12" id="password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" aria-describedby="password-help" required />
                    <button className="icon-button" type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword((visible) => !visible)}>
                      {showPassword ? <EyeOff size={19} aria-hidden="true" /> : <Eye size={19} aria-hidden="true" />}
                    </button>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-[#6b7c89]" id="password-help">Use at least 8 characters with a mix of letters, numbers and symbols.</p>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <label className="field-label mb-0" htmlFor="captcha">Security check <span aria-hidden="true">*</span></label>
                    <button className="captcha-action" type="button" onClick={refreshCaptcha}>
                      <RefreshCw size={15} aria-hidden="true" />
                      <span>Refresh code</span>
                    </button>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
                    <div className="captcha-box" aria-label={`CAPTCHA code ${captchaCode.split('').join(' ')}`}>
                      <span aria-hidden="true">{captchaCode}</span>
                    </div>
                    <input className="field-input sm:flex-1" id="captcha" name="captcha" type="text" inputMode="text" autoComplete="off" placeholder="Enter the code shown" required />
                  </div>
                </div>

                <div>
                  <label className="field-label" htmlFor="otp">One-time password (OTP) <span aria-hidden="true">*</span></label>
                  <input className="field-input" id="otp" name="otp" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="Enter the 6-digit OTP" aria-describedby="otp-help" required />
                  <p className="mt-2 text-xs leading-5 text-[#6b7c89]" id="otp-help">For this demonstration, no OTP will be sent to your device.</p>
                </div>
              </div>

              {notice && (
                <div className="notice mt-5" role="status">
                  <Check size={17} aria-hidden="true" />
                  <span>{notice}</span>
                </div>
              )}

              <button className="primary-button mt-6 w-full" type="submit">
                Sign in securely
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </form>

            {!isAdmin && (
              <div className="mt-6 border-t border-[#e4e9ec] pt-5 text-center text-sm text-[#5f7180]">
                New to the service?{' '}
                <button className="font-bold text-[#176c77] underline decoration-[#a6c8c9] underline-offset-4 hover:text-[#0d4750]" type="button" onClick={() => handleAction('New user registration')}>Register as a new user</button>
              </div>
            )}
          </div>
        </section>
      </main>

    </div>
  );
}

export default App;
