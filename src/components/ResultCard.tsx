import { forwardRef, useEffect, useRef, useState } from 'react';
import { TRAITS } from '../lib/scoring';
import type { EvidenceItem } from '../lib/evidence';
import type { Scores } from '../types';
import { useLang } from '../lib/i18n';
import { ClassificationArt, type ArtVariant } from './CardArt';

export const CARD_W = 1080;
export const CARD_H = 1350;

const TAMIL_FONT = "'Noto Sans Tamil', 'Bricolage Grotesque', 'Arial Black', Arial, sans-serif";

interface Theme {
  bg: string;
  ink: string;
  accent: string;
  accent2: string;
  paper: string;
}

const THEMES: Record<ArtVariant, Theme> = {
  snake: { bg: '#0C2A16', ink: '#D9FF5A', accent: '#A8FF00', accent2: '#FF3D6E', paper: '#F4FFD6' },
  ghost: { bg: '#1B1035', ink: '#EDE4FF', accent: '#B9A2FF', accent2: '#25D9F5', paper: '#F1ECFF' },
  drama: { bg: '#3A0B2A', ink: '#FFF0F6', accent: '#FF2E88', accent2: '#FFE14D', paper: '#FFE9F3' },
  money: { bg: '#12351F', ink: '#FFF7CF', accent: '#FFD400', accent2: '#00D68F', paper: '#FFFBDD' },
  loyal: { bg: '#0F3A4B', ink: '#FFFCE8', accent: '#25D9F5', accent2: '#CFFF3E', paper: '#F0FDFF' },
  chaos: { bg: '#2A0E4A', ink: '#FFF6E5', accent: '#FF7A1A', accent2: '#CFFF3E', paper: '#FFF1E0' },
  partner: { bg: '#0B2B33', ink: '#E6FFFB', accent: '#00E0B8', accent2: '#FF5C8A', paper: '#E6FFFB' },
  gossip: { bg: '#33103A', ink: '#FFF0F6', accent: '#FF5CA8', accent2: '#FFE14D', paper: '#FFF0F8' },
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
  const { t, lang } = useLang();
  const shellRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const palette = THEMES[theme];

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
        <div ref={ref} className="viral-card" style={{ width: CARD_W, height: CARD_H, background: palette.bg, color: palette.ink }}>
          <div className="vc-texture" style={{ backgroundImage: `radial-gradient(${palette.ink} 1.6px, transparent 1.6px)` }} />

          <div className="vc-top" style={{ borderBottomColor: palette.ink }}>
            <div className="vc-brand">
              <span className="vc-brand-mark" style={{ background: palette.accent, color: palette.bg, borderColor: palette.ink }}>FBI</span>
              <span>{t('cardBrand')} <i style={{ color: palette.accent2 }}>{t('cardUnit')}</i></span>
            </div>
            <div className="vc-case-no">{t('caseNo', { n: caseNumber })}</div>
          </div>

          <div className="vc-case-stamp" style={{ borderColor: palette.accent, color: palette.accent, boxShadow: `6px 6px 0 ${palette.ink}` }}>
            {t('caseClosed')}
          </div>

          <div className="vc-name-label" style={{ color: palette.accent2 }}>{t('suspectLabel')}</div>
          <div className="vc-name" style={{ fontSize: nameSize, color: palette.accent, textShadow: `6px 6px 0 ${palette.ink}` }}>
            {friend}
          </div>

          <div className="vc-class">
            <Burst color={palette.accent2} ink={palette.ink} />
            <div
              className="vc-class-plaque"
              style={{ background: '#1B1035', borderColor: palette.accent, boxShadow: `6px 6px 0 ${palette.accent2}` }}
            >
              <div
                className="vc-class-text"
                style={{ color: '#FFFFFF', fontFamily: TAMIL_FONT, fontWeight: 900, textShadow: '0 2px 0 rgba(0,0,0,.45)' }}
              >{displayTitle}</div>
            </div>
            <span className="vc-class-emoji" style={{ borderColor: palette.ink, background: palette.accent, boxShadow: `5px 5px 0 ${palette.ink}` }}>{emoji}</span>
          </div>

          <div className="vc-art-frame" style={{ background: palette.paper, borderColor: palette.ink, boxShadow: `12px 12px 0 ${palette.ink}` }}>
            <ClassificationArt variant={theme} />
            <div className="vc-art-tag" style={{ borderColor: palette.ink, background: palette.accent, color: palette.bg }}>{t(`tag_${theme}`)}</div>
          </div>

          <div className="vc-verdict" style={{ background: palette.paper, color: palette.bg, borderColor: palette.ink, boxShadow: `10px 10px 0 ${palette.accent2}` }}>
            <div className="vc-verdict-label" style={{ color: palette.accent }}>{t('verdictLabel')}</div>
            <div className="vc-verdict-text" style={{ fontSize: verdictSize }}>“{verdict}”</div>
          </div>

          <div className="vc-section-title" style={{ top: 735 }}>
            <span style={{ color: palette.accent2 }}>{t('traitScan')}</span>
            <span style={{ color: palette.accent }}>{t('damageReport')}</span>
          </div>

          <div className="vc-trait-grid">
            {TRAITS.map((trait) => {
              const value = scores[trait.key];
              const filled = Math.round(value / 10);
              return (
                <div className="vc-trait" key={trait.key} style={{ borderColor: palette.ink, background: 'rgba(255,255,255,.07)' }}>
                  <span className="vc-trait-icon" aria-hidden="true">{trait.emoji}</span>
                  <span className="vc-trait-name">{trait.label[lang]}</span>
                  <span className="vc-pixels">
                    {Array.from({ length: 10 }, (_, i) => (
                      <i key={i} style={{ background: i < filled ? palette.accent : 'rgba(255,255,255,.18)', borderColor: palette.ink }} />
                    ))}
                  </span>
                  <b className="vc-trait-value" style={{ color: palette.accent2 }}>{value}%</b>
                </div>
              );
            })}
          </div>

          <div className="vc-section-title" style={{ top: 990 }}>
            <span style={{ color: palette.accent2 }}>{t('exhibits', { name: friend.toUpperCase() })}</span>
            <span style={{ color: palette.accent }}>{t('receipts')}</span>
          </div>

          <div className="vc-evidence-grid">
            {evidence.map((item, i) => (
              <div className="vc-note" key={i} style={{ background: i === 1 ? palette.paper : '#FFFDF7', color: palette.bg, borderColor: palette.ink, boxShadow: `6px 6px 0 ${palette.ink}`, transform: `rotate(${i === 0 ? -2 : i === 2 ? 2 : 0}deg)` }}>
                <div className="vc-note-tag" style={{ background: palette.accent, color: palette.bg, borderColor: palette.ink }}>{item.tag}</div>
                <div className="vc-note-quote">{item.quote}</div>
                <div className="vc-note-note">{item.note}</div>
              </div>
            ))}
          </div>

          <div className="vc-final" style={{ borderColor: palette.accent2, color: palette.accent2 }}>
            <span className="vc-final-badge" style={{ background: palette.accent, color: palette.bg, borderColor: palette.ink, boxShadow: `4px 4px 0 ${palette.ink}` }}>
              {t('verified', { emoji })}
            </span>
            <span>{t('investigatedBy', { name: investigator.toUpperCase(), date })}</span>
          </div>

          <div className="vc-bottom" style={{ color: palette.ink, opacity: .72 }}>
            {t('cardFooter')}
          </div>
        </div>
      </div>
    </div>
  );
});