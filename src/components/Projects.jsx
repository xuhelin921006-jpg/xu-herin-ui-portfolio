import { useEffect } from 'react';
import { projects } from '../data/portfolio';
import BorderGlow from './BorderGlow';
import { ChargingMockup } from './Mockups';
import Reveal from './Reveal';

const visuals = {
  charge: (
    <video
      className="project-visual-video"
      src="/project-charge.mp4"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label="立马订甲壳充项目界面"
    />
  ),
  hydrant: (
    <video
      className="project-visual-video"
      src="/project-hydrant.mp4"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label="消防栓管理平台项目界面"
    />
  ),
  police: (
    <video
      className="project-visual-video"
      src="/project-police.mp4"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label="派出所警员能量水晶系统项目界面"
    />
  ),
};

export default function Projects() {
  useEffect(() => {
    const videos = Array.from(document.querySelectorAll('.project-visual-video'));
    if (!videos.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.muted = true;
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { rootMargin: '160px 0px', threshold: 0.01 },
    );

    videos.forEach((video) => {
      video.muted = true;
      observer.observe(video);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="section projects">
      <div className="shell">
        <Reveal className="section__head section__head--split">
          <div>
            <span className="eyebrow">
              <i />
              02 / SELECTED WORKS
            </span>
            <h2>精选项目</h2>
          </div>
        </Reveal>

        <div className="projects__list">
          {projects.map((project, index) => {
            const content = (
              <>
                <div className="project-card__content">
                  <div className="project-card__topline">
                    <span>{project.index}</span>
                    <span>{project.category}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p className="project-card__meta">
                    {project.meta}
                  </p>
                  <p className="project-card__desc">{project.description}</p>

                  <div className="project-card__metrics">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <strong>{metric.value}</strong>
                        <span>{metric.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="project-card__visual">
                  {visuals[project.visual]}
                </div>
              </>
            );

            return (
              <Reveal className="project-card-outer" delay={index * 60} key={project.id}>
                <BorderGlow
                  className={`project-card project-card-glow ${
                    index % 2 === 1 ? 'project-card--reverse' : ''
                  }`}
                  backgroundColor="#050505"
                  borderRadius={8}
                  glowColor="140 100 55"
                  glowRadius={34}
                  glowIntensity={0.9}
                  coneSpread={28}
                  edgeSensitivity={35}
                  fillOpacity={0.22}
                  colors={['#24FA4B', '#5CD7F2', '#FFFFFF']}
                >
                  {content}
                </BorderGlow>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
