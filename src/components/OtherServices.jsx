'use client';

import { useState } from 'react';
import { otherServices } from '../data/services';
import ServiceFlipCard from './ServiceFlipCard';
import ScrollReveal from './ScrollReveal';

export default function OtherServices() {
  const [openCard, setOpenCard] = useState(null);

  return <section className="other-section" id="spaces">
    <ScrollReveal className="other-heading-reveal" drawUnderline><div className="other-heading"><h2>OTHER <em>SERVICES</em></h2></div></ScrollReveal>
    <div className="service-grid">
      {otherServices.map((service) => <ServiceFlipCard
        key={service.name}
        service={service}
        flipped={openCard === service.name}
        onFlippedChange={(flipped) => setOpenCard(flipped ? service.name : null)}
      />)}
    </div>
  </section>;
}
