'use client';

import { motion } from 'framer-motion';

export default function ScrollReveal({ as = 'div', children, className, delay = 0, amount = .12, drawUnderline = false, ...elementProps }) {
  const Element = motion[as];
  const hidden = { opacity: .55, y: 26 };
  const visible = { opacity: 1, y: 0 };

  if (drawUnderline) {
    hidden['--heading-line'] = 0;
    visible['--heading-line'] = 1;
  }

  return <Element
    {...elementProps}
    className={className}
    initial={hidden}
    whileInView={visible}
    viewport={{ once: false, amount, margin: '0px 0px -4% 0px' }}
    transition={{
      duration: .72,
      delay,
      ease: [.22, 1, .36, 1],
      '--heading-line': { duration: .65, delay: delay + .12, ease: 'easeOut' },
    }}
  >
    {children}
  </Element>;
}
