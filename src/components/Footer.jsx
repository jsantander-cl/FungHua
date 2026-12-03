import { MessageCircle, Lock } from 'lucide-react';
import { MEDIA_ASSETS } from '../assets/mediaAssets';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

export function Footer({ onOpenAdmin }) {
  const { brand, contact, schedule } = RESTAURANT_CONFIG;
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    `Hola ${brand.fullName}, quisiera consultar por la carta y disponibilidad.`
  )}`;

  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          <div className="space-y-3 md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#8B1E1E] p-1.5">
                <img
                  src={MEDIA_ASSETS.logo}
                  alt={`${brand.fullName} ${brand.city}`}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-editorial text-xl font-bold text-stone-900">
                  {brand.fullName}
                </p>
                <p className="text-xs text-stone-500">
                  {brand.chineseTitle} · {brand.city}
                </p>
              </div>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-stone-600 sm:text-sm">
              {brand.tagline}
            </p>
          </div>

          <div className="space-y-2 text-xs text-stone-600 sm:text-sm md:col-span-4">
            <p className="font-semibold uppercase tracking-wider text-stone-900">
              Atención
            </p>
            <p>{contact.address}</p>
            <ul className="space-y-1 text-xs text-stone-500">
              {schedule.map((row) => (
                <li key={row.id}>
                  <span className="font-medium text-stone-700">{row.days}:</span> {row.hours}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2.5 md:col-span-3 md:items-end">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#8B1E1E] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#681414] md:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Consultar por WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-stone-300 bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-stone-800 transition-colors hover:border-[#8B1E1E] hover:text-[#8B1E1E] md:w-auto"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Administración</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-stone-100 pt-6 text-center text-xs text-stone-500 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {brand.fullName}. Todos los derechos reservados.
          </p>
          <p>Antofagasta, Chile</p>
        </div>
      </div>
    </footer>
  );
}