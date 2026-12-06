export type ProgramArtifactType = 'orbital' | 'truss' | 'compass';

export interface ProgramItem {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  hash: string;
  established: string;
  rigorTag: string;
  artifact: ProgramArtifactType;
  accentColor: string;
  summary: string;
  highlights: string[];
  subjects: string[];
  format: string;
}

export interface EcosystemPillar {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  description: string;
  shape: 'atom' | 'prism' | 'compass';
  metricLabel: string;
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
}

export interface CentreBranch {
  id: string;
  name: string;
  sectorLabel: string;
  address: string;
  city: string;
  timings: string;
  primaryPhone: string;
}

export interface GalleryPhoto {
  id: string;
  category: 'campus' | 'events' | 'achievers';
  title: string;
  subtitle: string;
  src: string;
  alt: string;
  aspectClass: 'aspect-[4/3]' | 'aspect-square';
  objectPosition?: 'object-top' | 'object-center';
}

export const INSTITUTE_MEDIA = {
  logoUrl: './images/pioneer/pioneer-logo.jpg',
  logoAlt: "L.K. Gupta's Pioneer Education official emblem",
  directorUrl: './images/pioneer/lk-gupta-director.png',
  directorAlt: 'Mr. L.K. Gupta, Founder and Director of Pioneer Education Chandigarh',
  centreBannerUrl: './images/pioneer/centre-awards-banner.png',
  centreBannerAlt:
    "Faculty and medalists standing outside L.K. Gupta's Pioneer Education Chandigarh centre showing Sector 40-D and Sector 20-D branches",
  classroomHeroUrl: './images/pioneer/classroom-exam-session.jpg',
  classroomHeroAlt: 'Students taking an assessment in the Pioneer Education Chandigarh classroom',
};

export const INSTITUTE_INFO = {
  name: 'Pioneer Education',
  founder: 'L.K. Gupta',
  establishedYear: 1998,
  city: 'Chandigarh',
  manifestoTitle: 'Institute Manifesto',
  manifestoText:
    'Since 1998, Pioneer Education in Chandigarh—led by L.K. Gupta—has built lasting mastery across Math, Science, and English for school boards, engineering entrances, and defence careers.',
  instagramUrl: 'https://www.instagram.com/pioneereducation/?hl=en',
  phones: ['+91 98155 27721', '+91 98722 01234', '0172-4617721'],
  whatsappHref: 'https://wa.me/919815527721',
  scrollCue: 'Scroll down to discover.',
};

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'school-foundation',
    indexLabel: '01',
    title: 'School & Foundation',
    subtitle: 'Classes 7–12 · CBSE, ICSE, NCERT, Olympiads & NTSE',
    hash: 'school-foundation',
    established: 'Classes 7–12',
    rigorTag: 'Board & Olympiad Track',
    artifact: 'orbital',
    accentColor: '#DC2626',
    summary:
      'Structured classroom and concept-first coaching for Classes 7 to 12 across Math, Science, and English. Curriculum blends thorough CBSE and ICSE board preparation with line-by-line NCERT clarity while building analytical depth early for Science & Math Olympiads and NTSE.',
    highlights: [
      'Complete CBSE & ICSE syllabus coverage with dedicated NCERT mastery',
      'Early analytical problem-solving for Olympiads and NTSE',
      'Weekly concept assessments, doubt clinics, and individual progress tracking',
    ],
    subjects: ['Mathematics', 'Science', 'English'],
    format: 'Sector 40-D & 20-D Offline + Online App',
  },
  {
    id: 'engineering-jee',
    indexLabel: '02',
    title: 'Engineering Entrances',
    subtitle: 'JEE Main & JEE Advanced',
    hash: 'jee-engineering',
    established: 'JEE Track',
    rigorTag: 'Rank-Oriented Coaching',
    artifact: 'truss',
    accentColor: '#B91C1C',
    summary:
      'Intensive preparation for JEE Main and JEE Advanced mentored under L.K. Gupta. Students progress systematically from foundational axioms to multi-concept JEE Advanced problems through timed mock series, derivation drills, and one-on-one error analysis.',
    highlights: [
      'Tiered problem sets engineered for JEE Main speed and JEE Advanced depth',
      'Regular CBT-mode simulated tests with detailed score & accuracy reviews',
      'Small batch mentoring for focused conceptual clearing',
    ],
    subjects: ['Mathematics', 'Physics', 'Chemistry'],
    format: 'Classroom Intensive + Test Portal',
  },
  {
    id: 'defence-skills-online',
    indexLabel: '03',
    title: 'Defence, English & Online',
    subtitle: 'NDA, CDS, SSB Guidance, English Crash Courses & App Access',
    hash: 'defence-online',
    established: 'Hybrid Track',
    rigorTag: 'Officer & Fluency Prep',
    artifact: 'compass',
    accentColor: '#EF4444',
    summary:
      'Focused written and personality preparation for NDA and CDS aspirants alongside structured SSB guidance, rapid-improvement English crash courses, and full access to Pioneer Education online classes and mobile app lectures.',
    highlights: [
      'NDA & CDS written examination coaching paired with SSB interview guidance',
      'Focused English crash courses covering grammar, comprehension, and fluency',
      'Live & recorded online classes with structured app access for flexible revision',
    ],
    subjects: ['NDA / CDS Math', 'SSB Guidance', 'English Fluency'],
    format: 'Classroom + Live Online App Access',
  },
];

