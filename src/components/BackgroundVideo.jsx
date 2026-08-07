import { useEffect, useRef } from 'react';
import { site } from '../data/portfolio';

function makeParticles() {
  const colors = ['rgba(36, 250, 75, ', 'rgba(92, 215, 242, ', 'rgba(255, 107, 92, '];
  return Array.from({ length: 78 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.6 + Math.random() * 1.9,
    vx: (Math.random() - 0.5) * 0.0018,
    vy: (Math.random() - 0.5) * 0.0018,
    color: colors[Math.floor(Math.random() * colors.length)],
    phase: Math.random() * Math.PI * 2,
  }));
}

export default function BackgroundVideo() {
  const canvasRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return undefined;

    if (site.heroVideo.src) {
      video.src = site.heroVideo.src;
      video.play().catch(() => {});
      const pauseWhenHidden = () => {
        if (document.hidden) video.pause();
        else video.play().catch(() => {});
      };
      document.addEventListener('visibilitychange', pauseWhenHidden);
      const io = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!document.hidden) video.play().catch(() => {});
      }, { threshold: 0.01 });
      io.observe(video);
      return () => {
        document.removeEventListener('visibilitychange', pauseWhenHidden);
        io.disconnect();
        video.pause();
      };
    }

    if (!canvas.captureStream || !video.play) return undefined;

    const width = 960;
    const height = 540;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    const particles = makeParticles();
    let frame = 0;
    let raf = 0;

    let isCanvasVisible = true;
    const io = new IntersectionObserver(([entry]) => {
      isCanvasVisible = entry.isIntersecting;
    }, { threshold: 0.01 });
    io.observe(video);

    const draw = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      const gradient = ctx.createRadialGradient(width * 0.72, height * 0.32, 30, width * 0.72, height * 0.32, width * 0.55);
      gradient.addColorStop(0, 'rgba(92, 215, 242, 0.12)');
      gradient.addColorStop(0.45, 'rgba(18, 28, 38, 0.05)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = 'rgba(160, 190, 200, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 40) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y <= height; y += 40) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.rotate(frame * 0.00018);
      ctx.strokeStyle = 'rgba(36, 250, 75, 0.09)';
      ctx.beginPath();
      for (let i = 0; i < 5; i += 1) {
        const radius = 90 + i * 64 + Math.sin(frame * 0.008 + i) * 12;
        ctx.moveTo(radius, 0);
        ctx.lineTo(-radius, 0);
      }
      ctx.stroke();
      ctx.restore();

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = 1;
        if (p.x > 1) p.x = 0;
        if (p.y < 0) p.y = 1;
        if (p.y > 1) p.y = 0;

        const pulse = 0.45 + Math.sin(frame * 0.025 + p.phase) * 0.35;
        ctx.fillStyle = `${p.color}${pulse.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = 'rgba(92, 215, 242, 0.5)';
      ctx.fillRect(width * 0.18, 0, 1, height);
      ctx.fillStyle = 'rgba(36, 250, 75, 0.38)';
      ctx.fillRect(0, height * 0.72, width, 1);

      if (frame % 3 === 0) {
        const scanY = ((frame * 2.4) % (height + 120)) - 60;
        ctx.fillStyle = 'rgba(36, 250, 75, 0.055)';
        ctx.fillRect(0, scanY, width, 70);
      }

      if (isCanvasVisible && !document.hidden) {
        raf = requestAnimationFrame(draw);
      }
    };

    video.muted = true;
    video.autoplay = true;
    video.loop = true;
    video.playsInline = true;
    video.srcObject = canvas.captureStream(24);
    video.play().catch(() => {});
    draw();

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="hero-video-canvas" aria-hidden="true" />
      <video
        ref={videoRef}
        className="hero-video"
        muted
        loop
        playsInline
        autoPlay
        aria-hidden="true"
      />
      <div className="hero-video-fallback" aria-hidden="true" />
    </>
  );
}
