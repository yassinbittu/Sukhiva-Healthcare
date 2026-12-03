
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import Hero from '../components/Hero';
import ServicesCarousel from '../components/ServicesCarousel';
import WhyChooseUs from '../components/WhyChooseUs';
import HowItWorks from '../components/HowItWorks';
import TestimonialSlider from '../components/TestimonialSlider';
import CTASection from '../components/CTASection';

import { Reveal, SectionTitle } from '../components/Common';
import { usePageTitle } from '../hooks/hooks';

const IMG = '/images/images-blogs/';

export default function Home() {
  usePageTitle(
    '',
    'Sukhiva Healthcare provides compassionate, personalized elderly care, home nursing, physiotherapy and patient care at home.'
  );

  return (
    <>
      {/* HERO */}
      <Hero />

      {/* ABOUT US */}
      <section>
        <div className="wrap split">

          <Reveal>
            <div className="photo">
              <img
                src={`${IMG}about-care.jpg`}
                alt="Nurse caring for an elderly patient"
                loading="lazy"
              />
            </div>
          </Reveal>

          <Reveal>
            <span className="eyebrow">About Us</span>

            <h2>Care That Feels Like Family.</h2>

            <p>
              Sukhiva Healthcare is committed to delivering
              compassionate, dependable, and personalized
              healthcare services. We aim to make professional
              care accessible to individuals and families by
              bringing quality healthcare support closer to home.
            </p>

            <Link className="more" to="/about">
              Learn More <ArrowRight size={16} />
            </Link>
          </Reveal>

        </div>
      </section>

      {/* SERVICES */}
      <section className="alt">
        <div className="wrap">
          <ServicesCarousel />
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section>
        <div className="wrap">
          <WhyChooseUs />
        </div>
      </section>

      {/* OUR TEAM IMAGE */}
      <section className="alt">
        <div className="wrap split">

          <Reveal>
            <span className="eyebrow">Our Healthcare Team</span>

            <h2>Professional Care. Personal Attention.</h2>

            <p>
              We believe every individual deserves compassionate
              healthcare and dedicated attention. Our focus is
              on providing dependable support in the comfort
              of your home.
            </p>

            <Link to="/caregivers" className="more">
              Meet Our Team <ArrowRight size={16} />
            </Link>
          </Reveal>

          <Reveal>
            <div className="photo">
              <img
                src={`${IMG}healthcare-team.jpg`}
                alt="Healthcare professionals"
                loading="lazy"
              />
            </div>
          </Reveal>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section>
        <div className="wrap">
          <HowItWorks />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="alt">
        <div className="wrap">

          <SectionTitle
            eyebrow="Testimonials"
            title="What Families Say About Us"
          />

          <div className="photo"
            style={{ maxWidth: '850px', margin: '0 auto 35px' }}
          >
            <img
              src={`${IMG}testimonial-family.jpg`}
              alt="Family with their healthcare caregiver"
              loading="lazy"
            />
          </div>

          <TestimonialSlider />

        </div>
      </section>

      {/* CTA */}
      <CTASection />

    </>
  );
}
