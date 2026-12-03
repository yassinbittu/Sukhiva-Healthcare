
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send } from 'lucide-react';

import { services } from '../data/services';
import { contact } from '../data/contact';

const rules = {
  name: (v) => v.trim().length >= 2 || 'Please enter your name',

  phone: (v) =>
    /^(\+91[\s-]?)?[6-9]\d{9}$/.test(v.trim()) ||
    'Enter a valid 10-digit Indian mobile number',

  email: (v) =>
    !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ||
    'Enter a valid email address',

  service: (v) => !!v || 'Please select a service',

  message: (v) =>
    v.trim().length >= 10 ||
    'Please add a short message (at least 10 characters)',
};

const F = ({ k, label, req, e, children }) => (
  <div className={`f ${k === 'message' ? 'full' : ''}`}>
    <label htmlFor={k}>
      {label}{req && <b> *</b>}
    </label>
    {children}
    <span className="err" role="alert">{e[k]}</span>
  </div>
);

export default function ContactForm() {
  const [params] = useSearchParams();

  const [vals, setVals] = useState({
    name: '',
    phone: '',
    email: '',
    service: params.get('service') || '',
    message: '',
  });

  const [errs, setErrs] = useState({});
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) =>
    setVals((prev) => ({ ...prev, [k]: e.target.value }));

  const check = (k) => {
    const r = rules[k](vals[k]);

    setErrs((prev) => ({
      ...prev,
      [k]: r === true ? '' : r,
    }));

    return r === true;
  };

  const submit = (e) => {
    e.preventDefault();
    setStatus(null);

    const valid = Object.keys(rules).map(check).every(Boolean);

    if (!valid) {
      setStatus({
        ok: false,
        text: 'Please correct the highlighted fields.',
      });
      return;
    }

    if (!contact.whatsappLink) {
      setStatus({
        ok: false,
        text: 'WhatsApp contact number is not configured.',
      });
      return;
    }

    setBusy(true);

    const message = `
Hello Sukhiva Healthcare!

I would like to enquire about your healthcare services.

Customer Details:
-------------------------
Name: ${vals.name}
Phone: ${vals.phone}
Email: ${vals.email || 'Not provided'}

Required Service: ${vals.service}

Message:
${vals.message}

-------------------------
Sent through Sukhiva Healthcare Website.
    `.trim();

    const whatsappURL =
      `${contact.whatsappLink}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp with the customer's enquiry
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');

    setStatus({
      ok: true,
      text: 'WhatsApp is opening with your enquiry. Please press Send in WhatsApp to complete your enquiry.',
    });

    setBusy(false);
  };

  const common = (k) => ({
    id: k,
    name: k,
    value: vals[k],
    onChange: set(k),
    onBlur: () => check(k),
    className: errs[k] ? 'bad' : '',
    'aria-invalid': !!errs[k],
  });

  return (
    <form className="formbox" onSubmit={submit} noValidate>

      <F e={errs} k="name" label="Name" req>
        <input {...common('name')} autoComplete="name" />
      </F>

      <F e={errs} k="phone" label="Phone Number" req>
        <input
          {...common('phone')}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="10-digit mobile"
        />
      </F>

      <F e={errs} k="email" label="Email">
        <input
          {...common('email')}
          type="email"
          autoComplete="email"
          placeholder="Your email address"
        />
      </F>

      <F e={errs} k="service" label="Required Service" req>
        <select {...common('service')}>
          <option value="">Select a service</option>

          {services.map((s) => (
            <option key={s.id} value={s.title}>
              {s.title}
            </option>
          ))}

          <option value="Not sure yet">Not sure yet</option>
        </select>
      </F>

      <F e={errs} k="message" label="Message" req>
        <textarea
          {...common('message')}
          rows={4}
          placeholder="Tell us how we can help..."
        />
      </F>

      {status && (
        <div
          className={`msg ${status.ok ? 'ok' : 'no'}`}
          role="alert"
        >
          {status.text}
        </div>
      )}

      <button
        className="btn btn-orange"
        disabled={busy}
        type="submit"
      >
        <Send size={16} />
        {busy ? 'Opening WhatsApp...' : 'Send Enquiry'}
      </button>

    </form>
  );
}
