
import { Phone, MessageCircle, Mail, MapPin, Map } from 'lucide-react';

import { contact } from '../data/contact';
import PageHead from '../components/PageHead';
import ContactForm from '../components/ContactForm';
import { site } from '../config/site';
import { usePageTitle } from '../hooks/hooks';

export default function Contact() {
  usePageTitle(
    'Contact Us',
    'Contact Sukhiva Healthcare to discuss your home healthcare needs.'
  );

  const rows = [
    {
      icon: Phone,
      label: 'Phone',
      value: contact.phone,
      link: `tel:${contact.phoneLink}`,
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: contact.whatsapp,
      link: contact.whatsappLink,
    },
    {
      icon: Mail,
      label: 'Email',
      value: contact.email,
      link: contact.email ? `mailto:${contact.email}` : '',
    },
    {
      icon: MapPin,
      label: 'Office Address',
      value: contact.address,
    },
    {
      icon: Map,
      label: 'Service Locations',
      value: contact.serviceLocations.join(', '),
    },
  ];

  return (
    <>
      <PageHead
        title="Contact Us"
        sub="Let us help you find the right care."
      />

      <section>
        <div className="wrap two contact-layout">

          <div>
            {rows
              .filter((item) => item.value)
              .map(({ icon: Icon, label, value, link }) => (
                <div className="crow" key={label}>
                  <span className="ico">
                    <Icon size={22} />
                  </span>

                  <div>
                    <b>{label}</b>
                    <p>
                      {link ? (
                        <a
                          href={link}
                          target={label === 'WhatsApp' ? '_blank' : undefined}
                          rel={
                            label === 'WhatsApp'
                              ? 'noopener noreferrer'
                              : undefined
                          }
                        >
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </p>
                  </div>
                </div>
              ))}

            {site.mapsEmbedUrl ? (
              <iframe
                className="map"
                src={site.mapsEmbedUrl}
                title="Office location"
                loading="lazy"
              />
            ) : (
              <div className="ph map">
                <Map size={30} />
                <span>Google Maps location coming soon</span>
              </div>
            )}
          </div>

          <div>
            <h2>Send Us an Enquiry</h2>
            <ContactForm />
          </div>

        </div>
      </section>
    </>
  );
}
