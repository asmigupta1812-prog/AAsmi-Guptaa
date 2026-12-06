import {Check, X} from 'lucide-react';
import {useEffect} from 'react';
import type {ProgramItem} from '../data/pioneerData';
import {ArtifactPreviewCanvas} from '../webgl/ArtifactPreviewCanvas';

interface ProgramDetailModalProps {
  program: ProgramItem | null;
  onClose: () => void;
  onBookProgram: (programId: string) => void;
}

export function ProgramDetailModal({
  program,
  onClose,
  onBookProgram,
}: ProgramDetailModalProps) {
  useEffect(() => {
    if (!program) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-detail-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A060A]/90"
    >
      <div className="w-full max-w-[980px] rounded-xl bg-white border border-[#B91C1C]/30 text-[#18181B] overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-4 border-b border-[#E4E4E7] flex items-center justify-between gap-4 bg-[#FEF2F2]">
          <div className="font-mono-hud text-xs text-[#991B1B] font-medium">
            {program.indexLabel} · {program.established} · {program.rigorTag}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close program detail"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#B91C1C]/30 text-xs font-mono-hud text-[#991B1B] hover:bg-[#FEE2E2] transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>Close</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-5 bg-[#1A060A] min-h-[260px] md:min-h-[380px] border-b md:border-b-0 md:border-r border-[#B91C1C]/20 flex flex-col justify-between p-4">
            <div className="flex-1 min-h-[220px]">
              <ArtifactPreviewCanvas artifact={program.artifact} size="detail" />
            </div>
            <p className="font-mono-hud text-xs text-[#FCA5A5] text-center pt-2">
              Interactive 3D Track Model · Move pointer to tilt
            </p>
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <h2
                id="program-detail-heading"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#18181B] mb-2"
              >
                {program.title}
              </h2>
              <p className="font-mono-hud text-xs text-[#B91C1C] font-medium mb-4">
                {program.subtitle}
              </p>
              <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed mb-6">
                {program.summary}
              </p>

              <h3 className="font-mono-hud text-xs uppercase tracking-wider text-[#71717A] mb-3">
                Curriculum Highlights
              </h3>
              <ul className="space-y-2.5 mb-6">
                {program.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#27272A]">
                    <Check className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E4E4E7] text-xs">
                <div>
                  <span className="font-mono-hud text-[#71717A] block mb-1">Subjects</span>
                  <span className="text-[#18181B] font-semibold">
                    {program.subjects.join(' · ')}
                  </span>
                </div>
                <div>
                  <span className="font-mono-hud text-[#71717A] block mb-1">Delivery</span>
                  <span className="text-[#18181B] font-semibold">{program.format}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onBookProgram(program.id)}
                className="px-5 py-3 rounded-md bg-[#B91C1C] text-white hover:bg-[#991B1B] font-mono-hud text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Book Counselling for This Track
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-3 rounded-md border border-[#D4D4D8] text-[#18181B] hover:bg-[#F4F4F5] font-mono-hud text-xs transition-colors cursor-pointer"
              >
                Back to Programs
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
