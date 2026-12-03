
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  MessageCircle
} from 'lucide-react';

import { nav, site } from '../config/site';
import { services } from '../data/services';
import { contact } from '../data/contact';

const icons = {
  Instagram,
  Facebook,
  LinkedIn: Linkedin,
  YouTube: Youtube,
};

export default function Footer() {
  return (
    <footer className="footer">

      <div className="wrap fgrid">

        {/* Company Information */}

        <div>
          <div className="flogo">
            <img src="/images/logo.png" alt="Sukhiva Healthcare" />
          </div>

          <p>
            Sukhiva Healthcare is committed to compassionate,
            dependable and personalized home healthcare.
            Quality Care. Better Life.
          </p>

          <div className="soc">
            {Object.entries(site.social).map(([k, v]) => {
              const Icon = icons[k];

              if (!Icon) return null;

              return v ? (
                <a
                  key={k}
                  href={v}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={k}
                >
                  <Icon size={18} />
                </a>
              ) : (
                <span
                  key={k}
                  className="off"
                  title={`${k} link to be added`}
                >
                  <Icon size={18} />
                </span>
              );
            })}
          </div>
        </div>

        {/* Quick Links */}

        <div>
          <h4>Quick Links</h4>

          {nav.map((n) => (
            <Link key={n.to} to={n.to}>
              {n.label}
            </Link>
          ))}
        </div>

        {/* Healthcare Services */}

        <div>
          <h4>Healthcare Services</h4>

          {services.slice(0, 5).map((s) => (
            <Link key={s.id} to={`/services#${s.id}`}>
              {s.title}
            </Link>
          ))}
        </div>

        {/* Contact Details */}

        <div>
          <h4>Contact</h4>

          {contact.phone && (
            <p className="frow">
              <Phone size={16} />
              <a href={`tel:${contact.phoneLink}`}>
                {contact.phone}
              </a>
            </p>
          )}

          {contact.whatsapp && (
            <p className="frow">
              <MessageCircle size={16} />
              <a
                href={contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Us
              </a>
            </p>
          )}

          {contact.email && (
            <p className="frow">
              <Mail size={16} />
              <a href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </p>
          )}

          {contact.address && (
            <p className="frow">
              <MapPin size={16} />
              <span>{contact.address}</span>
            </p>
          )}

        </div>

      </div>

      {/* Copyright */}

      <div className="wrap bar">

        <span>
          © {new Date().getFullYear()} Sukhiva Healthcare.
          All rights reserved.
        </span>

        <span>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms and Conditions</Link>
        </span>

      </div>

    </footer>
  );
}
