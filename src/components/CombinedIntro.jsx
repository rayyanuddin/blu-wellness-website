'use client';

import { motion } from 'framer-motion';
import Brand from './Brand';

const rise = { hidden: { opacity: .55, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: .7, ease: [.22, 1, .36, 1] } } };

export default function CombinedIntro() {
  return <section id="top" className="intro-section">
    <div className="intro-wash" aria-hidden="true" />
    <div className="intro-inner">
      <motion.div className="intro-brand" initial="hidden" whileInView="show" viewport={{ once: false, amount: .12, margin: '0px 0px -4% 0px' }} variants={{ show: { transition: { staggerChildren: .13, delayChildren: .15 } } }}>
        <motion.div variants={rise}><Brand compact /></motion.div>
        <motion.h1 variants={rise}>LEARN.<br />EVOLVE.<br /><span>GROW.</span></motion.h1>
        <motion.p className="intro-tagline" variants={rise}>Longevity through exercise and nutrition.<br />Discover the power within.</motion.p>
        <motion.a className="button button-primary" href="#spaces" variants={rise}>BOOK NOW <span aria-hidden="true">↗</span></motion.a>
      </motion.div>
      <motion.div id="about" className="story-block" initial={{ opacity: .55, x: 28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, amount: .12, margin: '0px 0px -4% 0px' }} transition={{ duration: .8, delay: .35 }}>
        <span className="section-index">01 <i /></span>
        <h2>THE BLU<br /><span>STORY</span></h2>
        <p><strong>Blu Wellness was founded by Samanth Raj and Easwar Kalingarayar</strong>, two former national-level athletes with a lifelong passion for fitness and sport.</p>
        <p>Drawing on their own experience, they saw a clear gap in India’s fitness and health market: rehabilitation centres were too expensive for many people to use regularly, while qualified guidance was often hard to find in commercial gyms. People were getting injured without proper supervision, then struggling to find affordable support for recovery.</p>
        <p>Blu Wellness was created to close that gap—a boutique facility bringing fitness, expert guidance, and recovery together under one roof.</p>
      </motion.div>
    </div>
  </section>;
}
