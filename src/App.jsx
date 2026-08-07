import { lazy, Suspense } from 'react';
import Contact from './components/Contact';
import Hero from './components/Hero';
import MotionSystem from './components/MotionSystem';
import Navbar from './components/Navbar';
import Profile from './components/Profile';
import Projects from './components/Projects';
import Strengths from './components/Strengths';

const LiquidEther = lazy(() => import('./components/LiquidEther'));

export default function App() {
  return (
    <>
      <Navbar />
      <Suspense
        fallback={<div className="page-liquid-fallback" aria-hidden="true" />}
      >
        <LiquidEther
          className="page-liquid-bg"
          style={{ position: 'fixed', inset: 0, zIndex: 0, opacity: 0.55, pointerEvents: 'none' }}
          colors={['#24FA4B', '#5CD7F2', '#FFFFFF']}
          mouseForce={14}
          cursorSize={70}
          resolution={0.35}
          autoDemo
          autoSpeed={0.6}
          autoIntensity={2.2}
          autoResumeDelay={3000}
        />
      </Suspense>
      <MotionSystem />
      <main className="page-content">
        <Hero />
        <Profile />
        <Projects />
        <Strengths />
        <Contact />
      </main>
    </>
  );
}
