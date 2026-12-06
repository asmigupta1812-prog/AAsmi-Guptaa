import {Check, Copy, ExternalLink, MapPin, Phone} from 'lucide-react';
import {useEffect, useState} from 'react';
import {
  CHANDIGARH_CENTRES,
  INSTITUTE_INFO,
  INSTITUTE_MEDIA,
  PROGRAMS,
} from '../data/pioneerData';
import {
  createSubmissionRecord,
  validateCounsellingForm,
  type CounsellingSubmission,
  type CounsellingValidationErrors,
} from '../utils/pioneerLogic';
import {ResilientPhoto} from './ResilientPhoto';

interface CentresSectionProps {
  preselectedProgramId: string;
}

const STORAGE_KEY = 'pioneer_counselling_inquiries';

export function CentresSection({preselectedProgramId}: CentresSectionProps) {
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [programId, setProgramId] = useState(preselectedProgramId || 'school-foundation');
  const [centreId, setCentreId] = useState('sector-40d');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<CounsellingValidationErrors>({});
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const [submissions, setSubmissions] = useState<CounsellingSubmission[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CounsellingSubmission[]) : [];
    } catch {
      return [];
    }
  });
  const [justSubmitted, setJustSubmitted] = useState<CounsellingSubmission | null>(null);

  useEffect(() => {
    if (preselectedProgramId) {
      setProgramId(preselectedProgramId);
    }
  }, [preselectedProgramId]);

  const handleCopyPhone = async (num: string) => {
    try {
      await navigator.clipboard.writeText(num);
      setCopiedPhone(num);
      setTimeout(() => setCopiedPhone(null), 1800);
    } catch {
      setCopiedPhone(num);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCounsellingForm({
      studentName,
      phone,
      programId,
      centreId,
      notes,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const record = createSubmissionRecord({
      studentName,
      phone,
      programId,
      centreId,
      notes,
    });
    const nextList = [record, ...submissions].slice(0, 5);
    setSubmissions(nextList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // ignore storage quota errors
    }
    setJustSubmitted(record);
    setStudentName('');
    setPhone('');
    setNotes('');
  };

  const getProgramLabel = (id: string) =>
    PROGRAMS.find((p) => p.id === id)?.title ?? id;

  const getCentreLabel = (id: string) => {
    if (id === 'online-classes') return 'Online Classes & App Access';
    return CHANDIGARH_CENTRES.find((c) => c.id === id)?.name ?? id;
  };

  return (
    <section id="centres" className="relative py-24 text-white bg-[#7F1D1D]/92">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-11">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono-hud text-xs tracking-wider text-[#FECACA] mb-3">
            05 · Chandigarh Centres &amp; Counselling
          </p>
          <h2
            className="font-display text-white font-semibold tracking-tight leading-tight"
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              textWrap: 'balance',
            }}
          >
            Visit our Sector 40-D or Sector 20-D branches, or connect directly.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Branches & Direct Contact Column */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="rounded-xl bg-white text-[#18181B] border border-[#FECACA]/45 overflow-hidden shadow-sm">
              <div className="aspect-[16/10] w-full bg-[#FEF2F2] overflow-hidden">
                <ResilientPhoto
                  src={INSTITUTE_MEDIA.centreBannerUrl}
                  alt={INSTITUTE_MEDIA.centreBannerAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="px-5 py-3 border-t border-[#E4E4E7] flex items-center justify-between gap-2">
                <p className="font-mono-hud text-xs text-[#991B1B] font-medium">
                  Pioneer Education Chandigarh Centre · Sector 40-D &amp; 20-D
                </p>
              </div>
            </div>

            {CHANDIGARH_CENTRES.map((centre) => (
              <div
                key={centre.id}
                className="rounded-xl bg-white text-[#18181B] border border-[#FECACA]/45 p-6 shadow-sm"
              >
                <p className="font-mono-hud text-xs text-[#B91C1C] font-medium mb-2">
                  {centre.sectorLabel}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#18181B] mb-2">
                  {centre.name}
                </h3>
                <p className="flex items-start gap-2 text-sm text-[#3F3F46] mb-2">
                  <MapPin className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                  <span>
                    {centre.address}, {centre.city}
                  </span>
                </p>
                <p className="font-mono-hud text-xs text-[#52525B]">
                  {centre.timings} · Primary Desk: {centre.primaryPhone}
                </p>
              </div>
            ))}

            <div className="rounded-xl bg-white text-[#18181B] border border-[#FECACA]/45 p-6 shadow-sm">
              <p className="font-mono-hud text-xs text-[#71717A] mb-3">
                Direct Phone / WhatsApp &amp; Social
              </p>
              <div className="space-y-2.5 mb-5">
                {INSTITUTE_INFO.phones.map((num) => (
                  <div
                    key={num}
                    className="flex items-center justify-between gap-3 py-1.5 border-b border-[#E4E4E7] last:border-b-0"
                  >
                    <a
                      href={`tel:${num.replace(/[^+\d]/g, '')}`}
                      className="inline-flex items-center gap-2 font-mono-hud text-sm text-[#18181B] hover:text-[#B91C1C] transition-colors tabular-nums font-medium"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#B91C1C]" />
                      <span>{num}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyPhone(num)}
                      aria-label={`Copy phone number ${num}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-mono-hud text-[#52525B] hover:text-[#991B1B] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                    >
                      {copiedPhone === num ? (
                        <>
                          <Check className="w-3 h-3 text-[#B91C1C]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={INSTITUTE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#B91C1C] hover:bg-[#991B1B] text-white font-mono-hud text-xs font-semibold transition-colors"
                >
                  <span>WhatsApp Counselling</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={INSTITUTE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-[#B91C1C]/35 hover:bg-[#FEF2F2] text-[#991B1B] font-mono-hud text-xs font-medium transition-colors"
                >
                  <span>@pioneereducation</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Counselling Inquiry Form Column */}
          <div
            id="counselling-form"
            className="lg:col-span-6 rounded-xl bg-white text-[#18181B] border border-[#FECACA]/45 p-6 sm:p-8 flex flex-col justify-between shadow-sm"
          >
            <div>
              <p className="font-mono-hud text-xs text-[#B91C1C] font-medium mb-2">
                Admission &amp; Demo Class Inquiry
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#18181B] mb-2">
                Schedule a counselling session
              </h3>
              <p className="text-sm text-[#52525B] mb-6">
                Request batch schedules, fee details, or a demo session with L.K. Gupta&apos;s faculty team in Chandigarh or online.
              </p>

              {justSubmitted && (
                <div
                  role="status"
                  className="mb-6 rounded-lg bg-[#FEF2F2] border border-[#B91C1C]/35 p-4 text-sm"
                >
                  <p className="font-semibold text-[#991B1B] mb-1">
                    Inquiry recorded for {justSubmitted.studentName}
                  </p>
                  <p className="text-xs text-[#3F3F46] font-mono-hud">
                    Track: {getProgramLabel(justSubmitted.programId)} · Centre:{' '}
                    {getCentreLabel(justSubmitted.centreId)} · Phone: {justSubmitted.phone}
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="student-name"
                    className="block font-mono-hud text-xs text-[#27272A] font-medium mb-1.5"
                  >
                    Student or Parent Name
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g., Aarav Sharma"
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#FAFAFA] border border-[#D4D4D8] text-[#18181B] placeholder-[#A1A1AA] text-sm focus:outline-none focus:border-[#B91C1C]"
                  />
                  {errors.studentName && (
                    <p role="alert" className="mt-1.5 text-xs text-[#B91C1C] font-medium">
                      {errors.studentName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="student-phone"
                    className="block font-mono-hud text-xs text-[#27272A] font-medium mb-1.5"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="student-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98155 00000"
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#FAFAFA] border border-[#D4D4D8] text-[#18181B] placeholder-[#A1A1AA] text-sm focus:outline-none focus:border-[#B91C1C]"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs text-[#B91C1C] font-medium">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="program-select"
                      className="block font-mono-hud text-xs text-[#27272A] font-medium mb-1.5"
                    >
                      Coaching Track
                    </label>
                    <select
                      id="program-select"
                      value={programId}
                      onChange={(e) => setProgramId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#FAFAFA] border border-[#D4D4D8] text-[#18181B] text-sm focus:outline-none focus:border-[#B91C1C]"
                    >
                      {PROGRAMS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="centre-select"
                      className="block font-mono-hud text-xs text-[#27272A] font-medium mb-1.5"
                    >
                      Preferred Centre
                    </label>
                    <select
                      id="centre-select"
                      value={centreId}
                      onChange={(e) => setCentreId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#FAFAFA] border border-[#D4D4D8] text-[#18181B] text-sm focus:outline-none focus:border-[#B91C1C]"
                    >
                      <option value="sector-40d">Sector 40-D (SCO 320)</option>
                      <option value="sector-20d">Sector 20-D (SCO 18)</option>
                      <option value="online-classes">Online Classes &amp; App</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="student-notes"
                    className="block font-mono-hud text-xs text-[#27272A] font-medium mb-1.5"
                  >
                    Current Class / Exam Goal (Optional)
                  </label>
                  <input
                    id="student-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Class 11 CBSE · JEE Main & Advanced"
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#FAFAFA] border border-[#D4D4D8] text-[#18181B] placeholder-[#A1A1AA] text-sm focus:outline-none focus:border-[#B91C1C]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-5 rounded-md bg-[#B91C1C] text-white hover:bg-[#991B1B] font-mono-hud text-xs font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                >
                  Submit Counselling Request
                </button>
              </form>
            </div>

            {submissions.length > 0 && (
              <div className="mt-6 pt-5 border-t border-[#E4E4E7]">
                <p className="font-mono-hud text-xs text-[#71717A] mb-2">
                  Saved Inquiries ({submissions.length})
                </p>
                <ul className="space-y-1.5">
                  {submissions.map((item) => (
                    <li
                      key={item.id}
                      className="text-xs font-mono-hud text-[#18181B] flex items-center justify-between gap-2"
                    >
                      <span className="truncate">
                        {item.studentName} · {getProgramLabel(item.programId)}
                      </span>
                      <span className="text-[#B91C1C] shrink-0">
                        {getCentreLabel(item.centreId)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
