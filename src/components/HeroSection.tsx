import {ArrowDownRight, Volume2, VolumeX} from 'lucide-react';
import {INSTITUTE_INFO, INSTITUTE_MEDIA} from '../data/pioneerData';
import {ResilientPhoto} from './ResilientPhoto';

interface HeroSectionProps {
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onExplorePrograms: () => void;
  onVisitCentres: () => void;
  onOpenGallery: () => void;
}

export function HeroSection({
  audioEnabled,
  onToggleAudio,
  onExplorePrograms,
  onVisitCentres,
  onOpenGallery,
}: HeroSectionProps) {
  return (
    <section
      id="overview"
      className="relative min-h-[92vh] pt-24 pb-12 flex flex-col justify-between"
    >
      <div className="max-w-[1200px] w-full mx-auto px-5 sm:px-8 lg:px-11 my-auto py-8">
        <div className="max-w-[600px] rounded-xl bg-white/94 border border-[#B91C1C]/20 p-6 sm:p-9 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5 pb-4 border-b border-[#B91C1C]/12">
            <ResilientPhoto
              src={INSTITUTE_MEDIA.logoUrl}
              alt={INSTITUTE_MEDIA.logoAlt}
              loading="eager"
              className="h-8 sm:h-9 w-auto object-contain"
            />
            <span className="font-mono-hud text-xs tracking-wider text-[#B91C1C] font-medium">
              Chandigarh · Est. {INSTITUTE_INFO.establishedYear}
            </span>
          </div>

          <h1
            className="font-display text-[#18181B] font-semibold tracking-tight leading-[1.06] mb-5"
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.45rem)',
              textWrap: 'balance',
            }}
          >
            Academic rigor built from first principles.
          </h1>

          <p className="text-[#3F3F46] text-base leading-relaxed mb-6 max-w-[54ch]">
            {INSTITUTE_INFO.manifestoText}
          </p>

          <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-3 p-2.5 rounded-lg bg-[#FEF2F2]/80 border border-[#FECACA]/70">
              <ResilientPhoto
                src={INSTITUTE_MEDIA.directorUrl}
                alt={INSTITUTE_MEDIA.directorAlt}
                loading="eager"
                className="w-12 h-14 rounded-md object-cover object-top shrink-0 bg-white"
              />
              <div className="min-w-0">
                <p className="font-display text-xs font-semibold text-[#18181B] truncate">
                  Mr. L.K. Gupta
                </p>
                <p className="font-mono-hud text-[11px] text-[#991B1B] mt-0.5">
                  Founder &amp; Director
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenGallery}
              className="flex items-center gap-3 p-2.5 rounded-lg bg-[#FEF2F2]/80 hover:bg-[#FEE2E2]/80 border border-[#FECACA]/70 text-left transition-colors duration-150 cursor-pointer"
            >
              <ResilientPhoto
                src={INSTITUTE_MEDIA.classroomHeroUrl}
                alt={INSTITUTE_MEDIA.classroomHeroAlt}
                loading="eager"
                className="w-16 h-14 rounded-md object-cover shrink-0"
              />
              <div className="min-w-0">
                <p className="font-display text-xs font-semibold text-[#18181B] truncate">
                  Real Campus Photos
                </p>
                <p className="font-mono-hud text-[11px] text-[#B91C1C] mt-0.5 truncate">
                  Centres &amp; Batches →
                </p>
              </div>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExplorePrograms}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#B91C1C] text-white font-mono-hud text-xs font-semibold hover:bg-[#991B1B] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
            >
              <span>Explore Programs</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onVisitCentres}
              className="inline-flex items-center px-4 py-3 rounded-md border border-[#B91C1C]/35 text-[#991B1B] font-mono-hud text-xs font-medium hover:bg-[#FEF2F2] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              Sector 40-D &amp; 20-D Centres
            </button>
          </div>

          <div className="mt-7 pt-5 border-t border-[#B91C1C]/15 grid grid-cols-3 gap-3 sm:gap-4 text-left">
            <div>
              <p className="font-mono-hud text-[11px] sm:text-xs text-[#71717A]">Boards</p>
              <p className="text-xs sm:text-sm font-semibold text-[#18181B] mt-0.5 tabular-nums whitespace-nowrap">
                Classes 7–12
              </p>
            </div>
            <div>
              <p className="font-mono-hud text-[11px] sm:text-xs text-[#71717A]">Subjects</p>
              <p className="text-xs sm:text-sm font-semibold text-[#18181B] mt-0.5 whitespace-nowrap">
                Math · Sci · Eng
              </p>
            </div>
            <div>
              <p className="font-mono-hud text-[11px] sm:text-xs text-[#71717A]">Entrances</p>
              <p className="text-xs sm:text-sm font-semibold text-[#18181B] mt-0.5 whitespace-nowrap">
                JEE · NDA · NTSE
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom HUD Strip */}
      <div className="max-w-[1200px] w-full mx-auto px-5 sm:px-8 lg:px-11 flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono-hud text-xs text-[#18181B] bg-white/90 border border-[#B91C1C]/15 px-3 py-1.5 rounded">
          {INSTITUTE_INFO.scrollCue}
        </p>

        <div className="flex items-center gap-3">
          <a
            href={INSTITUTE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-hud text-xs text-[#991B1B] bg-white/90 border border-[#B91C1C]/15 hover:bg-white px-3 py-2 rounded transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Instagram
          </a>
          <button
            type="button"
            onClick={onToggleAudio}
            aria-pressed={audioEnabled}
            className="inline-flex items-center gap-2 font-mono-hud text-xs text-[#18181B] bg-white/90 border border-[#B91C1C]/15 hover:bg-white px-3 py-2 rounded transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            {audioEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#B91C1C]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#71717A]" />
            )}
            <span>Sound: {audioEnabled ? 'On' : 'Off'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
