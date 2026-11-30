import { Apple, Activity, HandHeart, HeartPulse, Dumbbell, Weight, Flower2, Music2, ShieldCheck, PersonStanding, Flame, UsersRound } from 'lucide-react';

export const coreServices = [
  { name: 'Nutritional Consulting', shortName: 'Nutrition', icon: Apple, description: 'Personalized nutrition guidance to support your health, training and long-term wellbeing.' },
  { name: 'Physiotherapy & Rehabilitation (Dr. Siddharth Sakalle)', shortName: 'Physio & Rehab', icon: HeartPulse, description: 'One of India’s best in physiotherapy and rehabilitation, providing expert care to help you move confidently and recover well.' },
  { name: 'Sports Massage', icon: HandHeart, description: 'Focused hands-on recovery to ease tension and support your active life.' },
  { name: 'Strength & Conditioning', shortName: 'Strength', icon: Dumbbell, description: 'Progressive coaching that builds capable, resilient bodies.' },
  { name: 'Olympic Weightlifting (Satish Sivalingam)', shortName: 'Olympic Lifting', icon: Weight, description: 'Technical coaching to develop power, confidence and skill on the platform.' },
  { name: 'Yoga', icon: Flower2, description: 'Guided yoga sessions to build mobility, balance and a calmer connection to movement.' },
  { name: 'Zumba', icon: Music2, description: 'Upbeat dance fitness sessions that make cardio social, energetic and fun.' },
  { name: 'Self-Defense', icon: ShieldCheck, description: 'Practical self-defense training to build awareness, confidence and useful skills.' },
  { name: 'MMA', icon: PersonStanding, description: 'Mixed martial arts training focused on technique, conditioning and controlled practice.' },
  { name: 'Aerobics', icon: Flame, description: 'Instructor-led aerobic workouts to improve stamina, coordination and cardiovascular fitness.' },
  { name: 'Group Classes', icon: UsersRound, description: 'Coach-led group sessions that bring people together to train and progress.' },
];

export const otherServices = [
  { name: 'BLU TURF', description: 'A dedicated turf facility for sports, movement, and functional training.', iconName: 'Waves', image: '/images/blu-turf.jpg', logo: '/images/blu-turf-logo.png', instagramUrl: 'https://www.instagram.com/blu.arena/', gallery: [
    { src: '/images/blu-turf-field-level.jpeg', alt: 'Ground-level view of the enclosed BLU TURF football pitch.' },
    { src: '/images/blu-turf-aerial.jpeg', alt: 'Aerial view of the enclosed BLU TURF football pitch.' },
    { src: '/images/blu-turf-court.jpeg', alt: 'Players on the outdoor court at BLU TURF.' },
    { src: '/images/blu-turf-rush.webp', alt: 'Outdoor blue courts with nets at BLU TURF.' },
  ], number: '01', phone: '+919365906596', phoneDisplay: '93659 06596',
    address: '148, 14th Cross, Vijayalakshmi Layout, Horamavu Agara, Horamavu, Bengaluru, Karnataka 560113',
  },
  { name: 'BLU CONVENTION CENTER', description: 'A versatile space for events, gatherings, and conventions.', iconName: 'Users', artTheme: 'venue', artCaption: 'GATHER · CONNECT', image: '/images/blu-convention-center-01.jpeg', logo: '/images/blu-convention-center-logo.png', gallery: [
    { src: '/images/blu-convention-center-01.jpeg', alt: 'Central aisle and event seating facing the stage at BLU Convention Center.' },
    { src: '/images/blu-convention-center-02.jpeg', alt: 'Rows of white chairs with red sashes inside BLU Convention Center.' },
    { src: '/images/blu-convention-center-03.jpeg', alt: 'Long table and side seating arranged for an event at BLU Convention Center.' },
    { src: '/images/blu-convention-center-04.jpeg', alt: 'Decorated stage with a sofa and guest chairs at BLU Convention Center.' },
    { src: '/images/blu-convention-center-05.jpeg', alt: 'View from the stage across the seating and central aisle at BLU Convention Center.' },
    { src: '/images/blu-convention-center-06.jpeg', alt: 'BLU Convention Center entrance illuminated with string lights at night.' },
  ], number: '02', phone: '+919901640495', phoneDisplay: '99016 40495', address: '8, Murugesh Mudaliar Rd, Fraser Town, Bengaluru, Karnataka 560005' },
  { name: 'BLUE WELLNESS', description: 'A modern fitness facility designed to help individuals build strength, improve fitness, and achieve their wellness goals.', iconName: 'Dumbbell', image: '/images/blue-wellness-gym.jpg', logo: '/images/blue-wellness-logo.png', instagramUrl: 'https://www.instagram.com/blu_wellness_/', gallery: [
    { src: '/images/blu-wellness-01.webp', alt: 'Strength training equipment inside the BLU WELLNESS fitness studio.' },
    { src: '/images/blu-wellness-02.webp', alt: 'Dumbbell racks in the blue-lit BLU WELLNESS training area.' },
    { src: '/images/blu-wellness-03.webp', alt: 'Wide view across the BLU WELLNESS strength and conditioning floor.' },
    { src: '/images/blu-wellness-04.webp', alt: 'Cardio equipment and mirrored walls inside BLU WELLNESS.' },
    { src: '/images/blu-wellness-06.webp', alt: 'Wide background view of the BLU WELLNESS gym floor and strength equipment.' },
  ], number: '03', phone: '+919901640495', phoneDisplay: '99016 40495',
    address: 'No. 5, Murugesh Mudaliar Rd (XJX8+P46), Fraser Town / Pulikeshi Nagar, Bengaluru, Karnataka 560005',
  },
];
