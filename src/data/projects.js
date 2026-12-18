/**
 * Featured Projects
 * Drop optional screenshot files into public/images/ (e.g. esp32-preview.png)
 * and set the `image` property below to display them instead of the built-in preview graphic.
 */

export const PROJECTS = [
  {
    id: 'cyims',
    number: '01',
    title: 'CYIMS – Centralized Youth Information Management System',
    badge: 'Capstone Defended · Nov. 2026',
    organization: 'MSWDO, LGU Libona, Bukidnon',
    description:
      'A centralized youth information management platform developed for the Municipal Social Welfare and Development Office (MSWDO), LGU Libona, Bukidnon. Successfully presented and defended at Northern Bukidnon State College (Capstone 2 Final Defense) and demonstrated with the client.',
    highlights: [
      'Centralized youth information management',
      'AI-assisted skills and livelihood training recommendations',
      'Youth records, training invitations, and graduate monitoring',
      'Report generation and role-based access control',
    ],
    techStack: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'HTML/CSS'],
    image: '/images/with-capstone-client-5.jpg',
    imageAlt:
      'Capstone team presenting CYIMS on a laptop with MSWDO Officer Ellen S. Olegario, RSW, MSSW and staff',
    gallery: [
      {
        id: 'cyims-defended',
        title: 'Capstone 2 Final Defense — CYIMS',
        event: 'Northern Bukidnon State College · Institute for Computer Studies',
        date: 'November 2026',
        venue: 'Northern Bukidnon State College',
        image: '/images/capstone-defended.jpg',
        alt: 'Clint Hazael D. Tambacan and capstone team with the defense panel in front of the CYIMS Capstone 2 Final Defense presentation slide',
      },
      {
        id: 'cyims-client-demo',
        title: 'Client System Demonstration & Approval',
        event: 'MSWDO, LGU Libona, Bukidnon — Ellen S. Olegario, RSW, MSSW',
        date: '2026',
        venue: 'MSWDO Office, Libona, Bukidnon',
        image: '/images/with-capstone-client-5.jpg',
        alt: 'Team and MSWDO Officer giving thumbs up while presenting the live CYIMS interface on a laptop',
      },
      {
        id: 'cyims-consultation',
        title: 'Client Requirements & System Consultation',
        event: 'MSWDO, LGU Libona, Bukidnon — Ellen S. Olegario, RSW, MSSW',
        date: '2026',
        venue: 'MSWDO Office, Libona, Bukidnon',
        image: '/images/with-capstone-client-3.jpg',
        alt: 'Capstone team consulting with MSWDO Officer Ellen S. Olegario at her office desk',
      },
      {
        id: 'cyims-office-visit',
        title: 'MSWDO Office Coordination',
        event: 'MSWDO, LGU Libona, Bukidnon',
        date: '2026',
        venue: 'MSWDO Office, Libona, Bukidnon',
        image: '/images/with-capstone-client.jpg',
        alt: 'Clint Hazael D. Tambacan with MSWDO Officer and staff at the MSWDO Libona office',
      },
    ],
    previewType: 'cyims',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'esp32-iot',
    number: '02',
    title: 'ESP32 IoT Monitoring Dashboard',
    badge: 'IoT & Web Systems',
    organization: 'Hardware + PHP/MySQL Integration',
    description:
      'An ESP32-based Internet of Things project paired with a DHT11 temperature and humidity sensor, sending readings to a PHP/MySQL local monitoring setup with real-time-style dashboard updates.',
    highlights: [
      'ESP32-based IoT project using a DHT11 temperature and humidity sensor',
      'PHP/MySQL local monitoring setup',
      'Real-time-style dashboard updates',
    ],
    techStack: ['ESP32', 'DHT11 Sensor', 'PHP', 'MySQL', 'JavaScript'],
    // Optional: set '/images/esp32-preview.png' after adding your screenshot to public/images/
    image: '',
    imageAlt: 'ESP32 IoT Monitoring Dashboard temperature and humidity interface preview',
    gallery: [],
    previewType: 'iot',
    repoUrl: '',
    liveUrl: '',
  },
];
