import { forwardRef, useEffect, useRef, useState } from 'react';
import { TRAITS } from '../lib/scoring';
import type { EvidenceItem } from '../lib/evidence';
import type { Scores } from '../types';
import { ClassificationArt, type ArtVariant } from './CardArt';

export const CARD_W = 1080;
export const CARD_H = 1350;

interface Theme {
  bg: string;
  ink: string;
  accent: string;
  accent2: string;
  paper: string;
  tag: string;
  decor: string[];
}

const THEMES: Record<ArtVariant, Theme> = {
  snake: {
    bg: '#0C2A16', ink: '#D9FF5A', accent: '#A8FF00', accent2: '#FF3D6E', paper: '#F4FFD6',
    tag: 'SUSPICION DETECTED', decor: ['⚠️', '🐍', 'SUS?', '🔎', 'NO CAP'],
  },
  ghost: {
    bg: '#1B1035', ink: '#EDE4FF', accent: '#B9A2FF', accent2: '#25D9F5', paper: '#F1ECFF',
    tag: 'SIGNAL LOST', decor: ['👻', '...', '🫥', 'LAST SEEN', '✦'],
  },
  drama: {
    bg: '#3A0B2A', ink: '#FFF0F6', accent: '#FF2E88', accent2: '#FFE14D', paper: '#FFE9F3',
    tag: 'MAIN CHARACTER ALERT', decor: ['🎭', 'BOOM!', '⭐', '📺', 'DRAMA'],
  },
  money: {
    bg: '#12351F', ink: '#FFF7CF', accent: '#FFD400', accent2: '#00D68F', paper: '#FFFBDD',
    tag: 'FINANCIAL WARNING', decor: ['₹', '💸', 'DUE', '🪙', 'AUDIT'],
  },
  loyal: {
    bg: '#0F3A4B', ink: '#FFFCE8', accent: '#25D9F5', accent2: '#CFFF3E', paper: '#F0FDFF',
    tag: 'FRIENDSHIP VERIFIED', decor: ['💖', '✨', 'BESTIE', '🛡️', '100%'],
  },
  chaos: {
    bg: '#2A0E4A', ink: '#FFF6E5', accent: '#FF7A1A', accent2: '#CFFF3E', paper: '#FFF1E0',
    tag: 'CHAOS CONFIRMED', decor: ['⚡', '😂', 'WTF', '🌀', 'LOL'],
  },
  partner: {
    bg: '#0B2B33', ink: '#E6FFFB', accent: '#00E0B8', accent2: '#FF5C8A', paper: '#E6FFFB',
    tag: 'TWO IDIOTS. ONE PLAN.', decor: ['🤝', '02', '🕵️', '⚔️', 'GETAWAY'],
  },
  gossip: {
    bg: '#33103A', ink: '#FFF0F6', accent: '#FF5CA8', accent2: '#FFE14D', paper: '#FFF0F8',
    tag: 'SECRET BREACH', decor: ['📢', '👀', 'SAID WHO?', '🤫', 'LEAK'],
  },
};

interface ResultCardProps {
  friend: string;
  investigator: string;
  scores: Scores;
  displayTitle: string;
  emoji: string;
  verdict: string;
  theme: ArtVariant;
  evidence: EvidenceItem[];
  caseNumber: string;
  date: string;
}