export const ECOSYSTEM_PILLARS: EcosystemPillar[] = [
  {
    id: 'legacy-mentorship',
    indexLabel: '01',
    title: 'Mentorship Since 1998',
    subtitle: 'Led by L.K. Gupta · 28+ Years in Chandigarh',
    description:
      'Nearly three decades of direct academic leadership in Chandigarh—combining disciplined classroom instruction with personal faculty accountability.',
    shape: 'atom',
    metricLabel: 'Est. 1998',
    imageUrl: './images/pioneer/lk-gupta-director.png',
    imageAlt: 'Mr. L.K. Gupta, Founder and Director of Pioneer Education',
    imageCaption: 'Mr. L.K. Gupta · Founder & Academic Director',
  },
  {
    id: 'hybrid-app-access',
    indexLabel: '02',
    title: 'Classroom & Online App Access',
    subtitle: 'Two Chandigarh SCO Centres + Live Digital Portal',
    description:
      'Attend physical batches at Sector 40-D or Sector 20-D and revisit every lecture, worksheet, and test review anytime through Pioneer online classes and app access.',
    shape: 'prism',
    metricLabel: 'Hybrid Access',
    imageUrl: './images/pioneer/classroom-exam-session.jpg',
    imageAlt: 'Pioneer Education students solving question booklets in a Chandigarh classroom',
    imageCaption: 'Live Classroom Testing · Chandigarh Centre',
  },
  {
    id: 'tri-track-mastery',
    indexLabel: '03',
    title: 'Boards, JEE & Defence Pathways',
    subtitle: 'Classes 7–12 · JEE Main/Adv · NDA, CDS & SSB',
    description:
      'One cohesive academic ecosystem spanning NCERT school foundations, Olympiads & NTSE, competitive engineering ranks, and defence officer readiness.',
    shape: 'compass',
    metricLabel: '3 Core Tracks',
    imageUrl: './images/pioneer/lk-gupta-auditorium.png',
    imageAlt: 'Mr. L.K. Gupta addressing school students during an academic seminar',
    imageCaption: 'Academic Workshop Led by Mr. L.K. Gupta',
  },
];

