import { Mail, MapPin, Phone, UserRound } from 'lucide-react';
import { experiences, profile, site } from '../data/portfolio';
import CountUp from './CountUp';
import Reveal from './Reveal';
import WorkVideo from './WorkVideo';

const contactIcons = {
  电话: Phone,
  邮箱: Mail,
  城市: MapPin,
  意向: UserRound,
};

export default function Profile() {
  return (
    <section id="profile" className="section profile">
      <div className="shell">
        <Reveal className="section__head">
          <div>
            <span className="eyebrow">
              <i />
              {profile.eyebrow}
            </span>
            <h2>{profile.title}</h2>
          </div>
          <p>{profile.lead}</p>
        </Reveal>

        <div className="profile__grid">
          <Reveal className="profile__avatar-wrap" delay={80}>
            <div className="avatar">
              <div className="avatar__frame" />
              <div className="avatar__core">
                <img className="avatar__photo" src="/avatar.png" alt={site.name} />
                <small>{site.englishName}</small>
              </div>
              <div className="avatar__badge">
                <strong>{site.years}年</strong>
                <span>设计实战</span>
              </div>
              <div className="avatar__caption">
                <span>PORTFOLIO / 2026</span>
                <small>UI · VISUAL DESIGNER</small>
              </div>
            </div>
          </Reveal>

          <Reveal className="profile__content" delay={140}>
            <p className="profile__description">{profile.description}</p>

            <div className="profile__contacts">
              {profile.contacts.map((contact) => {
                const Icon = contactIcons[contact.label] || MapPin;
                const content = (
                  <>
                    <span className="profile__contact-icon">
                      <Icon size={15} />
                    </span>
                    <span>
                      <small>{contact.label}</small>
                      <strong>{contact.value}</strong>
                    </span>
                  </>
                );
                return contact.href ? (
                  <a className="profile__contact" href={contact.href} key={contact.label}>
                    {content}
                  </a>
                ) : (
                  <div className="profile__contact" key={contact.label}>
                    {content}
                  </div>
                );
              })}
            </div>

            <div className="profile__metrics">
              {profile.metrics.map((metric, index) => (
                <Reveal className="metric-card" delay={index * 70} key={metric.label}>
                  <CountUp
                    className="metric-card__value"
                    value={metric.value}
                    suffix={metric.suffix}
                    decimals={metric.decimals || 0}
                  />
                  <span>{metric.label}</span>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="experience" delay={120}>
          <div className="experience__heading">
            <span>工作经历</span>
            <small>TRACK · 2017 — 2024 · 9 年设计实战</small>
          </div>
          <div className="experience__layout">
            <div className="timeline">
              {experiences.map((item, index) => (
              <article
                className={`timeline__item ${index % 2 === 1 ? 'timeline__item--even' : ''}`}
                key={item.company}
              >
                <div className="timeline__body">
                  <header>
                    <span>{item.role}</span>
                  </header>
                  <h3>{item.company}</h3>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
                <div className="timeline__time">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <time>{item.period}</time>
                  <span className="timeline__node" aria-hidden="true">
                    <i />
                  </span>
                </div>
              </article>
              ))}
            </div>
            <WorkVideo />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
