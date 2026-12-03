
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight
} from 'lucide-react';

import { services } from '../data/services';

const IMG = '/images/images-blogs/';

const serviceImages = {
  'elderly-care': 'elderly-care.jpg',
  'home-nursing': 'home-nursing.jpg',
  'patient-care': 'patient-care.jpg',
  'post-surgery-care': 'post-surgery-care.jpg',
  'physiotherapy': 'physiotherapy.jpg',
};

export default function ServicesCarousel() {
  const [active, setActive] = useState(0);

  const previous = () => {
    setActive((i) => (i - 1 + services.length) % services.length);
  };

  const next = () => {
    setActive((i) => (i + 1) % services.length);
  };

  return (
    <div className="service-carousel">

      {/* Heading */}
      <div className="service-carousel-heading">
        <div>
          <span className="eyebrow">OUR HEALTHCARE SERVICES</span>

          <h2>Care for Every Need.</h2>

          <p>
            Compassionate healthcare solutions designed
            around you and your family's needs.
          </p>
        </div>

        <span className="service-carousel-hint">
          Explore our services using the arrows or select an image.
        </span>
      </div>

      {/* Image Carousel */}
      <div className="service-carousel-stage">

        {services.map((service, index) => {
          let offset = index - active;

          if (offset > services.length / 2) {
            offset -= services.length;
          }

          if (offset < -services.length / 2) {
            offset += services.length;
          }

          if (Math.abs(offset) > 3) return null;

          const image = serviceImages[service.id];

          return (
            <button
              type="button"
              key={service.id}
              className={`service-carousel-card ${
                offset === 0 ? 'active' : ''
              }`}
              style={{
                '--offset': offset,
                '--position': `${offset * 165}px`,
                zIndex: 10 - Math.abs(offset),
              }}
              onClick={() => setActive(index)}
              aria-label={`View ${service.title}`}
              aria-pressed={active === index}
            >

              <img
                src={`${IMG}${image || 'healthcare-hero.jpg'}`}
                alt={service.title}
                className="service-carousel-image"
                loading="lazy"
              />

              <span className="service-image-number">
                {String(index + 1).padStart(2, '0')}
              </span>

            </button>
          );
        })}

      </div>

      {/* Active Service Details */}
      <div className="service-carousel-info" key={active}>

        <span className="service-counter">
          SERVICE {String(active + 1).padStart(2, '0')} /{' '}
          {String(services.length).padStart(2, '0')}
        </span>

        <h3>{services[active].title}</h3>

        <p>{services[active].short}</p>

        <Link
          to={`/contact?service=${encodeURIComponent(
            services[active].title
          )}`}
          className="more"
        >
          Enquire About This Service
          <ChevronRight size={18} />
        </Link>

      </div>

      {/* Controls */}
      <div className="service-carousel-controls">

        <button
          type="button"
          onClick={previous}
          aria-label="Previous service"
        >
          <ArrowLeft size={19} />
        </button>

        <div className="service-carousel-dots">
          {services.map((service, index) => (
            <button
              key={service.id}
              type="button"
              className={active === index ? 'active' : ''}
              onClick={() => setActive(index)}
              aria-label={`Go to ${service.title}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next service"
        >
          <ArrowRight size={19} />
        </button>

      </div>

    </div>
  );
}
