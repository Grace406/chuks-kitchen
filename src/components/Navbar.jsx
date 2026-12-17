import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import menuIcon from '../assets/icons/Menu-icon.svg';
import { useApp } from '../context/AppContext';

export default function Navbar({ onExploreClick, onHomeClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef(null);
  const { itemCount, setIsCartOpen, user, signOut } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!accountMenuOpen) return;

    const handleClickOutside = (e) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target)) {
        setAccountMenuOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setAccountMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [accountMenuOpen]);

  const handleOpenCart = () => {
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
    setIsCartOpen(true);
  };

  const handleExplore = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
    if (onExploreClick) {
      onExploreClick();
    } else {
      navigate('/home');
    }
  };

  const handleHome = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
    if (onHomeClick) {
      onHomeClick();
    } else {
      navigate('/home');
    }
  };

  const handleSignOut = () => {
    signOut();
    setAccountMenuOpen(false);
    setMobileMenuOpen(false);
  };

  const greeting = user
    ? user.firstName
      ? `Hi, ${user.firstName}`
      : 'Welcome back'
    : 'Hi, Guest';
  const avatarInitial = user?.firstName
    ? user.firstName.charAt(0).toUpperCase()
    : !user
      ? 'G'
      : null;

  return (
    <header className="sticky top-0 z-30 bg-white shadow-xs">
      <div className="flex h-12 w-full items-center justify-between px-4 sm:px-5 lg:h-[60px] lg:px-20">
        <Link
          to="/"
          className="shrink-0 font-[family-name:var(--font-brand)] text-2xl font-normal capitalize text-[#FF7A18] lg:text-[32px]"
        >
          chuks kitchen
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex list-none items-center gap-12">
            <li>
              <a
                href="#top"
                onClick={handleHome}
                className="text-base font-medium text-[#1F2937] transition-colors hover:text-[#FF7A18]"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#specials"
                onClick={handleExplore}
                className="text-base font-medium text-[#1F2937] transition-colors hover:text-[#FF7A18]"
              >
                Explore
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={handleOpenCart}
                className="inline-flex items-center gap-1.5 text-base font-medium text-[#1F2937] transition-colors hover:text-[#FF7A18]"
              >
                My Orders
                {itemCount > 0 && (
                  <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-[#FF7A18] px-1.5 py-0.5 text-xs font-semibold text-white">
                    {itemCount}
                  </span>
                )}
              </button>
            </li>
            <li>
              <Link
                to="/sign-in"
                className="text-base font-medium text-[#1F2937] transition-colors hover:text-[#FF7A18]"
              >
                Account
              </Link>
            </li>
          </ul>
        </nav>

        {/* Right controls: Account Dropdown / Login + Mobile Cart & Hamburger */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Mobile Cart pill */}
          <button
            type="button"
            onClick={handleOpenCart}
            aria-label={`Open cart (${itemCount} items)`}
            className="inline-flex items-center gap-1 rounded-full bg-[#FFF3E8] px-2.5 py-1 text-xs font-semibold text-[#FF7A18] lg:hidden"
          >
            <span>Cart</span>
            <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF7A18] px-1 text-[11px] text-white">
              {itemCount}
            </span>
          </button>

          {/* Account / Avatar Dropdown */}
          <div ref={accountMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setAccountMenuOpen((prev) => !prev)}
              aria-expanded={accountMenuOpen}
              aria-haspopup="menu"
              aria-label={`Account menu: ${greeting}`}
              className="flex items-center gap-2 rounded-full border border-gray-200 bg-white py-1 pr-2.5 pl-1 text-sm font-medium text-[#1F2937] transition-colors hover:border-[#FF7A18] lg:py-1 lg:pr-3"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FF7A18] text-xs font-bold text-white">
                {avatarInitial ? (
                  avatarInitial
                ) : (
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                    className="h-4 w-4"
                  >
                    <path d="M10 8a3 3 0 100-6 3 3 0 000 6zM3.465 14.493a1.23 1.23 0 00.41 1.412A9.957 9.957 0 0010 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 00-13.074.003z" />
                  </svg>
                )}
              </span>
              <span className="hidden max-w-[130px] truncate sm:inline">{greeting}</span>
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
                className={`h-4 w-4 text-[#6B7280] transition-transform ${
                  accountMenuOpen ? 'rotate-180' : ''
                }`}
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {accountMenuOpen && (
              <div
                role="menu"
                aria-label="Account options"
                className="absolute right-0 z-40 mt-2 w-52 rounded-xl border border-gray-200 bg-white py-1.5 shadow-lg"
              >
                <div className="border-b border-gray-100 px-3.5 py-2">
                  <p className="text-sm font-semibold text-[#1F2937]">{greeting}</p>
                  {user && (
                    <p className="truncate text-xs text-[#6B7280]">{user.identifier}</p>
                  )}
                </div>

                <button
                  type="button"
                  role="menuitem"
                  onClick={handleOpenCart}
                  className="flex w-full items-center justify-between px-3.5 py-2 text-left text-sm text-[#3B4758] hover:bg-[#FFF8F3] hover:text-[#FF7A18]"
                >
                  <span>My Orders</span>
                  {itemCount > 0 && (
                    <span className="rounded-full bg-[#FFF3E8] px-2 py-0.5 text-xs font-semibold text-[#FF7A18]">
                      {itemCount}
                    </span>
                  )}
                </button>

                {user ? (
                  <>
                    <Link
                      to="/sign-in"
                      role="menuitem"
                      onClick={() => setAccountMenuOpen(false)}
                      className="block px-3.5 py-2 text-sm text-[#3B4758] hover:bg-[#FFF8F3] hover:text-[#FF7A18]"
                    >
                      Switch Account
                    </Link>

                    <div className="my-1 border-t border-gray-100" />

                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleSignOut}
                      className="block w-full px-3.5 py-2 text-left text-sm font-semibold text-red-600 hover:bg-red-50"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <div className="my-1 border-t border-gray-100" />

                    <Link
                      to="/sign-in"
                      role="menuitem"
                      onClick={() => setAccountMenuOpen(false)}
                      className="block px-3.5 py-2 text-sm font-semibold text-[#FF7A18] hover:bg-[#FFF8F3]"
                    >
                      Sign In
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="p-1 lg:hidden"
          >
            <img src={menuIcon} alt="" width="24" height="24" className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-gray-200 bg-white px-5 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-3">
            <li>
              <a
                href="#top"
                onClick={handleHome}
                className="block py-1 text-base font-medium text-[#1F2937]"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#specials"
                onClick={handleExplore}
                className="block py-1 text-base font-medium text-[#1F2937]"
              >
                Explore Menu
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={handleOpenCart}
                className="flex w-full items-center justify-between py-1 text-left text-base font-medium text-[#1F2937]"
              >
                <span>My Orders</span>
                <span className="rounded-full bg-[#FF7A18] px-2 py-0.5 text-xs font-semibold text-white">
                  {itemCount}
                </span>
              </button>
            </li>
            {!user && (
              <li className="border-t border-gray-100 pt-2">
                <Link
                  to="/sign-in"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full rounded-lg bg-[#FF7A18] py-2.5 text-center text-sm font-semibold text-white"
                >
                  Login / Sign In
                </Link>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
