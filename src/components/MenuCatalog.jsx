import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { DishCard } from './DishCard';

export function MenuCatalog({ categories, items }) {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]?.id || 'ofertas');
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return items.filter((item) => {
      if (!item.available) return false;
      const matchesQuery =
        !normalized ||
        item.name.toLowerCase().includes(normalized) ||
        item.description.toLowerCase().includes(normalized);
      if (normalized) return matchesQuery;
      return item.categoryId === selectedCategory;
    });
  }, [items, selectedCategory, query]);

  const activeCategoryName =
    categories.find((cat) => cat.id === selectedCategory)?.name || 'Carta';

  return (
    <section id="carta" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B1E1E]">
              Carta Actualizada
            </p>
            <h2 className="font-editorial mt-1 text-3xl font-bold text-stone-900 sm:text-4xl">
              {query.trim() ? 'Resultados de búsqueda' : activeCategoryName}
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar plato, arroz, menú..."
              className="w-full rounded-md border border-stone-300 bg-white py-2 pr-3 pl-9 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#8B1E1E] focus:outline-none"
            />
          </div>
        </div>

        <div
          className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
          role="tablist"
          aria-label="Categorías de la carta"
        >
          {categories.map((cat) => {
            const active = !query.trim() && cat.id === selectedCategory;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setQuery('');
                  setSelectedCategory(cat.id);
                }}
                className={`shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'bg-[#8B1E1E] text-white'
                    : 'border border-stone-200 bg-white text-stone-700 hover:border-[#8B1E1E]/50 hover:text-[#8B1E1E]'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {filteredItems.length === 0 ? (
          <div className="mt-8 rounded-lg border border-stone-200 bg-white p-8 text-center">
            <p className="text-sm font-medium text-stone-700">
              No encontramos platos que coincidan con tu búsqueda.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {filteredItems.map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}