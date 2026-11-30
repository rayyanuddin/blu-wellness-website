'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue } from 'framer-motion';
import { coreServices } from '../data/services';
import Brand from './Brand';
import ScrollReveal from './ScrollReveal';
import usePrefersReducedMotion from './usePrefersReducedMotion';

export default function CoreServices() {
  const [active, setActive] = useState(null);
  const reduced = usePrefersReducedMotion();
  const stageRef = useRef(null);
  const stageInView = useInView(stageRef, { amount: .12 });
  const orbitRotation = useMotionValue(0);
  const counterRotation = useMotionValue(0);
  useEffect(() => {
    if (active !== null || reduced || !stageInView) return;
    const orbit = animate(orbitRotation, orbitRotation.get() + 360, { duration: 48, ease: 'linear', repeat: Infinity });
    const counter = animate(counterRotation, counterRotation.get() - 360, { duration: 48, ease: 'linear', repeat: Infinity });
    return () => { orbit.stop(); counter.stop(); };
  }, [active, reduced, stageInView, orbitRotation, counterRotation]);
  return <section id="services" className="core-section">
    <ScrollReveal className="section-heading" amount={.16} drawUnderline><h2>CORE<br /><em>SERVICES</em></h2></ScrollReveal>
    <motion.div ref={stageRef} className="orbit-stage" initial={{ opacity: .55, scale: .96, y: 24 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: false, amount: .12, margin: '0px 0px -4% 0px' }} transition={{ duration: reduced ? .3 : .85, ease: [.22, 1, .36, 1] }} onMouseLeave={() => setActive(null)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActive(null); }}>
      <motion.div
        className="orbit orbit-outer"
        aria-hidden="true"
        initial={{ opacity: .55, scale: .82 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ amount: .12, margin: '0px 0px -4% 0px' }}
        transition={{ duration: reduced ? .25 : .75, ease: 'easeOut' }}
      />
      <motion.div
        className="orbit orbit-inner"
        aria-hidden="true"
        initial={{ opacity: .55, scale: .82 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ amount: .12, margin: '0px 0px -4% 0px' }}
        transition={{ duration: reduced ? .25 : .65, delay: reduced ? 0 : .12, ease: 'easeOut' }}
      />
      <motion.div
        className="orbit-center"
        initial={reduced ? false : { opacity: .55, scale: .88 }}
        animate={stageInView ? { opacity: 1, scale: 1 } : { opacity: .55, scale: .88 }}
        transition={{ duration: reduced ? 0 : .6, ease: [.22, 1, .36, 1] }}
      >
        <Brand compact /><span>LEARN · EVOLVE · GROW</span>
      </motion.div>
      <motion.div className="orbit-track" style={{ rotate: orbitRotation }}>
        {coreServices.map((service, index) => {
          const Icon = service.icon;
          return <div key={service.name} className={`orbit-item orbit-item-${index}${active === index ? ' active' : ''}`} style={{ '--angle': `${index * (360 / coreServices.length)}deg` }}>
            <motion.div
              className="orbit-counter"
              style={{ rotate: counterRotation }}
              initial={{ opacity: .55, scale: .72 }}
              animate={stageInView ? { opacity: 1, scale: 1 } : { opacity: .55, scale: .72 }}
              transition={{
                duration: reduced ? .25 : .5,
                delay: !reduced && stageInView ? .18 + index * .09 : 0,
                ease: [.22, 1, .36, 1],
              }}
            >
              <motion.button className="orbit-button" aria-label={service.name} aria-pressed={active === index} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(active === index ? null : index)}>
                <span className="orbit-icon"><Icon size={19} strokeWidth={1.5} /></span><span className="orbit-label"><span className="orbit-label-full">{service.name}</span><span className="orbit-label-short">{service.shortName || service.name}</span></span>
              </motion.button>
            </motion.div>
          </div>;
        })}
      </motion.div>
    </motion.div>
    <div className={`orbit-description${active !== null ? ' description-visible' : ''}`} aria-live="polite">{active !== null && <><strong>{coreServices[active].name}</strong><span>{coreServices[active].description}</span></>}</div>
    <div className="services-foot"><span>02 / CORE SERVICES</span><span>Built around you <i>↗</i></span></div>
  </section>;
}