function Burst({ color, ink }: { color: string; ink: string }) {
  const pts = Array.from({ length: 44 }, (_, i) => {
    const x = (i / 44) * 820;
    const y = i % 2 === 0 ? 4 : 36;
    return `${x},${y}`;
  }).join(' ');
  return (
    <svg className="vc-burst" viewBox="0 0 820 76" preserveAspectRatio="none" aria-hidden="true">
      <polygon points={pts} fill={color} stroke={ink} strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

export const ResultCard = forwardRef<HTMLDivElement, ResultCardProps>(function ResultCard(
  { friend, investigator, scores, displayTitle, emoji, verdict, theme, evidence, caseNumber, date },
  ref,
) {
  const shellRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const t = THEMES[theme];

  useEffect(() => {
    const el = shellRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / CARD_W || 1);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const nameSize = friend.length > 16 ? 62 : friend.length > 11 ? 76 : friend.length > 7 ? 92 : 108;
  const verdictSize = verdict.length > 110 ? 34 : verdict.length > 80 ? 39 : 45;

  return (
    <div ref={shellRef} className="vc-shell" style={{ height: CARD_H * scale }}>
      <div className="vc-scaler" style={{ transform: `scale(${scale})` }}>
        <div ref={ref} className="viral-card" style={{ width: CARD_W, height: CARD_H, background: t.bg, color: t.ink }}>
          <div className="vc-texture" style={{ backgroundImage: `radial-gradient(${t.ink} 1.6px, transparent 1.6px)` }} />

          <div className="vc-top" style={{ borderBottomColor: t.ink }}>
            <div className="vc-brand">
              <span className="vc-brand-mark" style={{ background: t.accent, color: t.bg, borderColor: t.ink }}>FBI</span>
              <span>FRIENDSHIP FBI <i style={{ color: t.accent2 }}>// INVESTIGATION UNIT</i></span>
            </div>
            <div className="vc-case-no">CASE #{caseNumber}</div>
          </div>

          <div className="vc-case-stamp" style={{ borderColor: t.accent, color: t.accent, boxShadow: `6px 6px 0 ${t.ink}` }}>
            CASE CLOSED
          </div>

          <div className="vc-name-label" style={{ color: t.accent2 }}>SUSPECT UNDER INVESTIGATION</div>
          <div className="vc-name" style={{ fontSize: nameSize, color: t.accent, textShadow: `6px 6px 0 ${t.ink}` }}>
            {friend}
          </div>

          <div className="vc-class">
            <Burst color={t.accent2} ink={t.ink} />
            <div
              className="vc-class-plaque"
              style={{ background: '#1B1035', borderColor: t.accent, boxShadow: `6px 6px 0 ${t.accent2}` }}
            >
              <div
                className="vc-class-text"
                style={{ color: '#FFFFFF', fontFamily: "'Bricolage Grotesque', 'Arial Black', Impact, sans-serif", fontWeight: 900, textShadow: '0 2px 0 rgba(0,0,0,.45)' }}
              >{displayTitle}</div>
            </div>
            <span className="vc-class-emoji" style={{ borderColor: t.ink, background: t.accent, boxShadow: `5px 5px 0 ${t.ink}` }}>{emoji}</span>
          </div>

          <div className="vc-art-frame" style={{ background: t.paper, borderColor: t.ink, boxShadow: `12px 12px 0 ${t.ink}` }}>
            <ClassificationArt variant={theme} />
            <div className="vc-art-tag" style={{ borderColor: t.ink, background: t.accent, color: t.bg }}>{t.tag}</div>
          </div>

          <div className="vc-verdict" style={{ background: t.paper, color: t.bg, borderColor: t.ink, boxShadow: `10px 10px 0 ${t.accent2}` }}>
            <div className="vc-verdict-label" style={{ color: t.accent }}>THE VERDICT</div>
            <div className="vc-verdict-text" style={{ fontSize: verdictSize }}>“{verdict}”</div>
          </div>

          <div className="vc-section-title" style={{ top: 735 }}>
            <span style={{ color: t.accent2 }}>TRAIT SCAN // 08 SIGNALS</span>
            <span style={{ color: t.accent }}>THE DAMAGE REPORT</span>
          </div>

          <div className="vc-trait-grid">
            {TRAITS.map((trait) => {
              const value = scores[trait.key];
              const filled = Math.round(value / 10);
              return (
                <div className="vc-trait" key={trait.key} style={{ borderColor: t.ink, background: 'rgba(255,255,255,.07)' }}>
                  <span className="vc-trait-icon" aria-hidden="true">{trait.emoji}</span>
                  <span className="vc-trait-name">{trait.label}</span>
                  <span className="vc-pixels">
                    {Array.from({ length: 10 }, (_, i) => (
                      <i key={i} style={{ background: i < filled ? t.accent : 'rgba(255,255,255,.18)', borderColor: t.ink }} />
                    ))}
                  </span>
                  <b className="vc-trait-value" style={{ color: t.accent2 }}>{value}%</b>
                </div>
              );
            })}
          </div>

          <div className="vc-section-title" style={{ top: 990 }}>
            <span style={{ color: t.accent2 }}>EXHIBITS A–C // WHAT {friend.toUpperCase()} ACTUALLY SAID</span>
            <span style={{ color: t.accent }}>RECEIPTS</span>
          </div>

          <div className="vc-evidence-grid">
            {evidence.map((item, i) => (
              <div className="vc-note" key={i} style={{ background: i === 1 ? t.paper : '#FFFDF7', color: t.bg, borderColor: t.ink, boxShadow: `6px 6px 0 ${t.ink}`, transform: `rotate(${i === 0 ? -2 : i === 2 ? 2 : 0}deg)` }}>
                <div className="vc-note-tag" style={{ background: t.accent, color: t.bg, borderColor: t.ink }}>{item.tag}</div>
                <div className="vc-note-quote">{item.quote}</div>
                <div className="vc-note-note">{item.note}</div>
              </div>
            ))}
          </div>

          <div className="vc-final" style={{ borderColor: t.accent2, color: t.accent2 }}>
            <span className="vc-final-badge" style={{ background: t.accent, color: t.bg, borderColor: t.ink, boxShadow: `4px 4px 0 ${t.ink}` }}>
              VERIFIED {emoji}
            </span>
            <span>INVESTIGATED BY {investigator.toUpperCase()} · {date}</span>
          </div>

          <div className="vc-bottom" style={{ color: t.ink, opacity: .72 }}>
            FRIENDSHIPFBI.COM · NO FRIENDSHIPS WERE HARMED (PROBABLY) · SHARE THE CHAOS
          </div>
        </div>
      </div>
    </div>
  );
});
