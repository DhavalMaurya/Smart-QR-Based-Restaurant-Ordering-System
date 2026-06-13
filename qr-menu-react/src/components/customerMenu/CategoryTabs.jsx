export default function CategoryTabs({ categories, selectedCategory, onSelectCategory }) {
  return (
    <div className="sticky top-[104px] z-10 bg-theme-bg-light/80 backdrop-blur-sm px-4 py-3 flex gap-2 overflow-x-auto no-scrollbar border-b border-theme-subtle-light shadow-sm">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            selectedCategory === category
              ? "bg-theme-primary text-white font-semibold"
              : "bg-theme-subtle-light hover:bg-theme-primary/20"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
