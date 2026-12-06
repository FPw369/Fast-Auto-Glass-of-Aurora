import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GALLERY_ITEMS, type GalleryCategory } from '../data/business';

const CATEGORIES: GalleryCategory[] = ['all', 'cars', 'trucks', 'mobile'];

export function Gallery() {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const handleCategoryChange = (cat: GalleryCategory) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <section id="gallery" className="bg-white py-16 sm:py-22 border-y border-slate-200/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Filter Pills */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700">
              {t.gallery.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.gallery.title}
            </h2>
            <p className="mt-3 text-base text-slate-600">{t.gallery.subtitle}</p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label={t.gallery.eyebrow}
          >
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(cat)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition cursor-pointer ${
                    isSelected
                      ? 'bg-blue-700 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {t.gallery.filters[cat]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Photo Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => {
            const copy = item[lang];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 text-left shadow-sm transition hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer"
                aria-label={`${t.gallery.viewPhoto}: ${copy.title}`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={item.src}
                    alt={copy.title}
                    loading="lazy"
                    style={{ objectPosition: item.objectPosition ?? 'center center' }}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Subtle bottom gradient caption */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent p-4 pt-12">
                  <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-sky-200 backdrop-blur-sm">
                    {copy.tag}
                  </span>
                  <h3 className="mt-1.5 text-sm font-bold text-white sm:text-base">
                    {copy.title}
                  </h3>
                </div>

                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/60 text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem[lang].title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white sm:px-5">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="rounded-full bg-blue-600/30 px-2.5 py-0.5 text-xs font-semibold text-sky-300 shrink-0">
                  {activeItem[lang].tag}
                </span>
                <p className="truncate text-sm font-bold sm:text-base">
                  {activeItem[lang].title}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-medium text-slate-400">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                  aria-label={t.gallery.close}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div className="relative flex max-h-[70vh] items-center justify-center bg-black">
              <img
                src={activeItem.src}
                alt={activeItem[lang].title}
                className="max-h-[70vh] w-auto object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/75 text-white hover:bg-slate-900 cursor-pointer"
                    aria-label={t.gallery.previous}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/75 text-white hover:bg-slate-900 cursor-pointer"
                    aria-label={t.gallery.next}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Bar */}
            <div className="px-5 py-4 text-sm text-slate-300">
              {activeItem[lang].caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
