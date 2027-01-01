import { ContactInfo, CourseItem, InstructorProfile, Testimonial } from '../types';

/**
 * ============================================================================
 * JIMLEARN — CENTRAL EDITABLE SITE CONFIGURATION
 * ============================================================================
 * Update instructor details, photos, courses, contact info, or default student
 * testimonials in this single file.
 */

export const SITE_BRAND = {
  name: 'Jimlearn',
  tagline: 'Biology & Chemistry Academy',
  copyright: '© 2026 Jimlearn. All Rights Reserved.',
  footerDescription:
    'A dedicated personal online teaching platform for SSC, HSC, O Level, and A Level students focused exclusively on mastering Biology and Chemistry through deep conceptual clarity.',
};

export const HERO_CONTENT = {
  badge: 'SSC • HSC • O Level • A Level',
  headline: 'Understand Science. Master Biology & Chemistry.',
  description:
    'Your journey towards academic excellence starts here. Explore structured Biology and Chemistry courses designed for SSC and HSC, O level and A level students, with a focus on conceptual understanding, effective learning, and exam preparation.',
  primaryCta: 'Explore Courses',
  secondaryCta: 'Join My Classes',
};

export const COURSES: CourseItem[] = [
  {
    id: 'hsc-a-level',
    code: 'Course 01',
    title: 'HSC Program & A Level Program',
    level: 'Higher Secondary Certificate (HSC) & A Level Program',
    subjects: ['Biology', 'Chemistry'],
    targetAudience: 'HSC students & A Level students',
    shortDescription:
      'In-depth conceptual mastery of higher secondary Biology and Chemistry—turning complex Organic Chemistry mechanisms and Anatomy & Physiology into clear, logical systems built for top board and admission results.',
    detailedOverview:
      'Designed specifically for HSC and A Level candidates aiming for GPA 5.00 and strong medical/university admission foundations. Every chapter is taught from first principles with structured note-making, reaction mechanism breakdowns, diagram mastery, and mandatory chapter-end evaluations.',
    image: '/images/course-hsc.jpg',
    imageAlt: 'HSC and A Level Biology and Chemistry course visual',
    highlights: [
      'Step-by-step Organic Chemistry reaction logic (no blind memorization)',
      'Visual Anatomy, Physiology & cellular biology breakdowns',
      'Chapter-end exams with strict progress tracking',
      'Guided high-yield exam note preparation',
    ],
    curriculum: [
      {
        subject: 'Chemistry',
        topics: [
          'Organic Chemistry: Mechanisms, Isomerism & Synthesis',
          'Chemical Bonding, Hybridization & Periodic Trends',
          'Chemical Kinetics, Equilibrium & Acid-Base Systems',
          'Electrochemistry & Quantitative Analytical Chemistry',
        ],
      },
      {
        subject: 'Biology',
        topics: [
          'Human Anatomy & Physiology (Cardiovascular, Neural, Endocrine)',
          'Cell Structure, Molecular Genetics & Biotechnology',
          'Plant Physiology, Enzymes & Metabolic Pathways',
          'Board CQ, MCQ & Diagram-Based Answer Strategy',
        ],
      },
    ],
    scheduleSummary: 'Structured weekly classes • Chapter-end exams • Guided study notes',
  },
  {
    id: 'ssc-o-level',
    code: 'Course 02',
    title: 'SSC Program & O Level Program',
    level: 'Secondary School Certificate (SSC) & O Level Program',
    subjects: ['Biology', 'Chemistry'],
    targetAudience: 'SSC students & O Level students',
    shortDescription:
      'Build rock-solid scientific fundamentals in secondary Biology and Chemistry through clear visual explanations, step-by-step problem solving, and structured board exam readiness.',
    detailedOverview:
      'Tailored for SSC and O Level learners who want to eliminate confusion early and develop genuine confidence in science. Sessions focus on crystal-clear foundational concepts, equation balancing, biological diagrams, and regular chapter tests so students stay consistently ahead.',
    image: '/images/course-ssc.jpg',
    imageAlt: 'SSC and O Level Biology and Chemistry course visual',
    highlights: [
      'Strong conceptual foundation from core basics to exam mastery',
      'Simplified stoichiometry, atomic structure & chemical reactions',
      'Clear biological systems, diagrams & terminology guidance',
      'Regular chapter assessments and personalized feedback',
    ],
    curriculum: [
      {
        subject: 'Biology',
        topics: [
          'Cell Biology, Tissues & Biological Classification',
          'Human Organ Systems, Nutrition & Transport',
          'Genetics, Reproduction & Plant Processes',
          'Structured Creative Questions (CQ) & Practical Diagrams',
        ],
      },
      {
        subject: 'Chemistry',
        topics: [
          'Atomic Structure, Periodic Table & Chemical Bonding',
          'Mole Concept, Stoichiometry & Chemical Equations',
          'Acids, Bases, Salts & Energy Changes',
          'Foundational Organic Chemistry & Hydrocarbons',
        ],
      },
    ],
    scheduleSummary: 'Concept-first lessons • Weekly progress checks • Board exam prep',
  },
];

