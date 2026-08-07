import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { navItems, site } from '../data/portfolio';
import GooeyNav from './GooeyNav';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!contactOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setContactOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [contactOpen]);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="shell nav__inner">
        <a className="brand" href="#home" aria-label="返回首页">
          <span className="brand__mark">徐</span>
          <span className="brand__text">
            <strong>{site.name}</strong>
            <small>{site.englishName} / UI DESIGN</small>
          </span>
        </a>

        <nav
          className={`nav__links ${open ? 'nav__links--open' : ''}`}
          aria-label="主导航"
          onClick={() => setOpen(false)}
        >
          <GooeyNav
            items={navItems}
            initialActiveIndex={0}
            particleCount={8}
            particleDistances={[70, 8]}
            particleR={100}
            animationTime={600}
            timeVariance={300}
            colors={[1, 2, 1, 2, 1, 2, 1, 2]}
          />
        </nav>

        <button
          className="nav__contact"
          type="button"
          onClick={() => setContactOpen(true)}
        >
          <Phone size={16} strokeWidth={1.8} />
          <span>联系我</span>
        </button>
        <button
          className="nav__toggle"
          type="button"
          aria-label={open ? '关闭菜单' : '打开菜单'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {contactOpen ? (
        <div className="modal-backdrop" onClick={() => setContactOpen(false)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label="联系我"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal__close"
              type="button"
              aria-label="关闭弹窗"
              onClick={() => setContactOpen(false)}
            >
              <X size={18} />
            </button>
            <span className="eyebrow">
              <i />
              CONTACT
            </span>
            <h2>联系我</h2>
            <a className="modal__phone" href={site.phoneHref}>
              <Phone size={20} />
              {site.phone}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
