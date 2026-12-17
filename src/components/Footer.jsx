import { Link } from 'react-router-dom';
import arrowUpIcon from '../assets/icons/arrow-up.svg';

export default function Footer({ variant = 'full', onOpenCart }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const containerWidth = variant === 'compact' ? 'w-full px-10 py-12' : 'w-full px-20 py-12';

  return (
    <footer className={`relative hidden bg-[#61412C] text-white lg:block ${containerWidth}`}>
      <div className="flex items-start justify-between gap-10">
        <div className="max-w-[220px]">
          <h2 className="mb-2.5 font-[family-name:var(--font-brand)] text-[28px] font-normal text-[#FF7A18]">
            Chuks Kitchen
          </h2>
          <p className="font-[family-name:var(--font-jost)] text-xs leading-relaxed text-white">
            Bringing the authentic flavors of Nigerian home cooking to your table, with passion and
            care.
          </p>
        </div>

        <div>
          <h3 className="mb-3 font-[family-name:var(--font-jost)] text-sm font-semibold text-white">
            Quick Links
          </h3>
          <ul className="flex list-none flex-col gap-2 font-[family-name:var(--font-poppins)] text-xs">
            <li>
              <Link to="/home" className="text-white transition-colors hover:text-[#FF7A18]">
                Home
              </Link>
            </li>
            <li>
              <Link to="/home#specials" className="text-white transition-colors hover:text-[#FF7A18]">
                Explore
              </Link>
            </li>
            <li>
              {onOpenCart ? (
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="text-white transition-colors hover:text-[#FF7A18]"
                >
                  My Order
                </button>
              ) : (
                <Link to="/home" className="text-white transition-colors hover:text-[#FF7A18]">
                  My Order
                </Link>
              )}
            </li>
            <li>
              <Link to="/sign-in" className="text-white transition-colors hover:text-[#FF7A18]">
                Account
              </Link>
            </li>
            <li>
              <a href="#contact" className="text-white transition-colors hover:text-[#FF7A18]">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div id="contact" className="font-[family-name:var(--font-poppins)] text-xs">
          <h3 className="mb-3 font-[family-name:var(--font-jost)] text-sm font-semibold text-white">
            Contact Us
          </h3>
          <p className="mb-1.5">+234 801 234 5678</p>
          <p className="mb-1.5">hello@chukskitchen.com</p>
          <p>123 Taste Blvd, Lagos, Nigeria</p>
        </div>

        <div className="flex flex-col gap-2 font-[family-name:var(--font-poppins)] text-xs">
          <a
            href="#facebook"
            onClick={(e) => e.preventDefault()}
            className="text-white transition-colors hover:text-[#FF7A18]"
          >
            Facebook
          </a>
          <a
            href="#twitter"
            onClick={(e) => e.preventDefault()}
            className="text-white transition-colors hover:text-[#FF7A18]"
          >
            Twitter
          </a>
          <a
            href="#linkedin"
            onClick={(e) => e.preventDefault()}
            className="text-white transition-colors hover:text-[#FF7A18]"
          >
            LinkedIn
          </a>
          <a
            href="#instagram"
            onClick={(e) => e.preventDefault()}
            className="text-white transition-colors hover:text-[#FF7A18]"
          >
            Instagram
          </a>
        </div>
      </div>

      <p className="mt-8 font-[family-name:var(--font-poppins)] text-[11px] text-white/70">
        © 2026 Chuks Kitchen. All rights reserved.
      </p>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="absolute right-6 bottom-6 flex h-9 w-9 items-center justify-center rounded-full bg-[#1C7FF9] transition-colors hover:bg-[#1E88E5]"
      >
        <img src={arrowUpIcon} alt="" width="16" height="16" className="h-4 w-4" />
      </button>
    </footer>
  );
}
