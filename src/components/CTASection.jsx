
import { Button, Reveal } from './Common';

export default function CTASection({
  title = 'How Can We Help Your Family?',
  text = 'Compassionate care and professional healthcare support, right at your home.',
  label = 'Get In Touch With Care Team',
  to = '/contact'
}) {
  return (
    <section className="cta cta-image">
      <div className="cta-overlay">
        <div className="wrap">
          <Reveal>
            <span className="cta-subtitle">
              COMPASSIONATE CARE IN YOUR HOME
            </span>

            <h2>{title}</h2>

            <p>{text}</p>

            <Button to={to}>{label}</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
