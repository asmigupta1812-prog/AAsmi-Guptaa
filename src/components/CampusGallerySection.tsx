import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {PIONEER_GALLERY, type GalleryPhoto} from '../data/pioneerData';
import {
  cycleIndex,
  filterGalleryPhotos,
  type GalleryCategoryFilter,
} from '../utils/pioneerLogic';
import {ResilientPhoto} from './ResilientPhoto';

const GALLERY_TABS: {id: GalleryCategoryFilter; label: string}[] = [
  {id: 'all', label: 'All Photos'},
  {id: 'campus', label: 'Classrooms & Centres'},
  {id: 'events', label: 'Seminars & Awards'},
  {id: 'achievers', label: 'Top Achievers'},
];

export function CampusGallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategoryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(
    () => filterGalleryPhotos(PIONEER_GALLERY, activeFilter),
    [activeFilter],
  );

  const activePhoto: GalleryPhoto | null =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : cycleIndex(prev, 1, visiblePhotos.length),
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : cycleIndex(prev, -1, visiblePhotos.length),
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const handleFilterChange = (category: GalleryCategoryFilter) => {
    setActiveFilter(category);
    setLightboxIndex(null);
  };

  return (
    <section
      id="gallery"
      className="relative py-24 sm:py-28 bg-white text-[#18181B] border-y border-[#B91C1C]/15"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-11">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="font-mono-hud text-xs tracking-wider text-[#B91C1C] font-medium mb-3">
              04 · Real Campus &amp; Achievers Gallery
            </p>
            <h2
              className="font-display text-[#18181B] font-semibold tracking-tight leading-tight"
              style={{
                fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)',
                textWrap: 'balance',
              }}
            >
              Inside Pioneer Education Chandigarh—classrooms, workshops, and achievers.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter Pioneer Education photos"
            className="flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 rounded-lg bg-[#FEF2F2] border border-[#FECACA] shrink-0"
          >
            {GALLERY_TABS.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`px-3 py-2 rounded-md font-mono-hud text-xs transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-[#B91C1C] text-white font-semibold'
                      : 'text-[#7F1D1D] hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="gallery-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {visiblePhotos.map((photo, index) => {
            const isHeroSpan = activeFilter === 'all' && index === 0;
            return (
              <article
                key={photo.id}
                className={`group rounded-xl bg-white border border-[#E4E4E7] hover:border-[#B91C1C]/45 overflow-hidden flex flex-col transition-colors duration-200 shadow-sm ${
                  isHeroSpan ? 'sm:col-span-2 lg:row-span-2' : ''
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#FEF2F2] ${
                    isHeroSpan ? 'aspect-[4/3] lg:h-full lg:min-h-[340px]' : 'aspect-[4/3]'
                  }`}
                >
                  <ResilientPhoto
                    src={photo.src}
                    alt={photo.alt}
                    loading={index < 4 ? 'eager' : 'lazy'}
                    fallbackLabel={photo.title}
                    className={`w-full h-full object-cover ${
                      photo.objectPosition ?? 'object-center'
                    } transition-transform duration-300 group-hover:scale-[1.03]`}
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`Inspect photo: ${photo.title}`}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white/95 text-[#991B1B] border border-[#B91C1C]/25 font-mono-hud text-[11px] font-medium shadow-sm hover:bg-[#B91C1C] hover:text-white transition-colors duration-150 cursor-pointer"
                  >
                    <Expand className="w-3 h-3" />
                    <span>View</span>
                  </button>
                </div>

                <div className="px-4 py-3.5 border-t border-[#F4F4F5] bg-white">
                  <h3 className="font-display text-sm sm:text-base font-semibold text-[#18181B] leading-snug">
                    {photo.title}
                  </h3>
                  <p className="font-mono-hud text-[11px] text-[#52525B] mt-1 truncate">
                    {photo.subtitle}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A060A]/90"
        >
          <div className="w-full max-w-[920px] rounded-xl bg-white border border-[#B91C1C]/30 overflow-hidden shadow-2xl">
            <div className="px-5 py-3.5 border-b border-[#E4E4E7] flex items-center justify-between gap-4 bg-[#FEF2F2]">
              <p className="font-mono-hud text-xs text-[#991B1B] font-medium truncate">
                {activePhoto.title} · {activePhoto.subtitle}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo preview"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#B91C1C]/30 text-xs font-mono-hud text-[#991B1B] hover:bg-[#FEE2E2] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
                <span>Close</span>
              </button>
            </div>

            <div className="bg-[#18070A] flex items-center justify-center max-h-[68vh] overflow-hidden">
              <ResilientPhoto
                src={activePhoto.src}
                alt={activePhoto.alt}
                loading="eager"
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="px-5 py-4 flex items-center justify-between gap-4 bg-white">
              <div>
                <h3
                  id="gallery-lightbox-title"
                  className="font-display text-lg font-semibold text-[#18181B]"
                >
                  {activePhoto.title}
                </h3>
                <p className="text-xs text-[#52525B] mt-0.5">{activePhoto.alt}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? 0 : cycleIndex(prev, -1, visiblePhotos.length),
                    )
                  }
                  aria-label="Previous photo"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#B91C1C]/35 text-[#991B1B] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? 0 : cycleIndex(prev, 1, visiblePhotos.length),
                    )
                  }
                  aria-label="Next photo"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#B91C1C]/35 text-[#991B1B] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
