import { BrainCircuit, Database, Layers, Palette, Users } from 'lucide-react';
import { strengths } from '../data/portfolio';
import BorderGlow from './BorderGlow';
import Reveal from './Reveal';

const icons = {
  layers: Layers,
  palette: Palette,
  brain: BrainCircuit,
  database: Database,
  users: Users,
};

export default function Strengths() {
  return (
    <section id="strengths" className="section strengths">
      <div className="shell">
        <Reveal className="section__head section__head--split">
          <div>
            <span className="eyebrow">
              <i />
              03 / CAPABILITIES
            </span>
            <h2>个人优势</h2>
          </div>
          <p>不仅是“画界面”，而是能够从用户、业务、数据与研发约束中建立更稳定的设计判断。</p>
        </Reveal>

        <div className="strengths__grid">
          {strengths.map((strength, index) => {
            const Icon = icons[strength.icon] || Layers;
            return (
              <Reveal
                className="strength-card-outer"
                delay={(index % 3) * 70}
                key={strength.title}
              >
                <BorderGlow
                  className={`strength-card ${strength.wide ? 'strength-card--wide' : ''}`}
                  backgroundColor="#0b0b0b"
                  borderRadius={8}
                  glowColor="140 100 55"
                  glowRadius={30}
                  glowIntensity={0.8}
                  coneSpread={26}
                  edgeSensitivity={35}
                  fillOpacity={0.18}
                  colors={['#24FA4B', '#5CD7F2', '#FFFFFF']}
                >
                  <div className="strength-card__top">
                    <span className="strength-card__icon">
                      <Icon size={20} strokeWidth={1.6} />
                    </span>
                    <span className="strength-card__tag">{strength.tag}</span>
                  </div>
                  <h3>{strength.title}</h3>
                  <p>{strength.description}</p>
                  <div className="strength-card__points">
                    {strength.points.map((point) => (
                      <span key={point}>{point}</span>
                    ))}
                  </div>
                </BorderGlow>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
