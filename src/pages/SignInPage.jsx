import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import signinHeroDesktop from '../assets/img/signin-hero-desktop.webp';
import mailIcon from '../assets/icons/mail-icon.svg';
import lockIcon from '../assets/icons/lock-icon.svg';
import viewIcon from '../assets/icons/view-icon.svg';
import googleIcon from '../assets/icons/google-icon.svg';
import facebookIcon from '../assets/icons/facebook-icon.svg';
import Footer from '../components/Footer';
import { useApp } from '../context/AppContext';

const TRANSPARENT_PIXEL =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

function isValidEmailOrPhone(value) {
  const trimmed = value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneDigits = trimmed.replace(/[\s\-()+]/g, '');
  const phoneRegex = /^\d{7,15}$/;
  return emailRegex.test(trimmed) || phoneRegex.test(phoneDigits);
}

export default function SignInPage() {
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [infoNotice, setInfoNotice] = useState('');

  const { signIn, checkoutPendingSignIn, setCheckoutPendingSignIn, setIsCartOpen } = useApp();
  const navigate = useNavigate();

  const completeAuth = (identifier, name = '') => {
    signIn(identifier, name);
    if (checkoutPendingSignIn) {
      setCheckoutPendingSignIn(false);
      setIsCartOpen(true);
    }
    navigate('/home');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (mode === 'signup' && fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    if (!isValidEmailOrPhone(contact)) {
      nextErrors.contact = 'Enter a valid email address or phone number.';
    }

    if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    completeAuth(contact.trim(), fullName.trim());
  };

  const handleSocialDemo = (provider) => {
    setInfoNotice(
      `${provider} sign-in is simulated in this frontend demo. Signing you in as ${provider} Guest...`
    );
    completeAuth(`${provider.toLowerCase()}@guest.chukskitchen.demo`, `${provider} Guest`);
  };

  const toggleMode = () => {
    setMode((prev) => (prev === 'signin' ? 'signup' : 'signin'));
    setErrors({});
    setInfoNotice('');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F0F0F0] lg:bg-white lg:py-10">
      <div className="w-full max-w-[400px] overflow-hidden bg-white lg:w-[960px] lg:max-w-none lg:shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
        <main className="flex flex-col lg:min-h-[560px] lg:w-full lg:flex-row">
          {/* Desktop Hero Left */}
          <section className="relative hidden lg:block lg:w-1/2 lg:shrink-0">
            <picture className="block h-full w-full">
              <source media="(min-width: 1024px)" srcSet={signinHeroDesktop} />
              <img
                src={TRANSPARENT_PIXEL}
                alt="Traditional Nigerian feast"
                fetchPriority="high"
                loading="eager"
                decoding="async"
                width="800"
                height="1138"
                className="block h-full w-full object-cover"
              />
            </picture>
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FF7A18]/65 px-8 py-10 text-center">
              <h2 className="mb-3 text-5xl font-bold text-white">Chuks Kitchen</h2>
              <p className="text-2xl font-medium leading-[1.6] text-white">
                Your journey to delicious, authentic Nigerian meals starts here. Sign up or log in
                to order your favorites today!
              </p>
            </div>
          </section>

          {/* Form Right */}
          <div className="flex w-full flex-col justify-center bg-white p-[30px] lg:w-1/2 lg:px-12 lg:py-[60px]">
            <Link
              to="/"
              className="text-center font-[family-name:var(--font-brand)] text-[40px] font-normal leading-10 capitalize text-[#FF7A18]"
            >
              chuks kitchen
            </Link>

            <h1 className="mb-4 text-center text-2xl font-bold leading-10 capitalize text-[#1F2937] lg:text-xl">
              {mode === 'signin' ? 'Login your account' : 'Create your account'}
            </h1>

            {checkoutPendingSignIn && (
              <div className="mb-4 rounded-lg border border-[#FFD6B8] bg-[#FFF8F3] px-3 py-2 text-xs text-[#3B4758]">
                Sign in or create an account to continue to checkout with your cart items.
              </div>
            )}

            {infoNotice && (
              <div
                role="status"
                className="mb-4 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs text-[#1E88E5]"
              >
                {infoNotice}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              {mode === 'signup' && (
                <div className="mb-3">
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium leading-5 text-[#3B4758]"
                  >
                    Full name
                  </label>
                  <div className="mt-2 flex items-center rounded-lg border border-[#BDBDBD] bg-white px-3.5 py-2.5 focus-within:border-[#FF7A18]">
                    <input
                      id="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Chinedu Okafor"
                      className="w-full border-none text-base text-[#3B4758] outline-none placeholder:text-gray-400"
                    />
                  </div>
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                  )}
                </div>
              )}

              <div className="mb-3">
                <label
                  htmlFor="contact"
                  className="block text-sm font-medium leading-5 text-[#3B4758]"
                >
                  Email or phone number
                </label>
                <div className="mt-2 flex items-center rounded-lg border border-[#BDBDBD] bg-white px-3.5 py-2.5 focus-within:border-[#FF7A18]">
                  <img src={mailIcon} alt="" width="18" height="18" className="mr-2.5 h-4 w-4" />
                  <input
                    id="contact"
                    name="emailOrPhone"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="name@gmail.com"
                    autoComplete="username"
                    className="w-full border-none text-base text-[#3B4758] outline-none placeholder:text-gray-400"
                  />
                </div>
                {errors.contact && <p className="mt-1 text-xs text-red-600">{errors.contact}</p>}
              </div>

              <div className="mb-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium leading-5 text-[#3B4758]"
                >
                  Password
                </label>
                <div className="mt-2 flex items-center rounded-lg border border-[#BDBDBD] bg-white px-3.5 py-2.5 focus-within:border-[#FF7A18]">
                  <img src={lockIcon} alt="" width="18" height="18" className="h-4 w-4" />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="******"
                    autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                    className="mx-2.5 w-full border-none text-base text-[#3B4758] outline-none placeholder:text-gray-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="shrink-0 p-0.5 opacity-75 hover:opacity-100"
                  >
                    <img src={viewIcon} alt="" width="18" height="18" className="h-4 w-4" />
                  </button>
                </div>
                {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
              </div>

              {mode === 'signin' && (
                <div className="mb-3.5 flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      setInfoNotice(
                        'Demo preview: password recovery is simulated. Enter any valid email/phone and a 6+ character password.'
                      )
                    }
                    className="text-xs font-normal leading-4 capitalize text-[#1E88E5] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              <button
                type="submit"
                className="mt-1 flex w-full items-center justify-center rounded-lg bg-[#FF7A18] py-3.5 text-base font-semibold capitalize text-white transition-colors hover:bg-[#e56a0e]"
              >
                {mode === 'signin' ? 'Continue' : 'Create Account'}
              </button>
            </form>

            <p className="my-3 text-center text-xs font-normal text-[#1F2937]">Or continue with</p>

            <button
              type="button"
              onClick={() => handleSocialDemo('Google')}
              className="flex w-full items-center justify-center rounded-lg border border-[#BDBDBD] p-2.5 font-[family-name:var(--font-roboto)] text-sm font-normal capitalize text-[#3B4758] transition-colors hover:bg-gray-50"
            >
              <img src={googleIcon} alt="" width="18" height="18" className="mr-2.5 h-4 w-4" />
              Continue with Google
            </button>

            <button
              type="button"
              onClick={() => handleSocialDemo('Facebook')}
              className="my-4 flex w-full items-center justify-center rounded-lg border border-[#BDBDBD] p-2.5 font-[family-name:var(--font-roboto)] text-sm font-normal capitalize text-[#3B4758] transition-colors hover:bg-gray-50"
            >
              <img src={facebookIcon} alt="" width="18" height="18" className="mr-2.5 h-4 w-4" />
              Continue with Facebook
            </button>

            <p className="flex items-center justify-center text-xs font-normal text-[#616161]">
              {mode === 'signin' ? "Don't have an account?" : 'Already have an account?'}
              <button
                type="button"
                onClick={toggleMode}
                className="ml-1 font-medium text-[#1C7FF9] hover:underline"
              >
                {mode === 'signin' ? 'Create an account' : 'Sign in'}
              </button>
            </p>

            <div className="mt-4 text-center">
              <Link to="/home" className="text-xs text-[#6B7280] underline hover:text-[#1F2937]">
                Continue browsing menu as guest
              </Link>
            </div>
          </div>
        </main>

        <Footer variant="compact" />
      </div>
    </div>
  );
}
