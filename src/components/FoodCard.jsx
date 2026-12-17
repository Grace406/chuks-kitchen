import { formatNaira } from '../data/menu';

export default function FoodCard({
  item,
  cartQuantity = 0,
  onAddToCart,
  onUpdateQuantity,
  className = '',
}) {
  return (
    <article
      className={`flex flex-col gap-2 overflow-hidden rounded-[14px] bg-white p-1.5 shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-md ${className}`}
    >
      <div className="h-[200px] w-full overflow-hidden rounded-[10px] lg:h-[175px]">
        <img
          src={item.image}
          srcSet={item.srcSet}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          alt={item.alt}
          loading="lazy"
          decoding="async"
          width="400"
          height="230"
          className="h-full w-full object-cover"
        />
      </div>

      <h3 className="px-4 pt-1 text-xl font-semibold leading-7 text-[#1F2937] lg:text-base lg:leading-[22px]">
        {item.name}
      </h3>

      <p className="px-4 text-sm font-medium leading-6 text-[#1F2937] lg:text-[13px] lg:leading-[18px]">
        {item.description}
      </p>

      <div className="mt-auto flex items-center justify-between px-4 pt-3 pb-5 lg:py-4">
        <span className="text-base font-medium leading-6 text-[#FF7A18]">
          {formatNaira(item.price)}
        </span>

        {cartQuantity > 0 ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.id, -1)}
              aria-label={`Decrease quantity of ${item.name}`}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#FF7A18] text-base font-bold text-[#FF7A18] transition-colors hover:bg-[#FFF3E8]"
            >
              −
            </button>
            <span
              aria-live="polite"
              className="min-w-5 text-center text-sm font-semibold text-[#1F2937]"
            >
              {cartQuantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.id, 1)}
              aria-label={`Increase quantity of ${item.name}`}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF7A18] text-base font-bold text-white transition-colors hover:bg-[#e56a0e]"
            >
              +
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onAddToCart(item)}
            className="rounded-[10px] bg-[#FF7A18] px-5 py-2.5 text-base font-semibold leading-6 text-white transition-colors hover:bg-[#e56a0e] lg:text-sm"
          >
            Add to cart
          </button>
        )}
      </div>
    </article>
  );
}
