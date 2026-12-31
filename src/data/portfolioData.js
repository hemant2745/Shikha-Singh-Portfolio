/**
 * Central portfolio content and asset configuration for Shikha Singh.
 *
 * HOW TO UPDATE:
 * 1. Email: Replace '[ADD EMAIL HERE]' in `profile.email` with Shikha's real email address.
 * 2. Resume: Place `Shikha_Singh_Resume.pdf` inside `/public/`.
 * 3. University / Partner Logos: Place official SVG/WebP/PNG files in `/public/logos/`
 *    and set `logoPath` (and `credit` if third-party attribution is required).
 *    If `logoPath` is null or fails to load, the UI automatically renders a clean
 *    styled card with the institution/partner name instead of a broken image.
 * 4. Campus Photos: Only add `campusImagePath` if licensed or from an official press kit,
 *    and provide `campusCredit` so it appears in the footer credits.
 */

export const profile = {
  name: 'Shikha Singh',
  title: 'Admission Counselor | Online Degree Enrollment Specialist',
  location: 'Badarpur, New Delhi',
  fullLocation: 'Badarpur, New Delhi – 110044',
  tagline:
    'Guiding students to the right online degree with clarity, personalized admission support, and flexible EMI options.',
  about:
    'Admission counselor with 3+ years of experience in student counseling and enrollment for online degree programs. She has helped 300+ students enroll in online universities, consistently meets monthly enrollment targets, and works with leading institutions. Fluent in Hindi and English.',
  whatsappNumber: '+91 95995 86354',
  whatsappUrl: 'https://wa.me/919599586354',
  linkedinUrl: 'https://www.linkedin.com/in/shikha-singh-76a2bb206',
  email: 'Ss4154002@gmail.com',
  resumePath: './Shikha_Singh_Resume.pdf',
  languages: ['Hindi', 'English'],
};

export const experiences = [
  {
    id: 'college-vidya',
    role: 'Counselor',
    company: 'College Vidya',
    period: 'January 2024 – January 2027',
    badge: 'Online Degree Enrollment',
    points: [
      'Counsel prospective students and match them to suitable online degree programs based on their background, goals, and budget.',
      'Guide students through the full admission process, from eligibility checks and documents to enrollment.',
      'Advise students on EMI and education loan options through partners such as Propelled, Fibe, Avanse, and TCPA.',
    ],
  },
  {
    id: 'fit-india-trust',
    role: 'Counselor',
    company: 'Fit India Trust',
    period: 'May 2021 – October 2023',
    badge: 'Student & Career Guidance',
    points: [
      'Provided counseling and guidance to students on educational and career options.',
      'Managed student queries and supported them through the enrollment process.',
    ],
  },
  {
    id: 'zoma-engineer',
    role: 'Operations',
    company: 'Zoma Engineer',
    period: 'February 2020 – May 2021',
    badge: 'Operations & Coordination',
    points: ['Handled day-to-day operational tasks and coordination.'],
  },
];

export const achievements = [
  {
    id: 'students-enrolled',
    value: 300,
    suffix: '+',
    prefix: '',
    label: 'Students Helped to Enroll',
    description: '300+ students helped to enroll in online universities across India.',
    isNumeric: true,
  },
  {
    id: 'monthly-targets',
    value: 3,
    suffix: '+ Yrs',
    prefix: '',
    displayBadge: 'Consistent',
    label: 'Monthly Targets Achieved',
    description: 'Monthly enrollment targets achieved almost every month.',
    isNumeric: false,
  },
  {
    id: 'monthly-incentive',
    value: 15000,
    suffix: '',
    prefix: 'INR ',
    label: 'Average Monthly Incentive',
    description: 'INR 15,000 average monthly incentive earned through consistent conversions.',
    isNumeric: true,
  },
  {
    id: 'zero-pip',
    value: 0,
    suffix: ' PIPs',
    prefix: '',
    label: 'Clean Performance Record',
    description: 'Never placed on a Performance Improvement Plan (PIP).',
    isNumeric: true,
  },
];

/**
 * Universities Shikha works with.
 * Drop official logo files into /public/logos/ and licensed press-kit campus photos into /public/campuses/.
 * Any missing or failed image gracefully falls back to a styled typographic card.
 */
