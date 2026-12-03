
import {
  Heart,
  UserCheck,
  ClipboardList
} from 'lucide-react';

import { Button } from './Common';

const IMG = '/images/images-blogs/';

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap split">

        {/* Hero Content */}
        <div className="hero-t">

          <span className="eyebrow">
            Quality Care. Better Life.
          </span>

          <h1>
            Compassionate Healthcare,
            Right at Your Home.
          </h1>

          <p>
            Sukhiva Healthcare brings professional,
            personalized healthcare services to your
            doorstep. We are committed to providing
            comfort, dignity, and quality care for
            every individual.
          </p>

          <div className="btns">
            <Button to="/contact">Book Care Now</Button>
            <Button to="/services" variant="line">
              Explore Our Services
            </Button>
          </div>

          <div className="pills">
            <span><Heart size={15} /> Compassionate Care</span>
            <span><UserCheck size={15} /> Professional Support</span>
            <span><ClipboardList size={15} /> Personalized Care</span>
          </div>

        </div>

        {/* Healthcare Image Collage */}
        <div className="collage">

          <div className="photo c-a">
            <img
              src={`${IMG}healthcare-hero.jpg`}
              alt="Indian nurse providing compassionate elderly care"
              fetchPriority="high"
            />
          </div>

          <div className="photo c-b">
            <img
              src={`${IMG}caregiver-1.jpg`}
              alt="Professional healthcare caregiver"
              loading="lazy"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
