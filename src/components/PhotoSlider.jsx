'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import usePrefersReducedMotion from './usePrefersReducedMotion';

export default function PhotoSlider({ slides, logo, serviceName, active }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const reducedMotion = usePrefersReducedMotion();
  const sliderRef = useRef(null);
  const inView = useInView(sliderRef, { amount: .12 });

  useEffect(() => {
    if (!active || !inView || paused || reducedMotion || slides.length < 2) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setCurrent((index) => (index + 1) % slides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [active, inView, paused, reducedMotion, slides.length]);

  const showSlide = (index) => {
    setDirection(index >= current ? 1 : -1);
    setCurrent((index + slides.length) % slides.length);
  };
  const pauseWhenFocused = () => setPaused(true);
  const resumeWhenFocusLeaves = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
  };

  return <div
    ref={sliderRef}
    className="service-slider"
    role="region"
    aria-label={`${serviceName} photo gallery`}
    aria-roledescription="carousel"
    onMouseEnter={pauseWhenFocused}
    onMouseLeave={() => setPaused(false)}
    onFocusCapture={pauseWhenFocused}
    onBlurCapture={resumeWhenFocusLeaves}
  >
    <AnimatePresence initial={false} mode="wait" custom={direction}>
      <motion.img
        key={slides[current].src}
        className="service-slide-image"
        src={slides[current].src}
        alt={slides[current].alt}
        custom={direction}
        variants={{
          enter: (moveDirection) => ({ opacity: 0, x: reducedMotion ? 0 : moveDirection * 22, scale: reducedMotion ? 1 : .94 }),
          center: { opacity: 1, x: 0, scale: 1 },
          exit: (moveDirection) => ({ opacity: 0, x: reducedMotion ? 0 : moveDirection * -22, scale: reducedMotion ? 1 : 1.06 }),
        }}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: reducedMotion ? .22 : .48, ease: [.22, 1, .36, 1] }}
        draggable="false"
      />
    </AnimatePresence>
    <span className="service-slider-shade" aria-hidden="true" />
    {logo && <span className="service-slider-logo service-slider-logo-compact"><img src={logo} alt={`${serviceName} logo`} /></span>}
    <div className="service-slider-controls">
      <div className="service-slider-dots" aria-label="Choose a photo">
        {slides.map((slide, index) => <button
          key={slide.src}
          type="button"
          className={`service-slider-dot${current === index ? ' is-active' : ''}`}
          aria-label={`Show photo ${index + 1} of ${slides.length}`}
          aria-pressed={current === index}
          onClick={() => showSlide(index)}
        />)}
      </div>
      <div className="service-slider-arrows">
        <button type="button" aria-label={`Previous ${serviceName} photo`} onClick={() => showSlide(current - 1)}><ChevronLeft size={18} /></button>
        <button type="button" aria-label={`Next ${serviceName} photo`} onClick={() => showSlide(current + 1)}><ChevronRight size={18} /></button>
      </div>
    </div>
  </div>;
}