export const universities = [
  {
    id: 'lpu',
    name: 'Lovely Professional University (LPU)',
    shortName: 'LPU',
    location: 'Phagwara, Punjab',
    programs: 'Online MBA, BBA, BCA, MCA & BA',
    brandColor: '#F37021',
    logoPath: './logos/lpu.png',
    campusImagePath: null,
    credit: 'Lovely Professional University (lpu.in / Wikimedia)',
  },
  {
    id: 'amity',
    name: 'Amity University',
    shortName: 'Amity',
    location: 'Noida, Uttar Pradesh',
    programs: 'Online MBA, MCA, BBA, B.Com & Journalism',
    brandColor: '#003A70',
    logoPath: './logos/amity.png',
    campusImagePath: null,
    credit: 'Amity University (amity.edu)',
  },
  {
    id: 'nmims',
    name: 'NMIMS',
    shortName: 'NMIMS',
    location: 'Mumbai, Maharashtra',
    programs: 'Online MBA, Executive MBA, BBA & Diplomas',
    brandColor: '#B5121B',
    logoPath: './logos/nmims.png',
    campusImagePath: null,
    credit: 'SVKM’s NMIMS (nmims.edu)',
  },
  {
    id: 'chandigarh-university',
    name: 'Chandigarh University',
    shortName: 'CU',
    location: 'Mohali, Punjab',
    programs: 'Online MBA, MCA, BBA, BCA & M.Com',
    brandColor: '#C8102E',
    logoPath: './logos/cu.png',
    campusImagePath: null,
    credit: 'Chandigarh University (cuchd.in)',
  },
  {
    id: 'uttaranchal-university',
    name: 'Uttaranchal University',
    shortName: 'UU',
    location: 'Dehradun, Uttarakhand',
    programs: 'Online MBA, MCA, BBA, BCA & BA',
    brandColor: '#1E3A8A',
    logoPath: './logos/uttaranchal.webp',
    campusImagePath: null,
    credit: 'Uttaranchal University (uudoon.in)',
  },
  {
    id: 'shoolini-university',
    name: 'Shoolini University',
    shortName: 'Shoolini',
    location: 'Solan, Himachal Pradesh',
    programs: 'Online MBA, BBA, BCA, B.Com & MA',
    brandColor: '#DC2626',
    logoPath: './logos/shoolini.png',
    campusImagePath: null,
    credit: 'Shoolini University (shoolini.online)',
  },
  {
    id: 'manipal-jaipur',
    name: 'Manipal University Jaipur',
    shortName: 'MUJ',
    location: 'Jaipur, Rajasthan',
    programs: 'Online MBA, MCA, M.Com, BBA, BCA & B.Com',
    brandColor: '#B45309',
    logoPath: './logos/muj.svg',
    campusImagePath: null,
    credit: 'Manipal University Jaipur (jaipur.manipal.edu)',
  },
  {
    id: 'sikkim-manipal',
    name: 'Sikkim Manipal University',
    shortName: 'SMU',
    location: 'Gangtok, Sikkim',
    programs: 'Online MBA, MCA, M.Com, BA & B.Com',
    brandColor: '#1F3A5F',
    logoPath: './logos/smu.png',
    logoDarkBg: true,
    campusImagePath: null,
    credit: 'Sikkim Manipal University (smu.edu.in)',
  },
  {
    id: 'dy-patil-pune',
    name: 'Dr. D. Y. Patil Vidyapeeth, Pune',
    shortName: 'DPU Pune',
    location: 'Pune, Maharashtra',
    programs: 'Online MBA, BBA & Certificate Programs',
    brandColor: '#881337',
    logoPath: './logos/dpu-pune.png',
    campusImagePath: null,
    credit: 'Dr. D. Y. Patil Vidyapeeth, Pune (dypatilonline.com)',
  },
];

/**
 * EMI and Education Loan Partners.
 * Add any additional partners Shikha works with to this array.
 */
export const loanPartners = [
  {
    id: 'propelled',
    name: 'Propelld (Propelled)',
    shortName: 'Propelld',
    subtitle: 'Flexible Student Financing & No-Cost EMI',
    brandColor: '#2563EB',
    logoPath: './logos/propelld.png',
    credit: 'Propelld',
  },
  {
    id: 'fibe',
    name: 'Fibe',
    shortName: 'Fibe',
    subtitle: 'Instant Education Loans & Easy Monthly Plans',
    brandColor: '#0D9488',
    logoPath: './logos/fibe.png',
    credit: 'Fibe',
  },
  {
    id: 'avanse',
    name: 'Avanse',
    shortName: 'Avanse',
    subtitle: 'Specialized Education Loan Solutions',
    brandColor: '#0369A1',
    logoPath: './logos/avanse.svg',
    credit: 'Avanse Financial Services (avanse.com)',
  },
  {
    id: 'tcpa',
    name: 'TCPL (Techfino Capital)',
    shortName: 'TCPL',
    subtitle: 'Education Fee Financing & EMI Assistance',
    brandColor: '#0284C7',
    logoPath: './logos/tcpl.png',
    credit: 'Techfino Capital Pvt Ltd (TCPL)',
  },
];

export const skills = [
  {
    id: 'counseling',
    title: 'Student counseling and career guidance',
    category: 'Advisory',
  },
  {
    id: 'admission-process',
    title: 'Admission process management across multiple universities',
    category: 'Operations',
  },
  {
    id: 'loan-emi',
    title: 'Education loan and EMI financing guidance',
    category: 'Financing',
  },
  {
    id: 'lead-nurturing',
    title: 'Lead nurturing and enrollment conversion',
    category: 'Growth',
  },
  {
    id: 'leadsquared',
    title: 'LeadSquared CRM and lead management',
    category: 'Tools & CRM',
  },
  {
    id: 'languages',
    title: 'Communication in Hindi and English',
    category: 'Languages',
  },
];

export const education = [
  {
    id: 'ba-du',
    degree: 'Bachelor of Arts (BA)',
    institution: 'University of Delhi',
    score: '50%',
    level: 'Undergraduate Degree',
  },
  {
    id: 'class-xii',
    degree: 'Class XII (CBSE)',
    institution: 'Central Board of Secondary Education',
    score: '60%',
    level: 'Senior Secondary',
  },
  {
    id: 'class-x',
    degree: 'Class X (CBSE)',
    institution: 'Central Board of Secondary Education',
    score: '72%',
    level: 'Secondary School',
  },
];
