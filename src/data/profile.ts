// Everything on the site that isn't a project lives here.
// Source of truth: the CV (public/sabrina-saleh-resume.pdf) and projects/*.md.

export const profile = {
  name: 'Sabrina Salsabila Saleh',
  role: 'AI/ML Engineer',
  focus: 'Computer Vision & On-Device AI',
  location: 'Bali, Indonesia',
  statement:
    'I build computer vision models end to end: labelling data, training and evaluating detectors, and converting them to Core ML so they run on-device in iOS and macOS apps. Currently at the Apple Developer Academy in Bali.',
  description:
    'AI/ML Engineer focused on computer vision and on-device AI. YOLO object detection, few-shot class-incremental learning, Core ML, and on-device LLM evaluation with Apple Foundation Models.',
  email: 'sbrinaslsbla@gmail.com',
  github: 'https://github.com/cabbbbsss',
  linkedin: 'https://www.linkedin.com/in/sbrinaslsblaa/',
  resume: '/sabrina-saleh-resume.pdf',
  photo: '/images/profile.jpg',
};

// Homepage About: one paragraph + keyword pills. The longer `about` below is kept for reference.
export const summary =
  'I build computer vision models end to end: labelling data, training and evaluating object detectors, and converting them to Core ML so they run on-device in iOS and macOS apps. I have also evaluated on-device LLMs for reliability and hallucinations. I care about measuring where a model fails, not only reporting its best number. Bangkit Academy ML distinction graduate and TensorFlow Developer certified, currently at the Apple Developer Academy in Bali. Open to AI/ML Engineer and computer vision roles, and to research collaboration.';

// astro-me's "Top skills" badges and "Main tools" column on the homepage.
export const topSkills = ['Computer Vision', 'Machine Learning', 'On-Device AI'];
export const mainTools = ['Python', 'YOLO11', 'Core ML', 'Swift'];

export const keywords = [
  'Computer Vision', 'ML Research', 'Object Detection', 'YOLO11', 'Few-Shot Learning', 'Core ML', 'On-Device ML',
  'Apple Foundation Models', 'LLM Evaluation', 'Python', 'TensorFlow', 'Swift', 'Roboflow',
];

export const about = [
  'I studied Information Systems at the State University of Gorontalo and moved into machine learning through Bangkit Academy’s Machine Learning path, where I graduated with distinction, and the TensorFlow Developer Certificate.',
  'Most of my recent work is object detection on small, custom datasets: detecting rice pests and diseases from field photos, recognising trading cards on a real tabletop, and teaching a detector new classes from five examples each. I care about measuring where a model fails, not only reporting its best number.',
  'Lately I have focused on the other half of the problem: getting models to run on-device. I have converted detectors to Core ML for iOS and macOS apps, and at the Apple Developer Academy I evaluated Apple’s on-device language model for EVE. I also teach: I mentored at Laskar AI and facilitated data science classes at Coding Camp.',
];

// `evidence` holds project ids (filenames in src/content/projects) where the skill was used.
export const skills: { group: string; items: { name: string; evidence?: string[] }[] }[] = [
  {
    group: 'Computer Vision',
    items: [
      { name: 'Object detection with Ultralytics YOLO11', evidence: ['visbound', 'fscil', 'rice'] },
      { name: 'Roboflow (labelling, augmentation)', evidence: ['visbound', 'fscil'] },
      { name: 'Apple Vision framework', evidence: ['visbound', 'findy'] },
    ],
  },
  {
    group: 'Machine Learning',
    items: [
      { name: 'Python', evidence: ['visbound', 'fscil', 'rice'] },
      { name: 'TensorFlow' },
      { name: 'Google Colab (GPU training)', evidence: ['visbound', 'fscil'] },
      { name: 'Data analytics' },
    ],
  },
  {
    group: 'On-Device & iOS',
    items: [
      { name: 'Core ML model conversion', evidence: ['visbound', 'fscil'] },
      { name: 'Apple Foundation Models (prompting, evaluation)', evidence: ['eve'] },
      { name: 'Swift', evidence: ['eve', 'visbound'] },
      { name: 'SwiftUI', evidence: ['eve'] },
    ],
  },
  {
    group: 'Apps & Data',
    items: [
      { name: 'Streamlit', evidence: ['rice'] },
      { name: 'SQL' },
    ],
  },
];

