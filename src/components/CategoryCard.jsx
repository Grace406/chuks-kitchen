export default function CategoryCard({ category, isSelected, onSelect, className = '' }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(category.id)}
      aria-pressed={isSelected}
      className={`group flex w-full flex-col overflow-hidden rounded-[14px] bg-white p-1.5 text-left shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-all hover:shadow-md ${
        isSelected ? 'ring-2 ring-[#FF7A18]' : ''
      } ${className}`}
    >
      <div className="h-[200px] w-full overflow-hidden rounded-[10px] lg:h-[220px]">
        <img
          src={category.image}
          srcSet={category.srcSet}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          alt={category.alt}
          loading="lazy"
          decoding="async"
          width="400"
          height="230"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <p
        className={`w-full py-3.5 text-center text-sm font-medium leading-5 ${
          isSelected ? 'font-semibold text-[#FF7A18]' : 'text-[#1F2937]'
        }`}
      >
        {category.name}
      </p>
    </button>
  );
}
