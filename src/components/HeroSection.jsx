import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { MEDIA_ASSETS } from '../assets/mediaAssets';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

export function HeroSection({ siteContent }) {
  const { address, cornerReference } = RESTAURANT_CONFIG.contact;

  return (
    <section className="border-b border-stone-200/80 py-10 sm:py-14 lg:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="space-y-5 lg:col-span-7"
        >
          {siteContent.promoBannerActive && (
            <div className="inline-flex flex-wrap items-center gap-2 rounded-md border border-[#B8862D]/40 bg-amber-50/70 px-3 py-1.5 text-xs text-stone-800">
              <span className="font-bold uppercase tracking-wider text-[#8B1E1E]">
                {siteContent.promoBannerBadge}
              </span>
              <span className="text-stone-400">·</span>
              <span>{siteContent.promoBannerTitle}</span>
            </div>
          )}

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B1E1E]">
            {siteContent.heroEyebrow}
          </p>

          <h1 className="font-editorial text-4xl font-bold leading-[1.08] text-stone-900 sm:text-5xl lg:text-[3.4rem]">
            {siteContent.heroTitle}
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
            {siteContent.heroSubtitle}
          </p>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
            <a
              href="#carta"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#8B1E1E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#681414]"
            >
              <span>Explorar la carta</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#ubicacion"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-800 transition-colors hover:border-stone-400"
            >
              <MapPin className="h-4 w-4 text-[#B8862D]" />
              <span>{address}</span>
            </a>
          </div>

          <p className="text-xs text-stone-500">{cornerReference}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="lg:col-span-5"
        >
          <div className="overflow-hidden rounded-lg border border-stone-200 bg-white p-2 shadow-sm">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-stone-100">
              <img
                src={MEDIA_ASSETS.heroDish}
                alt="Especialidad al wok de Restaurant Fung Hua"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-between px-2 pt-3 pb-1 text-xs text-stone-600">
              <span className="font-semibold text-stone-800">Cocina al wok · Tradición local</span>
              <span className="text-[#8B1E1E] font-medium">Salón y retiro</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}