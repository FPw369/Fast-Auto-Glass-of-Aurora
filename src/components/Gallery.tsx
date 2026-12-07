import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Images, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GALLERY_GROUPS, type GalleryCategory, type GalleryJobGroup } from '../data/business';

const CATEGORIES: GalleryCategory[] = ['all', 'cars', 'trucks', 'mobile'];

export function Gallery() {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [activeGroup, setActiveGroup] = useState<GalleryJobGroup | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  const filteredGroups =
    activeCategory === 'all'
      ? GALLERY_GROUPS
      : GALLERY_GROUPS.filter((group) => group.category === activeCategory);

  const totalPhotosCount = filteredGroups.reduce((sum, g) => sum + g.photos.length, 0);

  useEffect(() => {
    if (!activeGroup) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveGroup(null);
      } else if (e.key === 'ArrowRight') {
        setPhotoIndex((prev) => (prev + 1) % activeGroup.photos.length);
      } else if (e.key === 'ArrowLeft') {
        setPhotoIndex(
          (prev) => (prev - 1 + activeGroup.photos.length) % activeGroup.photos.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeGroup]);

  const handleCategoryChange = (cat: GalleryCategory) => {
    setActiveCategory(cat);
    setActiveGroup(null);
  };

  const openGroup = (group: GalleryJobGroup, startIdx = 0) => {
    setActiveGroup(group);
    setPhotoIndex(startIdx);
  };

  return (
    <section id="gallery" className="bg-white py-16 sm:py-22 border-y border-slate-200/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Filter Pills */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700">
                {t.gallery.eyebrow}
              </p>
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-800 border border-blue-100">
                {totalPhotosCount} {t.gallery.photosWord}
              </span>
            </div>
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

        {/* Grouped Job Cards Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGroups.map((group) => {
            const copy = group[lang];
            const cover = group.photos[0];
            const previewPhotos = group.photos.slice(0, 4);
            const extraCount = group.photos.length - previewPhotos.length;

            return (
              <article
                key={group.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              >
                {/* Cover Image Button */}
                <button
                  type="button"
                  onClick={() => openGroup(group, 0)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer"
                  aria-label={`${t.gallery.viewAlbum}: ${copy.title}`}
                >
                  <img
                    src={cover.src}
                    alt={copy.title}
                    loading="lazy"
                    style={{ objectPosition: group.coverPosition ?? 'center center' }}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  {/* Photo Count Pill */}
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-slate-950/75 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                    <Images className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                    <span>
                      {group.photos.length} {t.gallery.photosWord}
                    </span>
                  </span>

                  {/* Expand Icon */}
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/65 text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>

                  {/* Bottom Tag + Title Overlay */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent p-4 pt-12">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-sky-200 backdrop-blur-sm">
                        {copy.tag}
                      </span>
                      <span className="text-[11px] font-medium text-slate-300">
                        {copy.date}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold text-white sm:text-base">
                      {copy.title}
                    </h3>
                  </div>
                </button>

                {/* Neat Job Details + Mini Grouped Thumbnail Strip */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <p className="text-xs leading-relaxed text-slate-600 line-clamp-2">
                    {copy.caption}
                  </p>

                  <div className="mt-3.5 flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-1.5">
                      {previewPhotos.map((photo, idx) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => openGroup(group, idx)}
                          className="relative h-10 w-10 overflow-hidden rounded-lg border border-slate-200 bg-slate-100 transition hover:ring-2 hover:ring-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer"
                          aria-label={`${copy.title} (${idx + 1}/${group.photos.length})`}
                        >
                          <img
                            src={photo.src}
                            alt=""
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                      {extraCount > 0 && (
                        <button
                          type="button"
                          onClick={() => openGroup(group, 4)}
                          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-xs font-extrabold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
                          aria-label={`${t.gallery.viewAlbum}: +${extraCount}`}
                        >
                          +{extraCount}
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => openGroup(group, 0)}
                      className="text-xs font-bold text-blue-700 hover:text-blue-900 whitespace-nowrap cursor-pointer"
                    >
                      {t.gallery.viewAlbum} →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Grouped Job Lightbox Modal */}
      {activeGroup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/92 p-3 sm:p-5 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={activeGroup[lang].title}
          onClick={() => setActiveGroup(null)}
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white sm:px-5">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="rounded-full bg-blue-600/30 px-2.5 py-0.5 text-xs font-semibold text-sky-300 shrink-0">
                  {activeGroup[lang].tag}
                </span>
                <p className="truncate text-sm font-bold sm:text-base">
                  {activeGroup[lang].title}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-semibold text-slate-300">
                  {photoIndex + 1} / {activeGroup.photos.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveGroup(null)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                  aria-label={t.gallery.close}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Main Photo Stage */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black p-2">
              <img
                src={activeGroup.photos[photoIndex].src}
                alt={`${activeGroup[lang].title} — ${photoIndex + 1}`}
                className="max-h-[58vh] w-auto object-contain"
              />

              {activeGroup.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setPhotoIndex(
                        (photoIndex - 1 + activeGroup.photos.length) %
                          activeGroup.photos.length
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
                      setPhotoIndex((photoIndex + 1) % activeGroup.photos.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/75 text-white hover:bg-slate-900 cursor-pointer"
                    aria-label={t.gallery.next}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption + Thumbnail Strip */}
            <div className="border-t border-white/10 bg-slate-950/70 px-4 py-3 sm:px-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                <p>{activeGroup[lang].caption}</p>
                <span className="text-slate-400 font-medium">{activeGroup[lang].date}</span>
              </div>

              {activeGroup.photos.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {activeGroup.photos.map((photo, idx) => {
                    const isCurrent = idx === photoIndex;
                    return (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setPhotoIndex(idx)}
                        className={`h-14 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition cursor-pointer ${
                          isCurrent
                            ? 'border-sky-400 ring-2 ring-sky-400/40 opacity-100'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                        aria-label={`${activeGroup[lang].title} ${idx + 1}`}
                      >
                        <img
                          src={photo.src}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
