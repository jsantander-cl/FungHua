import { motion } from 'framer-motion';

function formatClp(amount) {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

export function DishCard({ item }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex h-full flex-col justify-between rounded-lg border border-stone-200/90 bg-white p-4 shadow-sm transition-colors hover:border-[#B8862D]/60"
    >
      <div>
        {item.imageUrl && (
          <div className="mb-3.5 aspect-[4/3] w-full overflow-hidden rounded-md bg-stone-100">
            <img
              src={item.imageUrl}
              alt={item.name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="flex items-start justify-between gap-3">
          <h3 className="font-editorial text-xl font-bold leading-snug text-stone-900">
            {item.name}
          </h3>
          {item.tag && (
            <span className="shrink-0 rounded bg-amber-100/80 px-2 py-0.5 text-[11px] font-semibold text-[#8B1E1E]">
              {item.tag}
            </span>
          )}
        </div>

        {item.description && (
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-stone-600 sm:text-sm">
            {item.description}
          </p>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3">
        <span className="text-[11px] font-medium uppercase tracking-wider text-stone-400">
          Valor carta
        </span>
        <span className="tabular-price text-base font-bold text-[#8B1E1E]">
          {formatClp(item.price)}
        </span>
      </div>
    </motion.article>
  );
}