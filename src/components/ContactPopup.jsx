
import { useEffect, useState } from 'react';
import {
  X,
  HeartHandshake,
  ShieldCheck,
  Phone,
  Send,
} from 'lucide-react';

import { services } from '../data/services';
import { contact } from '../data/contact';

export default function ContactPopup() {
  const [open, setOpen] = useState(true);
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    city: '',
    message: '',
  });

  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEscape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const update = (e) => {
    setValues({
      ...values,
      [e.target.name]: e.target.value,
    });
  };

  const submit = (e) => {
    e.preventDefault();
    setError('');

    if (values.name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }

    if (!/^[6-9]\d{9}$/.test(values.phone.replace(/[\s-]/g, ''))) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!values.service) {
      setError('Please select a healthcare service.');
      return;
    }

    if (!values.city.trim()) {
      setError('Please enter your city.');
      return;
    }

    if (!contact.whatsappLink) {
      setError('WhatsApp number is not configured.');
      return;
    }

    const message = `
Hello Sukhiva Healthcare!

I would like to book a healthcare service.

Name: ${values.name}
Email: ${values.email || 'Not provided'}
Phone: ${values.phone}
Service: ${values.service}
City: ${values.city}

Message: ${values.message || 'No additional message'}

Thank you.
    `.trim();

    const url = `${contact.whatsappLink}?text=${encodeURIComponent(message)}`;

    window.open(url, '_blank', 'noopener,noreferrer');

    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      className="booking-overlay"
      onClick={() => setOpen(false)}
    >
      <div
        className="booking-popup"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
      >

        {/* Left Information Panel */}

        <div className="booking-side">

          <div className="booking-brand">
            <img src="/images/logo.png" alt="Sukhiva Healthcare" />
          </div>

          <div className="booking-side-content">

            <div className="booking-icon">
              <HeartHandshake size={48} />
            </div>

            <span>YOUR FAMILY, OUR PRIORITY</span>

            <h2>Care That Comes Home.</h2>

            <p>
              Compassionate healthcare and professional
              support for your loved ones, right at home.
            </p>

            <div className="booking-trust">
              <ShieldCheck size={22} />
              <span>Personalized Healthcare Support</span>
            </div>

            <div className="booking-trust">
              <HeartHandshake size={22} />
              <span>Care With Dignity and Compassion</span>
            </div>

          </div>

          <div className="booking-side-bottom">
            Quality Care. Better Life.
          </div>

        </div>

        {/* Right Contact Form */}

        <div className="booking-form-area">

          <button
            className="booking-close"
            onClick={() => setOpen(false)}
            aria-label="Close popup"
            type="button"
          >
            <X size={25} />
          </button>

          <div className="booking-form-heading">
            <span className="eyebrow">WE ARE HERE TO HELP</span>
            <h2 id="booking-title">Book A Service</h2>
            <p>Tell us your requirements. Our team will assist you.</p>
          </div>

          <form onSubmit={submit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name *"
              value={values.name}
              onChange={update}
              required
            />

            <div className="booking-row">

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={values.email}
                onChange={update}
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number *"
                value={values.phone}
                onChange={update}
                required
              />

            </div>

            <div className="booking-row">

              <select
                name="service"
                value={values.service}
                onChange={update}
                required
              >
                <option value="">Select Service *</option>

                {services.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>

              <input
                type="text"
                name="city"
                placeholder="Your City *"
                value={values.city}
                onChange={update}
                required
              />

            </div>

            <textarea
              name="message"
              rows="4"
              placeholder="Tell us how we can help..."
              value={values.message}
              onChange={update}
            />

            {error && (
              <p className="booking-error" role="alert">
                {error}
              </p>
            )}

            <button className="booking-submit" type="submit">
              <Phone size={17} />
              BOOK NOW
              <Send size={16} />
            </button>

          </form>

          <p className="booking-footer-text">
            <ShieldCheck size={15} />
            Your enquiry matters to us. We are happy to help.
          </p>

        </div>

      </div>
    </div>
  );
}