export const experience = [
  {
    role: 'iOS Developer Cohort',
    org: 'Apple Developer Academy @ BINUS, Bali',
    period: 'Feb 2026 – Present',
    points: [
      'Intensive programme in iOS development, design thinking and project-based teamwork.',
      'AI engineer on EVE, an on-device reminder app built by a team of five and released on TestFlight.',
    ],
  },
  {
    role: 'Data Science Facilitator',
    org: 'Coding Camp 2026, powered by DBS Foundation',
    period: 'Feb 2026 – Jul 2026',
    points: [
      'Guided participants through data science concepts and practical exercises, and helped learners who got stuck technically or conceptually.',
      'Tracked participants’ progress, gave feedback and ran discussions and study groups.',
    ],
  },
  {
    role: 'Statistical Assistant',
    org: 'Statistics Indonesia (BPS), Gorontalo Province',
    period: 'Dec 2025 – Feb 2026',
    points: [
      'Developed an automated dashboard that scrapes and monitors online news and newspaper articles, with keyword-based filtering.',
      'Contributed to automating anomaly-detection checks for SAKERNAS (National Labour Force Survey) data validation.',
      'Helped train field officers for SNLIK (National Financial Literacy and Inclusion Survey) and supported data preparation, verification and publication.',
    ],
  },
  {
    role: 'Class Mentor',
    org: 'Laskar AI, by Lintasarta with Dicoding & NVIDIA',
    period: 'Feb 2025 – Jul 2025',
    points: [
      'Ran class activities, consultation sessions and study groups during instructor-led training.',
      'Monitored mentees’ progress and supported those who needed extra help.',
    ],
  },
  {
    role: 'System Analyst / Product Owner Intern',
    org: 'PT Bejana Investidata Globalindo (BIGIO), Malang',
    period: 'Aug 2024 – Dec 2024',
    points: [
      'Product Owner for Raisehand, an internal attendance app: wrote system requirements and flowcharts with the client, worked with UI/UX and developers, and followed it to production release.',
      'Ran manual testing and documented bugs and revisions for the development team.',
    ],
  },
  {
    role: 'Core Team, Technical Machine Learning',
    org: 'Google Developer Student Clubs, State University of Gorontalo',
    period: 'Feb 2024 – Aug 2024',
    points: ['Guided club members learning machine learning and organised technical workshops.'],
  },
];

export const education = [
  {
    title: 'Bachelor’s degree, Information Systems',
    org: 'State University of Gorontalo',
    period: 'Aug 2021 – Jun 2025',
    detail: 'GPA 3.86 / 4.00',
  },
  {
    title: 'Machine Learning Path, Distinction Graduate',
    org: 'Bangkit Academy, led by Google, GoTo and Traveloka',
    period: 'Aug 2023 – Jan 2024',
    detail: 'TensorFlow-focused curriculum and team project work. Weekly leader, organising consultations and study groups.',
  },
];

export const certifications = [
  { name: 'TensorFlow Developer Certificate', issuer: 'TensorFlow', year: '2024' },
  { name: 'Data Scientist', issuer: 'TalentHub Indonesia, KEMNAKER RI', year: '2023' },
  { name: 'Oracle Certified Foundations Associate, Database', issuer: 'Oracle', year: '2023' },
  { name: 'Database Design & Programming with SQL', issuer: 'Digital Talent Scholarship, KOMINFO', year: '2023' },
];

export const coursework = [
  'Machine Learning Specialization',
  'Mathematics for Machine Learning and Data Science',
  'DeepLearning.AI TensorFlow Developer',
  'TensorFlow: Data and Deployment',
];

export const awards = [
  '2nd place, Scientific Paper Competition (HMTI UNG, 2022): “Using Machine Learning to Detect Hoaxes about Indonesian Culture in Digital Media in Real Time”',
  'Top 3, Outstanding Student Selection (PILMAPRES) 2024, university level',
  'Top 5, National Mathematics and Science Olympiad (ON-MIPA) 2023, mathematics, university level',
  'Top 163, Innovillage 2023 by Telkom Indonesia, as project lead of KiddoCare',
];