export const INSTRUCTOR_PROFILE: InstructorProfile = {
  brandName: 'Jimlearn',
  instructorName: 'Mahbul Hasan Jim',
  roleTitle: 'Biology & Chemistry Instructor',
  // Replace '/images/instructor.jpg' or '/images/instructor-experience.jpg' anytime
  photo: '/images/instructor.jpg',
  photoAlt: 'Instructor portrait in pharmaceutical lab coat for Jimlearn',
  experiencePhoto: '/images/instructor-experience.jpg',
  experiencePhotoAlt: 'Instructor holding Beximco Pharma In-Plant Training Report from Department of Pharmacy, Jahangirnagar University',
  shortBio:
    'I believe science should never feel intimidating or reliant on rote memorization. With over six years of dedicated teaching experience and an academic foundation in Pharmaceutical Sciences at Jahangirnagar University, I help SSC, HSC, O Level, and A Level students truly understand how Biology and Chemistry work—so they walk into every exam with clarity and confidence.',
  academicBackground: 'B.Pharm (Professional), JU & M.Pharm (Running), JU',
  university: 'Jahangirnagar University (JU)',
  experienceYears: 'More than 6 years',
  expertiseAreas: ['Organic Chemistry', 'Anatomy & Physiology'],
  stats: [
    { value: '6+ Years', label: 'Teaching Experience' },
    { value: '2 Sciences', label: 'Biology & Chemistry Focus' },
    { value: 'GPA 5.00', label: 'Consistent Student Results' },
    { value: '100%', label: 'Chapter-End Exam Tracking' },
  ],
  strengths: [
    {
      title: 'Simplifying Complex Concepts',
      description:
        'Breaking intimidating topics like Organic Chemistry mechanisms and human physiology into intuitive, step-by-step explanations.',
      icon: 'sparkles',
    },
    {
      title: 'Strong Conceptual Foundations',
      description:
        'Prioritizing deep understanding over memorization so students can solve unfamiliar board and admission questions with ease.',
      icon: 'layers',
    },
    {
      title: 'Making Biology & Chemistry Clear',
      description:
        'Connecting textbook theory with visual frameworks, clear diagrams, and structured note-making after every session.',
      icon: 'compass',
    },
    {
      title: 'Structured Academic Guidance',
      description:
        'Disciplined progress checking, focused 1-hour lesson pacing, and chapter-end exams to ensure nothing is left behind.',
      icon: 'clipboard',
    },
    {
      title: 'Board Examination Preparation',
      description:
        'Targeted CQ, MCQ, and structured answer training aligned with SSC, HSC, O Level, and A Level examination standards.',
      icon: 'award',
    },
  ],
  timeline: [
    {
      period: '2019 – Running',
      title: 'Biology & Chemistry Mentor',
      institution: 'Jimlearn · SSC, HSC, O Level & A Level',
      description: '',
    },
    {
      period: '2023 – Running',
      title: 'M.Pharm (Running)',
      institution: 'Department of Pharmacy, Jahangirnagar University (JU)',
      description: '',
    },
    {
      period: '2019 – 2023',
      title: 'B.Pharm (Professional)',
      institution: 'Department of Pharmacy, Jahangirnagar University (JU)',
      description: '',
    },
    {
      period: '2016 – 2018',
      title: 'Higher Secondary Certificate (HSC)',
      institution: 'Ideal College',
      description: '',
    },
    {
      period: '2014 – 2016',
      title: 'Secondary School Certificate (SSC)',
      institution: 'Bashir Uddin Adarsha High School',
      description: '',
    },
  ],
};

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'student-mehedi-hassan',
    name: 'Mehedi Hassan',
    academicInfo: '1st Semester, CSE, BRAC University',
    academicLevel: 'HSC & SSC',
    hscGpa: '5.00/5.00',
    sscGpa: '4.72/5.00',
    email: 'mehedi.hassan8@g.bracu.ac.bd',
    quote:
      'Organic chemistry was the hardest topic for me, and many students are afraid of it. He made it easy by explaining every concept step by step and focusing on understanding, not memorizing. His unique point is that he turns scary topics into simple ones.',
    rating: 5,
  },
  {
    id: 'student-nabila-tabassum',
    name: 'Nabila Tabassum',
    academicInfo: '1st Semester, Economics, North South University',
    academicLevel: 'HSC & SSC',
    hscGpa: '5.00/5.00',
    sscGpa: '5.00/5.00',
    email: 'nabila.tabassum.263@northsouth.edu',
    quote:
      'He goes in depth of each topic, strict in progress checking, one hour of tutoring time was enough to cover a topic nicely.',
    rating: 5,
  },
  {
    id: 'student-shihab-iftekhar',
    name: 'Shihab Iftekhar',
    academicInfo: '1st Year, MBBS, Mugda Medical College',
    academicLevel: 'HSC & SSC',
    hscGpa: '5.00/5.00',
    sscGpa: '5.00/5.00',
    email: 'shihabiftekhar123@gmail.com',
    quote:
      'Phenomenal teaching method. He understands students very well and takes exam after a chapter ends and helps to make notes.',
    rating: 5,
  },
];

// Update these contact details with your live WhatsApp number, phone, email, and LinkedIn
export const CONTACT_INFO: ContactInfo = {
  phoneDisplay: '+880 1704-876208',
  phoneHref: 'tel:+8801704876208',
  whatsappNumber: '8801704876208',
  email: 'mahbuljim@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/mahbul-hasan-jim-060aa8377/',
  linkedinHandle: 'Mahbul Hasan Jim',
  location: 'Dhaka, Bangladesh (Online Live Classes Worldwide)',
  responseHours: 'Daily, 10:00 AM – 10:00 PM (BST)',
};