export const PIONEER_GALLERY: GalleryPhoto[] = [
  {
    id: 'classroom-assessment',
    category: 'campus',
    title: 'Classroom Test Session',
    subtitle: 'Chandigarh Batch · Printed Test Series',
    src: './images/pioneer/classroom-exam-session.jpg',
    alt: 'Students writing Pioneer Education classroom assessment sheets at wooden desks',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'centre-entrance-students',
    category: 'campus',
    title: 'Centre Exterior & Students',
    subtitle: 'Mr. L.K. Gupta interacting with students outside Pioneer Education',
    src: './images/pioneer/centre-front-students.png',
    alt: "Students gathered outside L.K. Gupta's Pioneer Education signboard in Chandigarh",
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'centre-awards-facade',
    category: 'campus',
    title: 'Sector 40-D & 20-D Centres',
    subtitle: 'Students & faculty under the Chandigarh institute fascia',
    src: './images/pioneer/centre-awards-banner.png',
    alt: 'Students holding awards with Mr. L.K. Gupta in front of Sector 40-D and Sector 20-D centre signboard',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'classroom-focused-study',
    category: 'campus',
    title: 'Focused Classroom Study',
    subtitle: 'Air-conditioned study hall · Concept & numerical drills',
    src: './images/pioneer/classroom-batch-study.png',
    alt: 'Students solving math and science problems inside a Pioneer Education classroom',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'director-auditorium-session',
    category: 'events',
    title: 'Academic Strategy Session',
    subtitle: 'Mr. L.K. Gupta mentoring students in an interactive hall lecture',
    src: './images/pioneer/lk-gupta-auditorium.png',
    alt: 'Mr. L.K. Gupta holding a microphone addressing school students taking notes',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'ramanujan-math-awards',
    category: 'events',
    title: 'Mathematics Quiz & Olympiad Honours',
    subtitle: 'Trophy presentation by Mr. L.K. Gupta & school leadership',
    src: './images/pioneer/ramanujan-quiz-awards.png',
    alt: 'Mr. L.K. Gupta presenting mathematics quiz trophies on stage',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'stage-felicitation',
    category: 'events',
    title: 'Annual Stage Felicitation',
    subtitle: 'Celebrating top performers with faculty & school principals',
    src: './images/pioneer/stage-felicitation.png',
    alt: 'Students and faculty honoured on stage alongside Mr. L.K. Gupta',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'seminar-auditorium',
    category: 'events',
    title: 'Board & Competitive Orientation',
    subtitle: 'Full auditorium guidance workshop for CBSE & entrance aspirants',
    src: './images/pioneer/seminar-hall-session.png',
    alt: 'Students seated in auditorium attending a Pioneer Education career seminar',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'achiever-arshvir',
    category: 'achievers',
    title: 'Arshvir',
    subtitle: 'Pioneer Education Achiever · Chandigarh',
    src: './images/pioneer/achiever-arshvir.jpg',
    alt: 'Pioneer Education student achiever Arshvir in front of the institute wall',
    aspectClass: 'aspect-square',
    objectPosition: 'object-top',
  },
  {
    id: 'achiever-harinder',
    category: 'achievers',
    title: 'Harinder',
    subtitle: 'Pioneer Education Achiever · Chandigarh',
    src: './images/pioneer/achiever-harinder.jpg',
    alt: 'Pioneer Education student achiever Harinder in front of the institute wall',
    aspectClass: 'aspect-square',
    objectPosition: 'object-top',
  },
  {
    id: 'achiever-dhruv-gupta',
    category: 'achievers',
    title: 'Dhruv Gupta',
    subtitle: 'Pioneer Education Achiever · Chandigarh',
    src: './images/pioneer/achiever-dhruv-gupta.jpg',
    alt: 'Pioneer Education student achiever Dhruv Gupta in front of the institute wall',
    aspectClass: 'aspect-square',
    objectPosition: 'object-top',
  },
  {
    id: 'achiever-kanika',
    category: 'achievers',
    title: 'Kanika',
    subtitle: 'Pioneer Education Achiever · Chandigarh',
    src: './images/pioneer/achiever-kanika.jpg',
    alt: 'Pioneer Education student achiever Kanika in front of the institute wall',
    aspectClass: 'aspect-square',
    objectPosition: 'object-top',
  },
  {
    id: 'achiever-manya',
    category: 'achievers',
    title: 'Manya',
    subtitle: 'Pioneer Education Achiever · Chandigarh',
    src: './images/pioneer/achiever-manya.jpg',
    alt: 'Pioneer Education student achiever Manya in front of the institute wall',
    aspectClass: 'aspect-square',
    objectPosition: 'object-top',
  },
];

export const CHANDIGARH_CENTRES: CentreBranch[] = [
  {
    id: 'sector-40d',
    name: 'Sector 40-D Centre',
    sectorLabel: 'Branch 01 · Chandigarh',
    address: 'SCO 320, First Floor, Sector 40-D',
    city: 'Chandigarh',
    timings: 'Mon–Sat · 8:00 AM – 8:00 PM',
    primaryPhone: '+91 98155 27721',
  },
  {
    id: 'sector-20d',
    name: 'Sector 20-D Centre',
    sectorLabel: 'Branch 02 · Chandigarh',
    address: 'SCO 18, Sector 20-D',
    city: 'Chandigarh',
    timings: 'Mon–Sat · 8:00 AM – 8:00 PM',
    primaryPhone: '+91 98722 01234',
  },
];
