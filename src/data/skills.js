/**
 * Technical Skills grouped by domain.
 * Displayed as floating 3D-styled glassmorphic cards and chips.
 */

export const SKILL_GROUPS = [
  {
    id: 'programming-web',
    category: 'Programming & Web',
    subtitle: 'Core languages & markup for full-stack web interfaces',
    items: [
      { name: 'PHP', level: 'Backend & Server-Side' },
      { name: 'HTML', level: 'Semantic Markup' },
      { name: 'CSS', level: 'Layouts & Styling' },
      { name: 'JavaScript', level: 'Client Interactivity' },
      { name: 'Bootstrap', level: 'UI Framework' },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    subtitle: 'Relational schema design, queries, and cloud backends',
    items: [
      { name: 'MySQL', level: 'Relational Database' },
      { name: 'Supabase', level: 'Exploring', badge: 'Exploring' },
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    subtitle: 'Daily development, version control, and documentation environment',
    items: [
      { name: 'Visual Studio Code', level: 'Code Editor' },
      { name: 'XAMPP', level: 'Local Server Stack' },
      { name: 'Git', level: 'Version Control' },
      { name: 'GitHub', level: 'Code Hosting' },
      { name: 'Microsoft Word', level: 'Documentation' },
      { name: 'Microsoft PowerPoint', level: 'Presentations' },
    ],
  },
  {
    id: 'other',
    category: 'Other',
    subtitle: 'Applied engineering practices & hardware integration',
    items: [
      { name: 'Responsive Web Design', level: 'Multi-Device UI' },
      { name: 'Database Design and Management', level: 'ERD & Normalization' },
      { name: 'CRUD Operations', level: 'Data Workflows' },
      { name: 'System Development', level: 'End-to-End Delivery' },
      { name: 'Basic IoT Development', level: 'ESP32 & Sensors' },
      { name: 'Software Testing and Debugging', level: 'Quality Assurance' },
    ],
  },
];
