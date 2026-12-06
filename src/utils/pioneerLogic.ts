export interface CounsellingFormInput {
  studentName: string;
  phone: string;
  programId: string;
  centreId: string;
  notes?: string;
}

export interface CounsellingValidationErrors {
  studentName?: string;
  phone?: string;
  programId?: string;
  centreId?: string;
}

export interface CounsellingSubmission extends CounsellingFormInput {
  id: string;
  submittedAt: string;
}

export interface ScrollAtmosphereState {
  progress: number;
  activeAct: 1 | 2 | 3 | 4;
  isDarkSurface: boolean;
}

const VALID_PROGRAM_IDS = new Set([
  'school-foundation',
  'engineering-jee',
  'defence-skills-online',
]);

const VALID_CENTRE_IDS = new Set([
  'sector-40d',
  'sector-20d',
  'online-classes',
]);

export function sanitizePhoneDigits(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

export function isValidIndianPhone(raw: string): boolean {
  const digits = sanitizePhoneDigits(raw);
  if (digits.length === 10) {
    return /^[6-9]\d{9}$/.test(digits);
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return /^[6-9]\d{9}$/.test(digits.slice(2));
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return /^0\d{10}$/.test(digits);
  }
  return false;
}

export function validateCounsellingForm(
  input: CounsellingFormInput,
): {valid: boolean; errors: CounsellingValidationErrors} {
  const errors: CounsellingValidationErrors = {};
  const trimmedName = input.studentName.trim();

  if (trimmedName.length < 2) {
    errors.studentName = 'Enter the student or parent name (at least 2 characters).';
  }

  if (!isValidIndianPhone(input.phone)) {
    errors.phone = 'Enter a valid 10-digit mobile or Chandigarh landline number.';
  }

  if (!VALID_PROGRAM_IDS.has(input.programId)) {
    errors.programId = 'Select a coaching track.';
  }

  if (!VALID_CENTRE_IDS.has(input.centreId)) {
    errors.centreId = 'Select a Chandigarh centre or online mode.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function cycleIndex(current: number, delta: number, length: number): number {
  if (length <= 0) return 0;
  return (((current + delta) % length) + length) % length;
}

export function computeScrollAtmosphere(
  scrollY: number,
  maxScroll: number,
): ScrollAtmosphereState {
  if (maxScroll <= 0) {
    return {progress: 0, activeAct: 1, isDarkSurface: false};
  }

  const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

  let activeAct: 1 | 2 | 3 | 4 = 1;
  if (progress >= 0.72) {
    activeAct = 4;
  } else if (progress >= 0.48) {
    activeAct = 3;
  } else if (progress >= 0.18) {
    activeAct = 2;
  }

  return {
    progress,
    activeAct,
    isDarkSurface: progress >= 0.14,
  };
}

export function createSubmissionRecord(
  input: CounsellingFormInput,
  now = new Date(),
): CounsellingSubmission {
  return {
    id: `pe-${now.getTime().toString(36)}`,
    studentName: input.studentName.trim(),
    phone: input.phone.trim(),
    programId: input.programId,
    centreId: input.centreId,
    notes: input.notes?.trim() || '',
    submittedAt: now.toISOString(),
  };
}

export type GalleryCategoryFilter = 'all' | 'campus' | 'events' | 'achievers';

export interface FilterableGalleryPhoto {
  id: string;
  category: Exclude<GalleryCategoryFilter, 'all'>;
}

export function filterGalleryPhotos<T extends FilterableGalleryPhoto>(
  photos: readonly T[],
  category: GalleryCategoryFilter,
): T[] {
  if (category === 'all') {
    return [...photos];
  }
  return photos.filter((photo) => photo.category === category);
}

