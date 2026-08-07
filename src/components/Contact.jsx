import { Phone } from 'lucide-react';
import { site } from '../data/portfolio';
import Reveal from './Reveal';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact__grid" aria-hidden="true" />
      <div className="shell contact__inner">
        <Reveal className="contact__label">
          <span className="eyebrow">
            <i />
            04 / CONTACT
          </span>
          <span>2026 · AVAILABLE</span>
        </Reveal>

        <Reveal className="contact__headline">
          <h2>
            一起把复杂产品
            做成高质感体验
          </h2>
        </Reveal>

        <Reveal className="contact__cards contact__cards--single" delay={160}>
          <a className="contact__card" href={site.phoneHref}>
            <span className="contact__card-icon">
              <Phone size={16} />
            </span>
            <strong>{site.phone}</strong>
          </a>
        </Reveal>

        <footer className="contact__footer">
          <span>© 2026 {site.name} · UI / Visual Designer</span>
          <span>求职意向：UI 设计师</span>
        </footer>
      </div>
    </section>
  );
}
