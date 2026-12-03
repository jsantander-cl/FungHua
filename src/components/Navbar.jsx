import { Menu, X, Lock, UtensilsCrossed } from 'lucide-react';
import { useState } from 'react';
import { MEDIA_ASSETS } from '../assets/mediaAssets';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

export function Navbar({ onOpenAdmin }) {
  const [open, setOpen] = useState(false);
  const { name, chineseTitle, city } = RESTAURANT_CONFIG.brand;

  const navLinks = [
    { label: 'Carta', href: '#carta' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Ubicación', href: '#ubicacion' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF7F2]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#8B1E1E] p-1.5">
            <img
              src={MEDIA_ASSETS.logo}
              alt={`${name} ${city}`}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <span className="font-editorial block text-lg font-bold tracking-wide text-stone-900">
              {name}
            </span>
            <span className="block text-[11px] font-medium text-stone-500">
              {chineseTitle} · {city}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegación principal">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-stone-700 transition-colors hover:text-[#8B1E1E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-800 transition-colors hover:border-[#8B1E1E] hover:text-[#8B1E1E]"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Panel Admin</span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-stone-200 text-stone-800 md:hidden"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-stone-200 bg-[#FAF7F2] px-4 py-3 md:hidden"
          aria-label="Menú móvil"
        >
          <div className="flex flex-col space-y-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-md px-2 py-2 text-sm font-medium text-stone-800 hover:bg-stone-100"
              >
                <UtensilsCrossed className="h-4 w-4 text-[#8B1E1E]" />
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}