import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeScrollAtmosphere,
  createSubmissionRecord,
  cycleIndex,
  filterGalleryPhotos,
  isValidIndianPhone,
  validateCounsellingForm,
} from './pioneerLogic';

test('validates Indian mobile and landline phone numbers accurately', () => {
  assert.equal(isValidIndianPhone('+91 98155 27721'), true);
  assert.equal(isValidIndianPhone('9872201234'), true);
  assert.equal(isValidIndianPhone('0172-4617721'), true);
  assert.equal(isValidIndianPhone('12345'), false);
  assert.equal(isValidIndianPhone('5123456789'), false);
});

test('validateCounsellingForm rejects incomplete or invalid fields and accepts valid input', () => {
  const invalid = validateCounsellingForm({
    studentName: 'A',
    phone: '999',
    programId: 'unknown',
    centreId: 'invalid',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.studentName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.programId);
  assert.ok(invalid.errors.centreId);

  const valid = validateCounsellingForm({
    studentName: 'Aarav Sharma',
    phone: '+91 98155 12345',
    programId: 'engineering-jee',
    centreId: 'sector-40d',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('cycleIndex wraps cleanly forward and backward', () => {
  assert.equal(cycleIndex(0, 1, 3), 1);
  assert.equal(cycleIndex(2, 1, 3), 0);
  assert.equal(cycleIndex(0, -1, 3), 2);
  assert.equal(cycleIndex(0, 1, 0), 0);
});

test('computeScrollAtmosphere maps scroll progress to acts and dark transition threshold', () => {
  assert.deepEqual(computeScrollAtmosphere(0, 3000), {
    progress: 0,
    activeAct: 1,
    isDarkSurface: false,
  });

  const act2 = computeScrollAtmosphere(750, 3000);
  assert.equal(act2.activeAct, 2);
  assert.equal(act2.isDarkSurface, true);

  const act3 = computeScrollAtmosphere(1600, 3000);
  assert.equal(act3.activeAct, 3);
  assert.equal(act3.isDarkSurface, true);

  const act4 = computeScrollAtmosphere(2400, 3000);
  assert.equal(act4.activeAct, 4);
  assert.equal(act4.isDarkSurface, true);
});

test('createSubmissionRecord trims values and preserves timestamp', () => {
  const fixedDate = new Date('2026-12-06T09:00:00.000Z');
  const record = createSubmissionRecord(
    {
      studentName: '  Rhea Verma  ',
      phone: ' 9872201234 ',
      programId: 'school-foundation',
      centreId: 'sector-20d',
      notes: '  Class 10 CBSE  ',
    },
    fixedDate,
  );
  assert.equal(record.studentName, 'Rhea Verma');
  assert.equal(record.phone, '9872201234');
  assert.equal(record.notes, 'Class 10 CBSE');
  assert.equal(record.submittedAt, '2026-12-06T09:00:00.000Z');
});

test('filterGalleryPhotos returns full list for all and filters accurately by category', () => {
  const sample = [
    {id: 'c1', category: 'campus' as const},
    {id: 'e1', category: 'events' as const},
    {id: 'a1', category: 'achievers' as const},
    {id: 'c2', category: 'campus' as const},
  ];
  assert.equal(filterGalleryPhotos(sample, 'all').length, 4);
  assert.deepEqual(
    filterGalleryPhotos(sample, 'campus').map((p) => p.id),
    ['c1', 'c2'],
  );
  assert.deepEqual(
    filterGalleryPhotos(sample, 'events').map((p) => p.id),
    ['e1'],
  );
  assert.deepEqual(
    filterGalleryPhotos(sample, 'achievers').map((p) => p.id),
    ['a1'],
  );
});

