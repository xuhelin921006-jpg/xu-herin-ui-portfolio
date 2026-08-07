import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function MotionSystem() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      // Opening animation
      const timeline = gsap.timeline({
        defaults: { ease: 'power4.out' },
      });

      timeline
        .set('[data-intro]', { autoAlpha: 0 })
        .fromTo(
          '[data-intro="topline"]',
          { yPercent: -90, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 1, ease: 'power3.out' },
          '-=0.75',
        )
        .fromTo(
          '[data-intro="role"]',
          { yPercent: 140, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 1.15, ease: 'expo.out' },
          '-=0.85',
        )
        .fromTo(
          '[data-intro="name"]',
          {
            yPercent: 34,
            scaleY: 1.35,
            scaleX: 0.82,
            autoAlpha: 0,
            transformOrigin: '50% 100%',
          },
          {
            yPercent: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 1.5,
            ease: 'expo.out',
          },
          '-=0.95',
        )
        .fromTo(
          '[data-intro="actions"]',
          { y: 70, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out' },
          '-=0.7',
        );

      // Section titles
      document.querySelectorAll('.section__head').forEach((head) => {
        const h2 = head.querySelector('h2');
        const eyebrow = head.querySelector('.eyebrow');
        const paragraph = head.querySelector('p');

        if (h2) {
          gsap.fromTo(
            h2,
            {
              xPercent: -52,
              autoAlpha: 0,
              clipPath: 'inset(0 100% 0 0)',
            },
            {
              xPercent: 0,
              autoAlpha: 1,
              clipPath: 'inset(0 0% 0 0)',
              duration: 1.25,
              ease: 'power4.out',
              scrollTrigger: {
                trigger: head,
                start: 'top 78%',
                once: true,
              },
            },
          );
        }

        if (eyebrow) {
          gsap.fromTo(
            eyebrow,
            { x: -48, autoAlpha: 0 },
            {
              x: 0,
              autoAlpha: 1,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: head,
                start: 'top 82%',
                once: true,
              },
            },
          );
        }

        if (paragraph) {
          gsap.fromTo(
            paragraph,
            { y: 44, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 1,
              delay: 0.12,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: head,
                start: 'top 78%',
                once: true,
              },
            },
          );
        }
      });

      // Stagger groups
      const staggerGroups = [
        '.profile__grid',
        '.profile__contacts',
        '.profile__metrics',
        '.timeline',
        '.projects__list',
        '.strengths__grid',
      ];

      staggerGroups.forEach((selector) => {
        document.querySelectorAll(selector).forEach((group) => {
          const items = [...group.children];
          if (!items.length) return;
          gsap.fromTo(
            items,
            { y: 92, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 1,
              stagger: 0.14,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: group,
                start: 'top 84%',
                once: true,
              },
            },
          );
        });
      });

      // Image and visual reveals
      document.querySelectorAll(
        '.profile-card-effect, .project-card__visual, .project-visual-image, .worker-video-wrap',
      ).forEach((el) => {
        gsap.fromTo(
          el,
          {
            clipPath: 'inset(14% 10% 14% 10%)',
            scale: 1.08,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: 1.3,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          },
        );
      });

      // Parallax
      document.querySelectorAll('.project-card__visual, .worker-video-wrap').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 6 },
          {
            yPercent: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });

    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  return <div ref={rootRef} className="motion-system" aria-hidden="true" />;
}
