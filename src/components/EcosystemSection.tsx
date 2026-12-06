import {ChevronLeft, ChevronRight} from 'lucide-react';
import {ECOSYSTEM_PILLARS} from '../data/pioneerData';
import {ResilientPhoto} from './ResilientPhoto';

interface EcosystemSectionProps {
  activeIndex: number;
  onStep: (delta: number) => void;
  onSelect: (index: number) => void;
}

export function EcosystemSection({
  activeIndex,
  onStep,
  onSelect,
}: EcosystemSectionProps) {
  const active = ECOSYSTEM_PILLARS[activeIndex] ?? ECOSYSTEM_PILLARS[0];

  return (
    <section
      id="ecosystem"
      className="relative py-28 sm:py-36 text-white"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-11">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 rounded-xl bg-white text-[#18181B] border border-[#FECACA]/45 p-6 sm:p-9 shadow-md">
            <p className="font-mono-hud text-xs tracking-wider text-[#B91C1C] font-medium mb-3">
              03 · Learning Ecosystem
            </p>
            <h2
              className="font-display text-[#18181B] font-semibold tracking-tight leading-tight mb-4"
              style={{
                fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)',
                textWrap: 'balance',
              }}
            >
              {active.title}
            </h2>
            <p className="font-mono-hud text-xs text-[#991B1B] font-medium mb-4">
              {active.indexLabel} · {active.metricLabel} · {active.subtitle}
            </p>
            <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed mb-7">
              {active.description}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#E4E4E7]">
              <div className="flex items-center gap-2" role="tablist" aria-label="Ecosystem pillars">
                {ECOSYSTEM_PILLARS.map((pillar, idx) => (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    onClick={() => onSelect(idx)}
                    className={`px-3 py-1.5 rounded-md font-mono-hud text-xs transition-colors duration-150 cursor-pointer tabular-nums ${
                      idx === activeIndex
                        ? 'bg-[#B91C1C] text-white font-semibold'
                        : 'bg-[#FEF2F2] text-[#991B1B] hover:bg-[#FEE2E2]'
                    }`}
                  >
                    {pillar.indexLabel}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onStep(-1)}
                  aria-label="Previous pillar"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#B91C1C]/35 text-[#991B1B] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onStep(1)}
                  aria-label="Next pillar"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#B91C1C]/35 text-[#991B1B] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4 lg:items-end">
            <div className="w-full max-w-[440px] rounded-xl bg-white border border-[#FECACA]/45 overflow-hidden shadow-md">
              <div className="aspect-[4/3] w-full bg-[#FEF2F2] overflow-hidden">
                <ResilientPhoto
                  src={active.imageUrl}
                  alt={active.imageAlt}
                  loading="eager"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="px-4 py-3 bg-white border-t border-[#E4E4E7] flex items-center justify-between gap-3">
                <p className="font-mono-hud text-xs text-[#18181B] font-medium truncate">
                  {active.imageCaption}
                </p>
                <span className="font-mono-hud text-[11px] text-[#B91C1C] shrink-0">
                  {active.indexLabel} / 03
                </span>
              </div>
            </div>

            <div className="rounded-lg bg-[#1A060A]/85 border border-[#FCA5A5]/35 px-4 py-2.5 text-left lg:text-right pointer-events-none">
              <p className="font-mono-hud text-xs text-white">
                3D Particle Constellation · {active.shape.toUpperCase()} MODE
              </p>
              <p className="font-mono-hud text-xs text-[#FECACA] mt-0.5">
                Use arrows or index tabs to morph geometry
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

