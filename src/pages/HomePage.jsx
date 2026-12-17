import { useMemo, useRef, useState } from 'react';
import heroDesktop from '../assets/img/hero-desktop.webp';
import heroDesktop960 from '../assets/img/hero-desktop-960.webp';
import heroMobile from '../assets/img/hero-mobile.webp';
import promotionImg from '../assets/img/promotion-img.webp';
import searchIcon from '../assets/icons/search-icon.svg';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CategoryCard from '../components/CategoryCard';
import FoodCard from '../components/FoodCard';
import { CATEGORIES, MENU_ITEMS } from '../data/menu';
import { useApp } from '../context/AppContext';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [showAllSpecials, setShowAllSpecials] = useState(false);

  const specialsRef = useRef(null);

  const { cartItems, addToCart, updateQuantity, setIsCartOpen } = useApp();

  const scrollToSpecials = () => {
    specialsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory((prev) => (prev === categoryId ? null : categoryId));
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory(null);
  };

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        !selectedCategory || item.categories.includes(selectedCategory);
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const activeCategoryName = useMemo(() => {
    if (!selectedCategory) return null;
    return CATEGORIES.find((cat) => cat.id === selectedCategory)?.name ?? null;
  }, [selectedCategory]);

  const isFiltering = Boolean(searchQuery.trim() || selectedCategory);

  const getCartQuantity = (id) =>
    cartItems.find((item) => item.id === id)?.quantity ?? 0;

  return (
    <div id="top" className="min-h-screen w-full bg-[#F0F0F0]">
      <div className="mx-auto flex min-h-screen w-full max-w-[440px] flex-col bg-[#F3F4F6] sm:max-w-[720px] md:max-w-[840px] lg:max-w-none">
        <Navbar onExploreClick={scrollToSpecials} onHomeClick={scrollToTop} />

        <main className="flex-1">
          {/* Hero Section (LCP — eager + high priority) */}
          <section className="relative flex min-h-[400px] w-full flex-col justify-center overflow-hidden lg:h-[560px]">
            <picture className="block h-full w-full">
              <source
                media="(min-width: 1024px)"
                srcSet={`${heroDesktop960} 960w, ${heroDesktop} 1440w`}
                sizes="100vw"
              />
              <img
                src={heroMobile}
                alt="Table spread with Nigerian dishes including jollof rice, grilled meat and soups"
                fetchPriority="high"
                loading="eager"
                decoding="async"
                width="390"
                height="764"
                className="block h-[400px] w-full object-cover brightness-70 lg:h-[560px]"
              />
            </picture>

            <div className="absolute inset-0 flex flex-col justify-center px-5 lg:w-1/2 lg:px-20">
              <h1 className="mb-2.5 text-[32px] font-bold leading-10 text-white lg:text-5xl lg:leading-[56px]">
                The Heart of Nigerian Home Cooking
              </h1>
              <p className="py-2.5 text-base font-medium leading-6 text-white lg:text-lg">
                Handcrafted with passion, delivered with care.
              </p>
              <div>
                <button
                  type="button"
                  onClick={scrollToSpecials}
                  className="mt-2 rounded-[10px] bg-[#FF7A18] px-5 py-4 text-base font-semibold leading-6 text-white transition-colors hover:bg-[#e56a0e]"
                >
                  Discover what&apos;s new
                </button>
              </div>
            </div>
          </section>

          {/* Search Bar */}
          <div className="relative z-10 mx-auto -mt-5 flex w-[90%] items-center gap-2.5 rounded-lg bg-white px-4 py-2 shadow-[0_4px_16px_rgba(0,0,0,0.12)] lg:-mt-6 lg:w-1/2">
            <img
              src={searchIcon}
              alt=""
              width="18"
              height="18"
              className="h-[18px] w-[18px] shrink-0"
            />
            <input
              type="search"
              name="search-box"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="What are you craving for today?"
              aria-label="Search for a dish"
              className="w-full border-none bg-transparent py-1 text-base text-[#1F2937] outline-none placeholder:text-[#9CA3AF]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="rounded px-1.5 py-0.5 text-xs font-medium text-[#6B7280] hover:bg-gray-100 hover:text-[#1F2937]"
              >
                Clear
              </button>
            )}
          </div>

          {/* Popular Categories */}
          <section className="flex flex-col items-center gap-5 px-4 py-6 lg:px-10 lg:py-12">
            <h2 className="mt-6 text-center text-2xl font-semibold text-[#1F2937] lg:mt-4 lg:text-[28px]">
              Popular Categories
            </h2>

            <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {CATEGORIES.map((category) => {
                const hiddenOnMobile = !category.mobileVisible && !showAllCategories;
                return (
                  <CategoryCard
                    key={category.id}
                    category={category}
                    isSelected={selectedCategory === category.id}
                    onSelect={handleCategorySelect}
                    className={hiddenOnMobile ? 'hidden lg:flex' : 'flex'}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowAllCategories((prev) => !prev)}
              className="text-center text-base font-normal text-[#1E88E5] hover:underline lg:hidden"
            >
              {showAllCategories ? 'Show Fewer Categories' : 'View All Categories'}
            </button>
          </section>

          {/* Chef's Specials */}
          <section
            id="specials"
            ref={specialsRef}
            className="flex scroll-mt-16 flex-col gap-5 px-4 py-12 lg:px-10 lg:py-6"
          >
            <div className="flex flex-col items-center gap-2">
              <h2 className="mt-2 text-center text-2xl font-semibold leading-8 text-[#1F2937] lg:text-[28px]">
                Chef&apos;s Specials
              </h2>

              {isFiltering && (
                <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-[#3B4758]">
                  <span>
                    Showing {filteredItems.length}{' '}
                    {filteredItems.length === 1 ? 'dish' : 'dishes'}
                    {activeCategoryName ? ` in ${activeCategoryName}` : ''}
                    {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}
                  </span>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="font-semibold text-[#FF7A18] hover:underline"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>

            {filteredItems.length === 0 ? (
              <div className="rounded-2xl bg-white p-8 text-center shadow-xs">
                <p className="text-base font-medium text-[#1F2937]">
                  No dishes matched your search.
                </p>
                <p className="mt-1 text-sm text-[#6B7280]">
                  Try searching for Jollof, Tilapia, Egusi, BBQ, or Sweet Treats.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 rounded-[10px] bg-[#FF7A18] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#e56a0e]"
                >
                  Show all specials
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {filteredItems.map((item) => {
                  const hiddenOnMobile =
                    !isFiltering && !item.mobileVisible && !showAllSpecials;
                  return (
                    <FoodCard
                      key={item.id}
                      item={item}
                      cartQuantity={getCartQuantity(item.id)}
                      onAddToCart={addToCart}
                      onUpdateQuantity={updateQuantity}
                      className={hiddenOnMobile ? 'hidden lg:flex' : 'flex'}
                    />
                  );
                })}
              </div>
            )}

            {!isFiltering && (
              <button
                type="button"
                onClick={() => setShowAllSpecials((prev) => !prev)}
                className="text-center text-base font-normal text-[#1E88E5] hover:underline lg:hidden"
              >
                {showAllSpecials ? 'Show Fewer Specials' : 'View All Specials'}
              </button>
            )}
          </section>

          {/* Promotion Banner */}
          <section className="relative mt-12 w-full lg:mt-16">
            <img
              src={promotionImg}
              alt="Beans and plantain meal"
              loading="lazy"
              decoding="async"
              width="1440"
              height="500"
              className="block h-[400px] w-full object-cover brightness-60 lg:h-[500px]"
            />

            <div className="absolute inset-0 flex flex-col justify-center gap-3 px-7 py-14 lg:w-[55%] lg:gap-4 lg:px-[60px]">
              <h2 className="text-[32px] font-bold leading-10 text-white lg:text-5xl lg:leading-[52px]">
                Introducing Our New Menu Additions!
              </h2>
              <p className="text-xl font-semibold leading-7 text-white lg:text-2xl lg:leading-[34px]">
                Explore exciting new dishes, crafted with the freshest ingredients and authentic
                Nigerian flavors. Limited time offer!
              </p>
              <button
                type="button"
                onClick={scrollToSpecials}
                className="self-start rounded-[10px] bg-[#FF7A18] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#e56a0e]"
              >
                Discover what&apos;s new
              </button>
            </div>
          </section>
        </main>

        <Footer onOpenCart={() => setIsCartOpen(true)} />
      </div>
    </div>
  );
}
