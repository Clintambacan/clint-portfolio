/**
 * Personal Profile, Education, Contact & Social Configuration
 * Edit values here without touching any UI components.
 */

// Fill in your social URLs when ready. Leave empty ('') to hide the icon automatically.
export const SOCIAL_LINKS = {
  github: '', // e.g. 'https://github.com/your-username'
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-profile'
};

export const PROFILE = {
  name: 'Clint Hazael D. Tambacan',
  shortBrand: 'clint tambacan',
  // Large extruded 3D lettering displayed in the hero scene (recommended: 4–9 characters)
  hero3DText: 'CLINT',
  heroEyebrow: 'PORTFOLIO · 2026',
  title: 'BSIT Student | Aspiring IT Professional',
  yearLevel: '4th Year BSIT',
  intro:
    'I am a fourth-year Bachelor of Science in Information Technology student at Northern Bukidnon State College, with an interest in software development, web technologies, database management, and emerging technologies. I enjoy developing practical IT solutions, exploring new technologies, and continuously improving my technical and problem-solving skills. My goal is to become a competent IT professional capable of creating innovative, efficient, and user-friendly digital solutions.',

  // Portrait image & downloadable CV stored in public/
  profileImage: '/images/tams-profile.jpg',
  profileImageAlt: 'Portrait of Clint Hazael D. Tambacan',
  cvUrl: '/Clint-Hazael-Tambacan-CV.pdf',
  cvFileName: 'Clint-Hazael-Tambacan-CV.pdf',

  personalDetails: [
    { label: 'Age', value: '21' },
    { label: 'Born', value: 'February 13, 2005' },
    { label: 'Birthplace', value: 'Cagayan de Oro City' },
    { label: 'Nationality', value: 'Filipino' },
    { label: 'Civil Status', value: 'Single' },
    { label: 'Address', value: 'P-8 Poblacion, Libona, Bukidnon' },
    { label: 'School', value: 'Northern Bukidnon State College, Manolo Fortich, Bukidnon' },
  ],

  education: [
    {
      level: 'Tertiary',
      institution: 'Northern Bukidnon State College',
      period: '4th Year – Present',
      detail: 'Bachelor of Science in Information Technology',
      location: 'Manolo Fortich, Bukidnon',
      current: true,
    },
    {
      level: 'Secondary',
      institution: 'Libona National High School',
      period: '2017–2023',
      detail: 'Junior & Senior High School',
      location: 'Libona, Bukidnon',
      current: false,
    },
    {
      level: 'Primary',
      institution: 'Libona Central Elementary School',
      period: '2011–2017',
      detail: 'Elementary Education',
      location: 'Libona, Bukidnon',
      current: false,
    },
  ],

  // Competition & achievement gallery photos (DEVCON Bukidnon / BukCodenon 2: Tech Arena)
  achievements: [
    {
      id: 'devcon-solo',
      title: '1st Runner-Up — Frontend Forge: Product Design Sprint',
      event: 'BukCodenon 2: Tech Arena (Inter-Campus Technology Competition)',
      date: 'September 24, 2026',
      venue: 'Northern Bukidnon State College',
      image: '/images/tams-achievement-devcon-3.jpg',
      alt: 'Clint Hazael D. Tambacan holding the 1st Runner-Up plaque and medal at BukCodenon 2 Tech Arena',
    },
    {
      id: 'devcon-team',
      title: 'NBSC Team Recognition',
      event: 'BukCodenon 2: Tech Arena — DEVCON Bukidnon',
      date: 'September 24, 2026',
      venue: 'Northern Bukidnon State College',
      image: '/images/tams-achievement-devcon.jpg',
      alt: 'Clint Hazael D. Tambacan and teammates holding their 1st Runner-Up plaque and medals',
    },
    {
      id: 'devcon-stage',
      title: 'Awarding Ceremony with Organizers & Faculty',
      event: 'BukCodenon 2: Tech Arena — DEVCON Bukidnon',
      date: 'September 24, 2026',
      venue: 'Northern Bukidnon State College',
      image: '/images/tams-achievement-devcon-2.jpg',
      alt: 'Awarding ceremony on stage with DEVCON Bukidnon organizers and NBSC faculty',
    },
    {
      id: 'devcon-plaque-1st',
      title: '1st Runner-Up Plaque of Recognition & Medal',
      event: 'Frontend Forge: Product Design Sprint — BukCodenon 2: Tech Arena',
      date: 'September 24, 2026',
      venue: 'Northern Bukidnon State College',
      image: '/images/tams-achievement-devcon-5.jpg',
      alt: 'Close-up of the 1st Runner-Up Plaque of Recognition and medal from DEVCON Bukidnon',
    },
    {
      id: 'devcon-plaque-2nd',
      title: '2nd Runner-Up Plaque & Medal Highlight',
      event: 'Frontend Forge: Product Design Sprint — BukCodenon 2: Tech Arena',
      date: 'September 24, 2026',
      venue: 'Northern Bukidnon State College',
      image: '/images/tams-achievement-devcon-4.jpg',
      alt: 'Close-up of the 2nd Runner-Up medal and plaque at BukCodenon 2 Tech Arena',
    },
  ],

  contact: {
    email: 'clintambacan@gmail.com',
    phone: '09936427035',
    location: 'Libona, Bukidnon, Philippines',
  },
};
