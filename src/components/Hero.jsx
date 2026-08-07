import { useState } from 'react';
import { ArrowDown, ArrowUpRight, X } from 'lucide-react';
import { site } from '../data/portfolio';
import BackgroundVideo from './BackgroundVideo';

export default function Hero() {
  const [portfolioOpen, setPortfolioOpen] = useState(false);

  return (
    <section id="home" className="hero">
      <BackgroundVideo />
      <div className="hero__noise" aria-hidden="true" />
      <div className="shell hero__inner">
        <div className="hero__topline" data-intro="topline">
          <span className="eyebrow">
            <i />
            UI / VISUAL DESIGN PORTFOLIO
          </span>
        </div>

        <div className="hero__copy">
          <p className="hero__role" data-intro="role">{site.role}</p>
          <img className="hero__name-image" src="/hero-name.png" alt={site.name} data-intro="name" />
          <div className="hero__actions" data-intro="actions">
            <button
              className="btn btn--primary"
              type="button"
              onClick={() => setPortfolioOpen(true)}
            >
              查看作品集
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <a className="hero__scroll" href="#profile" aria-label="向下滚动">
        <span>SCROLL</span>
        <ArrowDown size={16} />
      </a>

      {portfolioOpen ? (
        <div className="modal-backdrop portfolio-backdrop" onClick={() => setPortfolioOpen(false)}>
          <div
            className="modal portfolio-viewer"
            role="dialog"
            aria-modal="true"
            aria-label="查看作品集"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal__close"
              type="button"
              aria-label="关闭作品集"
              onClick={() => setPortfolioOpen(false)}
            >
              <X size={18} />
            </button>
            <iframe
              className="portfolio-viewer__frame"
              src="/作品集.pdf#toolbar=0&navpanes=0&view=FitH"
              title="徐赫璘作品集"
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
