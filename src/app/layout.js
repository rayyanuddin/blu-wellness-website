import './globals.css';
import './motion-polish.css';
import ScrollProgress from '../components/ScrollProgress';
import { Open_Sans, Poppins } from 'next/font/google';
import { MotionConfig } from 'framer-motion';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap', variable: '--font-poppins' });
const openSans = Open_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], display: 'swap', variable: '--font-open-sans' });

export const metadata = {
  title: 'Blue Wellness | Learn. Evolve. Grow.',
  description: 'Longevity through exercise and nutrition. Discover the power within at Blue Wellness.',
  openGraph: {
    title: 'Blue Wellness | Learn. Evolve. Grow.',
    description: 'Longevity through exercise and nutrition. Discover the power within.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return <html lang="en" className={`${poppins.variable} ${openSans.variable}`}><body><MotionConfig reducedMotion="never"><ScrollProgress />{children}</MotionConfig></body></html>;
}
