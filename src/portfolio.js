import { FaAws, FaInfinity, FaReact } from 'react-icons/fa';
import { FiActivity, FiCompass, FiCreditCard, FiCrosshair, FiHeart, FiShield } from 'react-icons/fi';
import { SiFirebase, SiNodedotjs, SiPostgresql, SiTypescript } from 'react-icons/si';
import vcareImage from './assets/vcare.webp';
import dataCaptainImage from './assets/datacaptain.webp';
import geofencingImage from './assets/geofencing.webp';

export const contact = {
  email: 'vickyrams20@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vigneshwar-r-10086a126/',
  github: 'https://github.com/vigneshwar-r',
  location: 'Chennai, India',
};

export const skills = [
  { name: 'React Native', description: 'Mobile (iOS & Android)', icon: FaReact, color: '#00a9db' },
  { name: 'React.js', description: 'Web applications', icon: FaReact, color: '#00a9db' },
  { name: 'TypeScript', description: 'Type-safe development', icon: SiTypescript, color: '#0879c1' },
  { name: 'Node.js', description: 'Backend & APIs', icon: SiNodedotjs, color: '#329c2d' },
  { name: 'PostgreSQL', description: 'Relational database', icon: SiPostgresql, color: '#31698f' },
  { name: 'AWS', description: 'EC2, RDS, Lambda', icon: FaAws, color: '#232f3e' },
  { name: 'Firebase', description: 'Auth & notifications', icon: SiFirebase, color: '#f59a05' },
  { name: 'CI/CD', description: 'Build, test & deploy', icon: FaInfinity, color: '#5637f2' },
];

export const featuredProjects = [
  {
    title: 'VCare',
    category: 'E-commerce',
    description: 'An iOS and Android app for personal care shopping and clinic services, with online checkout and appointment booking.',
    technologies: ['React Native', 'TypeScript', 'Redux Toolkit', 'Razorpay'],
    image: vcareImage,
    imageAlt: 'VCare mockups showing a storefront and product information on three phones',
    icon: FiHeart,
    theme: 'blue',
    highlights: [
      'Built shopping flows for search, filters, cart, rewards, and checkout, and integrated Razorpay for payments.',
      'Moved server-state management to TanStack Query across approximately 30 screens, using shared caching and pagination.',
      'Reduced the Android APK from 57 MB to 22 MB with packaging and WebP asset optimizations.',
    ],
  },
  {
    title: 'DataCaptain',
    category: 'FinTech',
    description: 'A U.S. stock market data platform with historical pricing, screening tools, and technical indicators.',
    technologies: ['React.js', 'Node.js', 'PostgreSQL', 'Redis'],
    image: dataCaptainImage,
    imageAlt: 'DataCaptain dashboard mockup showing a market heatmap and performance chart',
    icon: FiActivity,
    theme: 'navy',
    highlights: [
      'Designed the web frontend and built API endpoints for historical prices and technical indicators.',
      'Used PostgreSQL indexing and Redis caching to improve data access and avoid repeated queries.',
      'Added API key validation and Redis-backed rate limiting and configured frontend and API deployments.',
    ],
  },
  {
    title: 'GPS Tracking & Geofencing',
    category: 'Logistics',
    description: 'A delivery tracking prototype with live GPS, geofence entry and exit alerts, and a web portal for managing delivery zones.',
    technologies: ['React Native', 'React.js', 'TypeScript', 'Leaflet'],
    image: geofencingImage,
    imageAlt: 'Fleet tracking mockup showing a vehicle on a map and a geofence alert on a phone',
    icon: FiCrosshair,
    theme: 'mint',
    highlights: [
      'The mobile app tracks GPS positions and queues geofence events for retry if an upload fails.',
      'The React admin portal shows live locations, location history, and geofences on a Leaflet map.',
    ],
  },
];

export const moreProjects = [
  {
    title: 'Amazon Pay for Business',
    category: 'Payments',
    description: 'Mobile payment workflows that help merchants accept UPI payments and follow transaction activity.',
    technologies: ['React Native', 'Java', 'Spring Boot', 'AWS'],
    icon: FiCreditCard,
    theme: 'navy',
    highlights: ['Built reusable mobile components and integrated backend services for merchant payment workflows.'],
  },
  {
    title: 'MyHealthcare',
    category: 'Healthcare',
    description: 'A patient app for booking teleconsultations and accessing prescriptions.',
    technologies: ['React Native', 'Node.js', 'Express', 'MongoDB', 'Firebase'],
    icon: FiHeart,
    theme: 'blue',
    live: 'https://play.google.com/store/apps/details?id=com.innocirc.vcpatient',
  },
  {
    title: 'EarthID',
    category: 'Digital Identity',
    description: 'A digital identity wallet for managing credentials and sharing them securely.',
    technologies: ['React Native', 'Node.js', 'Ethereum', 'IPFS', 'Firebase'],
    icon: FiShield,
    theme: 'mint',
    live: 'https://play.google.com/store/apps/details?id=com.myearthid',
  },
  {
    title: 'Discover KAEC',
    category: 'Smart City',
    description: 'A mobile guide for visitors and residents of King Abdullah Economic City.',
    technologies: ['React Native', 'Node.js', 'Firebase', 'Google Maps API'],
    icon: FiCompass,
    theme: 'blue',
    live: 'https://play.google.com/store/apps/details?id=com.goodbarber.discoverkaec',
  },
];
