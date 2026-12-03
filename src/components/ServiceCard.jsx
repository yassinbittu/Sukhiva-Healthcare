
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  PersonStanding,
  Stethoscope,
  BedDouble,
  Bandage,
  Activity,
  Heart
} from 'lucide-react';

import { Reveal } from './Common';

const icons = {
  PersonStanding,
  Stethoscope,
  BedDouble,
  Bandage,
  Activity,
};

export default function ServiceCard({ service: s, detailed = false, delay = 0 }) {
  const Icon = icons[s.icon] || Heart;

  return (
    <Reveal delay={delay} className="fill">
      <article id={s.id} className={`card ${detailed ? 'card-d' : ''}`}>

        <div className="card-img">
          <img
            src={`/images/images-blogs/${s.image}`}
            alt={`${s.title} at Sukhiva Healthcare`}
            loading="lazy"
          />
        </div>

        <div className="ico">
          <Icon size={24} />
        </div>

        <h3>{s.title}</h3>

        <p>{detailed ? s.description : s.short}</p>

        {detailed && (
          <ul className="ticks">
            {s.benefits.map((b) => (
              <li key={b}>
                <Check size={15} />
                {b}
              </li>
            ))}
          </ul>
        )}

        {detailed ? (
          <Link
            className="more"
            to={`/contact?service=${encodeURIComponent(s.title)}`}
          >
            Enquire <ArrowRight size={16} />
          </Link>
        ) : (
          <Link className="more" to={`/services#${s.id}`}>
            Learn More <ArrowRight size={16} />
          </Link>
        )}

      </article>
    </Reveal>
  );
}
