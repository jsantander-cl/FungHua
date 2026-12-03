import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { MEDIA_ASSETS } from '../assets/mediaAssets';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

export function AboutAndLocation({ siteContent }) {
  const { contact, schedule, brand } = RESTAURANT_CONFIG;

  return (
    <>
      <section id="nosotros" className="border-t border-stone-200/80 bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="space-y-4 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B1E1E]">
              {brand.fullName} · {brand.chineseTitle}
            </p>
            <h2 className="font-editorial text-3xl font-bold text-stone-900 sm:text-4xl">
              {siteContent.aboutTitle}
            </h2>
            <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
              {siteContent.aboutDescription}
            </p>
            {siteContent.promoBannerActive && (
              <div className="rounded-md border border-stone-200 bg-[#FAF7F2] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#8B1E1E]">
                  {siteContent.promoBannerBadge}
                </p>
                <p className="mt-1 text-sm text-stone-700">{siteContent.promoBannerText}</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-6">
            {MEDIA_ASSETS.gallery.map((img) => (
              <div
                key={img.id}
                className="aspect-[4/3] overflow-hidden rounded-md border border-stone-200 bg-stone-100"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ubicacion" className="border-t border-stone-200/80 py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B1E1E]">
                Visítanos
              </p>
              <h2 className="font-editorial mt-1 text-3xl font-bold text-stone-900">
                Ubicación y Horarios
              </h2>
            </div>

            <div className="space-y-3 rounded-lg border border-stone-200 bg-white p-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8B1E1E]" />
                <div>
                  <p className="font-semibold text-stone-900">{contact.address}</p>
                  <p className="text-xs text-stone-500">{contact.cornerReference}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8B1E1E]" />
                <div className="text-stone-700">
                  <p>Celular / Carta: {contact.phoneDisplay}</p>
                  <p className="text-xs text-stone-500">Fono: {contact.landlineDisplay}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8B1E1E]" />
                <ul className="w-full space-y-1 text-xs text-stone-700 sm:text-sm">
                  {schedule.map((row) => (
                    <li key={row.id} className="flex justify-between gap-2">
                      <span className="font-medium">{row.days}:</span>
                      <span className="text-right text-stone-600">{row.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-800 transition-colors hover:border-[#8B1E1E] hover:text-[#8B1E1E]"
            >
              <span>Instagram {contact.instagramHandle}</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#8B1E1E]" />
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="h-72 overflow-hidden rounded-lg border border-stone-200 bg-white sm:h-80 lg:h-full lg:min-h-[340px]">
              <iframe
                title={`Mapa de ${brand.fullName}`}
                src={contact.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}