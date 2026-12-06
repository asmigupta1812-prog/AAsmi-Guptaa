import {ArrowUpRight} from 'lucide-react';
import {PROGRAMS, type ProgramItem} from '../data/pioneerData';
import {ArtifactPreviewCanvas} from '../webgl/ArtifactPreviewCanvas';

interface ProgramsSectionProps {
  onSelectProgram: (program: ProgramItem) => void;
}

export function ProgramsSection({onSelectProgram}: ProgramsSectionProps) {
  return (
    <section
      id="programs"
      className="relative py-24 sm:py-28 text-white bg-gradient-to-b from-[#7F1D1D]/95 via-[#5C0D14]/92 to-[#23070C]/88"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-11">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="font-mono-hud text-xs tracking-wider text-[#FECACA] mb-3">
              02 · Academic Programs
            </p>
            <h2
              className="font-display text-white font-semibold tracking-tight leading-tight"
              style={{
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                textWrap: 'balance',
              }}
            >
              Three structured tracks for school, engineering, and defence.
            </h2>
          </div>

          <p className="text-sm text-[#F5E8EA] max-w-sm leading-relaxed">
            Select any crystalline cube below to inspect syllabus depth, target exams, and classroom or online app access.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROGRAMS.map((program) => (
            <article
              key={program.id}
              className="group rounded-xl bg-white text-[#18181B] border border-[#FECACA]/40 hover:border-white transition-colors duration-200 flex flex-col overflow-hidden shadow-md"
            >
              <div className="px-6 pt-5 pb-3 flex items-center justify-between gap-3">
                <span className="font-mono-hud text-xs text-[#52525B] tabular-nums">
                  {program.indexLabel} · {program.established}
                </span>
                <span className="font-mono-hud text-xs text-[#B91C1C] font-medium">
                  {program.rigorTag}
                </span>
              </div>

              <div className="relative h-56 w-full bg-[#1C060A] border-y border-[#B91C1C]/20">
                <ArtifactPreviewCanvas artifact={program.artifact} size="card" />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#18181B] mb-2">
                    {program.title}
                  </h3>
                  <p className="font-mono-hud text-xs text-[#B91C1C] font-medium mb-3">
                    {program.subtitle}
                  </p>
                  <p className="text-sm text-[#52525B] leading-relaxed">
                    {program.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E4E4E7] flex items-center justify-between gap-3">
                  <span className="font-mono-hud text-xs text-[#52525B] truncate">
                    {program.subjects.join(' · ')}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectProgram(program)}
                    aria-label={`Explore ${program.title}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#B91C1C] hover:bg-[#991B1B] text-white font-mono-hud text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                  >
                    <span>Click to explore</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
