'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Dumbbell, Instagram, MapPin, Users, Waves } from 'lucide-react';
import PhotoSlider from './PhotoSlider';

const serviceIcons = { Waves, Users, Dumbbell };

export default function ServiceFlipCard({ service, flipped, onFlippedChange }) {
  const cardRef = useRef(null);
  const phoneRef = useRef(null);
  const bookingRef = useRef(null);
  const showBack = flipped;
  const Icon = serviceIcons[service.iconName];

  const toggleCard = () => {
    onFlippedChange(!flipped);
  };
  const flipToFront = () => {
    onFlippedChange(false);
    requestAnimationFrame(() => cardRef.current?.focus({ preventScroll: true }));
  };
  const openBookingDetails = () => {
    onFlippedChange(true);
    requestAnimationFrame(() => phoneRef.current?.focus({ preventScroll: true }));
  };

  return <motion.article
    ref={cardRef}
    tabIndex={0}
    aria-label={`${service.name} card. Press Enter or Space to flip for booking details.`}
    className={`space-card space-card--${service.artTheme || 'default'}${showBack ? ' is-flipped' : ''}`}
    style={{ '--space-image': service.image ? `url(${service.image})` : 'none' }}
    initial={{ opacity: .55, y: 38, scale: .96 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: false, amount: .25, margin: '0px 0px -32px 0px' }}
    transition={{ duration: .75, delay: Number(service.number - 1) * .12, ease: [.22, 1, .36, 1] }}
    onClick={(event) => { if (!event.target.closest('a, button')) toggleCard(); }}
    onKeyDown={(event) => { if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); toggleCard(); } }}
  >
    <div className="space-flip-inner">
      <div className="space-face space-front" aria-hidden={showBack}>
        <div className={`space-art${service.logo ? ' space-art-with-logo' : ''}${service.gallery ? ' space-art-with-slider' : ''}`}>
          <span className="space-number">{service.number} <i /></span>
          {service.gallery ? <PhotoSlider slides={service.gallery} logo={service.logo} serviceName={service.name} active={!showBack} /> : <>
            <span className="art-orbit art-orbit-one" aria-hidden="true" />
            <span className="art-orbit art-orbit-two" aria-hidden="true" />
            {service.logo ? <img className="space-service-logo" src={service.logo} alt={`${service.name} logo`} /> : <Icon className="space-icon" size={42} strokeWidth={1.25} aria-hidden="true" />}
            {!service.logo && <span className="art-caption" aria-hidden="true">{service.artCaption || 'BLUE WELLNESS'}</span>}
          </>}
        </div>
        <div className="space-copy">
          <h3>{service.name}</h3>
          <p>{service.description}</p>
          <div className={`space-actions${service.instagramUrl ? ' space-actions-with-instagram' : ''}`}>
            <button className="front-book" type="button" tabIndex={showBack ? -1 : 0} onClick={openBookingDetails} aria-label={`Show ${service.name} phone number ${service.phoneDisplay}`}>
              BOOK NOW <ArrowUpRight size={16} />
            </button>
            {service.instagramUrl ? <a className={`space-instagram${service.instagramHandle ? '' : ' space-instagram--icon-only'}`} tabIndex={showBack ? -1 : 0} href={service.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={`Follow ${service.name} on Instagram`}>
              <span className="space-instagram-mark"><Instagram size={16} strokeWidth={1.8} /></span>{service.instagramHandle ? <span>{service.instagramHandle}</span> : null}
            </a> : null}
          </div>
        </div>
      </div>
      <div className={`space-face space-back${service.address ? ' space-back-with-address' : ''}`} aria-hidden={!showBack}>
        <div className="space-back-top">
          <div className={`back-mark${service.logo ? ' back-mark-logo' : ''}`} aria-hidden="true">
            {service.logo ? <img src={service.logo} alt="" /> : <Icon size={28} strokeWidth={1.25} />}
          </div>
          <span className="back-number">{service.number}</span>
        </div>
        <h3>{service.name}</h3>
        <div className="space-back-details">
          {service.address ? <address className="space-address">
            <span className="space-detail-label">LOCATION</span>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(service.address)}`}
              tabIndex={showBack ? 0 : -1}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${service.name} at ${service.address} on Google Maps`}
            >
              <MapPin size={16} aria-hidden="true" /><span>{service.address}</span><ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </address> : <p>{service.description}</p>}
          <div className="space-phone-block">
            <span className="space-detail-label">CALL TO ENQUIRE</span>
            <a ref={phoneRef} className="phone-link" tabIndex={showBack ? 0 : -1} href={`tel:${service.phone}`} aria-label={`Call ${service.name} at ${service.phoneDisplay}`}>
              <span>{service.phoneDisplay}</span><ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="space-back-footer">
          <a ref={bookingRef} tabIndex={showBack ? 0 : -1} className="button button-white card-book" href={`tel:${service.phone}`} aria-label={`Book ${service.name} by calling ${service.phoneDisplay}`}>
            CALL TO BOOK NOW <ArrowUpRight size={16} />
          </a>
          <button className="flip-back" type="button" tabIndex={showBack ? 0 : -1} aria-label={`Back to ${service.name}`} onClick={flipToFront}>
            <ArrowLeft size={15} /> BACK TO CARD
          </button>
        </div>
      </div>
    </div>
  </motion.article>;
}
