import { useState } from 'react';
import { Link } from 'react-router-dom';
import onboardingHeroDesktop from '../assets/img/onboarding-hero-desktop.webp';
import onboardingHeroMobile from '../assets/img/onboarding-hero-mobile.webp';
import cutleryIcon from '../assets/icons/cutlery.svg';
import truckIcon from '../assets/icons/truck-icon.svg';
import Footer from '../components/Footer';

const VALUE_PROPS = [
  {
    id: 'fresh',
    icon: cutleryIcon,
    label: 'Freshly Prepared',
    alt: 'Cutlery icon',
  },
  {
    id: 'local',
    icon: cutleryIcon,
    label: 'Support Local Business',
    alt: 'Cutlery icon',
  },
  {
    id: 'delivery',
    icon: truckIcon,
    label: 'Fast & Reliable Delivery',
    alt: 'Delivery truck icon',
  },
];

export default function OnboardingPage() {
  const [showAbout, setShowAbout] = useState(false);

  return (
    <div className="flex min-h-screen w-full flex-col bg-white lg:bg-[#F0F0F0]">
      <main className="mx-auto flex w-full max-w-[420px] flex-1 flex-col gap-4 bg-white px-4 py-6 lg:min-h-[640px] lg:max-w-none lg:flex-row lg:gap-0 lg:p-0">
        {/* Hero Image */}
        <section className="flex flex-col lg:relative lg:w-1/2 lg:shrink-0 lg:overflow-hidden">
          <picture className="block w-full lg:absolute lg:inset-0 lg:h-full">
            <source media="(min-width: 1024px)" srcSet={onboardingHeroDesktop} />
            <img
              src={onboardingHeroMobile}
              alt="Authentic Nigerian meal spread from Chuks Kitchen"
              fetchPriority="high"
              loading="eager"
              decoding="async"
              width="640"
              height="291"
              className="mb-2 block aspect-[640/291] w-full rounded-lg object-cover object-center lg:mb-0 lg:aspect-auto lg:h-full lg:rounded-none"
            />
          </picture>
        </section>

        {/* Content Panel */}
        <section className="flex flex-col items-stretch lg:w-1/2 lg:justify-between lg:px-14 lg:py-10">
          <div className="flex items-center justify-end lg:justify-between">
            <span className="hidden font-[family-name:var(--font-brand)] text-[40px] font-normal leading-none capitalize text-[#FF7A18] lg:block">
              chuks kitchen
            </span>
            <Link
              to="/sign-in"
              className="rounded-xl border-2 border-[#1E88E5] bg-white px-6 py-2.5 text-base font-semibold text-[#1E88E5] transition-colors hover:bg-[#1E88E5] hover:text-white"
            >
              Sign In
            </Link>
          </div>

          <div className="my-auto flex flex-col py-4 lg:py-6">
            <article>
              <h3 className="mt-4 block text-center font-[family-name:var(--font-brand)] text-[40px] font-normal leading-10 capitalize text-[#FF7A18] lg:hidden">
                chuks kitchen
              </h3>
              <h1 className="py-3 text-[32px] font-bold leading-10 text-[#1F2937] lg:py-2 lg:text-[36px] lg:leading-[44px]">
                Your Authentic Taste of Nigeria
              </h1>
              <p className="pb-2 text-base font-normal leading-[1.45] text-[#3B4758]">
                Experience homemade flavors delivered fresh to your desk or home. We bring the rich
                culinary heritage of Nigeria right to your doorstep.
              </p>
            </article>

            <div className="mt-2 w-full lg:mt-4 lg:grid lg:grid-cols-2 lg:gap-x-4 lg:gap-y-2">
              {VALUE_PROPS.map((item) => (
                <div
                  key={item.id}
                  className="my-2 flex items-center rounded-lg bg-[#F3F4F6] px-2.5 py-1.5 lg:my-0 lg:gap-2 lg:bg-transparent lg:px-0 lg:py-1"
                >
                  <img
                    src={item.icon}
                    alt={item.alt}
                    width="44"
                    height="44"
                    className="mr-2.5 h-11 w-11 shrink-0 rounded-[13px] lg:mr-0"
                  />
                  <p className="text-base font-medium leading-6 capitalize text-[#1F2937]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex w-full flex-col gap-3 lg:mt-7 lg:gap-3.5">
              <Link
                to="/home"
                className="w-full rounded-[10px] bg-[#FF7A18] py-4 text-center text-base font-semibold leading-6 capitalize text-white transition-colors hover:bg-[#e56a0e]"
              >
                Start Your Order
              </Link>
              <button
                type="button"
                onClick={() => setShowAbout((prev) => !prev)}
                aria-expanded={showAbout}
                className="w-full rounded-[10px] border-2 border-[#1E88E5] bg-white py-4 text-base font-semibold leading-6 capitalize text-[#1E88E5] transition-colors hover:bg-[#F0F7FF]"
              >
                {showAbout ? 'Hide Story' : 'Learn More About Us'}
              </button>
            </div>

            {showAbout && (
              <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-[#FFF8F3] p-4 text-sm leading-relaxed text-[#3B4758]">
                <p className="font-semibold text-[#1F2937]">Welcome to Chuks Kitchen</p>
                <p className="mt-1">
                  From smoky party Jollof rice to rich Egusi soup and sizzling grills, every dish is
                  cooked daily in small batches using traditional Nigerian recipes and fresh local
                  produce in Lagos.
                </p>
              </div>
            )}
          </div>

          <p className="hidden pt-2 text-center text-sm text-[#6B7280] lg:block">
            © 2026 Chuks Kitchen.
            <a
              href="#privacy"
              onClick={(e) => e.preventDefault()}
              className="ml-2 text-[#1E88E5] hover:underline"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              onClick={(e) => e.preventDefault()}
              className="ml-2 text-[#1E88E5] hover:underline"
            >
              Terms of Service
            </a>
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
