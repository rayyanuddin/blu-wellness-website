'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import usePrefersReducedMotion from './usePrefersReducedMotion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: .001 });
  const reducedMotion = usePrefersReducedMotion();

  return <motion.div
    className="scroll-progress"
    style={{ scaleX: reducedMotion ? scrollYProgress : smoothProgress }}
    aria-hidden="true"
  />;
}
