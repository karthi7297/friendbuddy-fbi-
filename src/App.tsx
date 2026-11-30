import { useState, useEffect, useRef, useMemo } from 'react';
import { LangProvider, useLang } from './lib/i18n';
import { pickQuestions } from './data/questions';
import { emptyScores, applyDelta, clamp, classify, TRAITS } from './lib/scoring';
import { buildEvidence, type AnswerRecord } from './lib/evidence';
import type { Question, Scores } from './types';
import { SuspectBoard } from './components/Illustrations';
import { ResultCard } from './components/ResultCard';
import type { ArtVariant } from './components/CardArt';

type Screen = 'home' | 'quiz' | 'analysis' | 'results';

const RANDOM_NAMES = ['Karthi', 'Rahul', 'Priya', 'Sundar', 'Meena', 'Arjun', 'Divya', 'Vijay'];

const TITLE_META: Record<string, { clsKey: string; theme: ArtVariant }> = {
  snake: { clsKey: 'cls_snake', theme: 'snake' },
  ghost: { clsKey: 'cls_ghost', theme: 'ghost' },
  elseif: { clsKey: 'cls_elseif', theme: 'ghost' },
  drama: { clsKey: 'cls_drama', theme: 'drama' },
  gossip: { clsKey: 'cls_gossip', theme: 'gossip' },
  money: { clsKey: 'cls_money', theme: 'money' },
  disloyal: { clsKey: 'cls_disloyal', theme: 'chaos' },
  partner: { clsKey: 'cls_partner', theme: 'partner' },
  good: { clsKey: 'cls_good', theme: 'loyal' },
};

const ANALYSIS_KEYS = ['analysis1', 'analysis2', 'analysis3', 'analysis4', 'analysis5', 'analysis6', 'analysis7'];

function TopBar({ onHome }: { onHome: () => void }) {
  const { lang, setLang, t } = useLang();
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <button className="logo" onClick={onHome} aria-label={t('logoHome')}>
          <span className="logo-mark" aria-hidden="true">FBI</span>
          <span className="logo-text">Friendship <span>FBI</span></span>
        </button>
        <div className="topbar-right">
          <span className="case-tag">{t('caseTag')}</span>
          <select className="lang-select" value={lang} onChange={(e) => setLang(e.target.value as typeof lang)} aria-label={t('langLabel')}>
            <option value="en">English</option>
            <option value="ta">தமிழ்</option>
            <option value="tanglish">Tanglish</option>
          </select>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="footer-row">
        <strong>Friendship FBI</strong>
        <a href="#how-it-works">{t('footerHow')}</a>
        <a href="#about-friendship-fbi">{t('footerAbout')}</a>
        <span>{t('footerHarm')}</span>
        <span>{t('footerChaos')}</span>
      </div>
      <div>{t('disclaimer')}</div>
    </footer>
  );
}

function Home({ onStart }: { onStart: (you: string, friend: string) => void }) {
  const { t } = useLang();
  const [you, setYou] = useState('');
  const [friend, setFriend] = useState('');
  const marquee = Array.from({ length: 6 }, (_, i) => t(`marquee${i + 1}`));
  const marqueeLoop = [...marquee, ...marquee];

  const surprise = () => {
    const pool = [...RANDOM_NAMES].sort(() => Math.random() - 0.5);
    setYou(pool[0]);
    setFriend(pool[1]);
  };

  return (
    <div>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="hero-eyebrow-row">
              <span className="sticker">{t('stickerCaseOpen')}</span>
              <span className="eyebrow" style={{ color: 'var(--purple)' }}>{t('eyebrowUnscience')}</span>
            </div>
            <h1 className="display">
              <span className="line ink-line">{t('heroLine1')}</span>
              <span className="line pink-line">{t('heroLine2')}</span>
              <span className="line"><span className="sus-sticker">{t('heroSus')}</span></span>
            </h1>
            <p className="hero-sub">{t('sub')}</p>

            <form className="hero-form" onSubmit={(e) => { e.preventDefault(); if (you.trim() && friend.trim()) onStart(you.trim(), friend.trim()); }}>
              <div className="hero-form-row">
                <label className="hero-field">
                  <span className="field-tag tag-you">{t('fieldYou')}</span>
                  <input value={you} onChange={(e) => setYou(e.target.value)} placeholder={t('phYou')} maxLength={24} autoComplete="off" aria-label={t('fieldYou')} />
                </label>
                <label className="hero-field">
                  <span className="field-tag tag-friend">{t('fieldFriend')}</span>
                  <input value={friend} onChange={(e) => setFriend(e.target.value)} placeholder={t('phFriend')} maxLength={24} autoComplete="off" aria-label={t('fieldFriend')} />
                </label>
              </div>
              <div className="hero-form-actions">
                <button className="btn btn-lg btn-pink" type="submit" disabled={!you.trim() || !friend.trim()}>
                  {t('start')} <span aria-hidden="true">→</span>
                </button>
                <button className="icon-btn" type="button" onClick={surprise}>{t('surprise')}</button>
              </div>
              <p className="hero-form-hint">{t('formHint')}</p>
            </form>
          </div>
          <div className="hero-art">
            <span className="float-1 sticker pink" aria-hidden="true">NO CAP</span>
            <span className="float-2 sticker cyan" aria-hidden="true">₹500 MISSING</span>
            <span className="float-3 sticker orange" aria-hidden="true">RECEIPTS INCOMING</span>
            <SuspectBoard />
          </div>
        </div>
      </section>

      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {marqueeLoop.map((item, i) => <span key={i}>{item} <i>✦</i></span>)}
        </div>
      </div>

      <section className="how-section" id="how-it-works">
        <div className="section-head">
          <span className="sticker pink">{t('howSticker')}</span>
          <h2 className="display">{t('howTitle1')}<br />{t('howTitle2')}</h2>
          <p>{t('howSub')}</p>
        </div>
        <div className="how-grid">
          <article className="how-step">
            <span className="how-emoji" aria-hidden="true">🗣️</span>
            <div className="num">01</div>
            <h3>{t('step1Title')}</h3>
            <p>{t('step1Text')}</p>
          </article>
          <article className="how-step">
            <span className="how-emoji" aria-hidden="true">🎮</span>
            <div className="num">02</div>
            <h3>{t('step2Title')}</h3>
            <p>{t('step2Text')}</p>
          </article>
          <article className="how-step">
            <span className="how-emoji" aria-hidden="true">📸</span>
            <div className="num">03</div>
            <h3>{t('step3Title')}</h3>
            <p>{t('step3Text')}</p>
          </article>
        </div>
      </section>

      <section className="seo-section" id="about-friendship-fbi">
        <div className="seo-inner">
          <span className="sticker cyan">{t('aboutSticker')}</span>
          <h2 className="display">{t('aboutTitle')}</h2>
          <p>{t('aboutP1')}</p>
          <p>{t('aboutP2')}</p>
        </div>
      </section>
    </div>
  );
}

function Quiz({
  friend, runId, onDone, onExit,
}: {
  friend: string; runId: number; onDone: (s: Scores, answers: AnswerRecord[]) => void; onExit: () => void;
}) {
  const { t, lang } = useLang();
  const [qs] = useState<Question[]>(() => pickQuestions(10));
  const [i, setI] = useState(0);
  const [scores, setScores] = useState<Scores>(emptyScores());
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const locked = useRef(false);

  const answer = (idx: number) => {
    if (locked.current || selected !== null) return;
    locked.current = true;
    const next = { ...scores };
    const option = qs[i].options[idx];
    applyDelta(next, option.weights);
    const nextAnswers = [...answers, { questionId: qs[i].id, optionIndex: idx, weights: option.weights }];
    setSelected(idx);
    window.setTimeout(() => {
      const clamped = clamp(next);
      setScores(clamped);
      setAnswers(nextAnswers);
      setSelected(null);
      locked.current = false;
      if (i + 1 >= qs.length) onDone(clamped, nextAnswers);
      else setI(i + 1);
    }, 480);
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= 4) answer(n - 1);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  });

  const q = qs[i];

  return (
    <div className="screen quiz-screen">
      {selected !== null && <div className="stamp-pop" aria-live="polite"><div>{t('evidenceLogged')}</div></div>}
      <div className="quiz-inner" key={runId}>
        <div className="quiz-head">
          <div>
            <span className="eyebrow">{t('progress', { n: i + 1 })}</span>
            <h2 className="screen-title display" style={{ fontSize: 'clamp(1.9rem, 5vw, 3.1rem)' }}>
              {t('investigating')} <span style={{ color: 'var(--lime)' }}>{friend.toUpperCase()}</span>
            </h2>
          </div>
          <button className="icon-btn" onClick={onExit} style={{ background: 'var(--lime)' }}>{t('exit')}</button>
        </div>
        <div className="progress-track" aria-label={`${i + 1} / ${qs.length}`}>
          {qs.map((_, idx) => <span key={idx} className={`progress-block ${idx < i ? 'done' : idx === i ? 'now' : ''}`} />)}
        </div>
        <div className="question-card" key={q.id} style={{ animation: 'slide-up .35s ease both' }}>
          <span className="tape q-tape" aria-hidden="true" />
          <span className="q-label">{t('qLabel')}</span>
          <h2 className="display">{q.text[lang]}</h2>
          <div className="answer-grid">
            {q.options.map((opt, idx) => (
              <button
                key={idx}
                className={`answer-btn opt-${idx} ${selected === idx ? 'picked' : ''}`}
                onClick={() => answer(idx)}
                disabled={selected !== null}
              >
                <span className="answer-key" aria-hidden="true">{idx + 1}</span>
                <span>{opt.label[lang]}</span>
                <span aria-hidden="true" style={{ marginLeft: 'auto', fontSize: '1.2rem' }}>{opt.emoji}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="quiz-foot">
          <span>{t('pressKeys')}</span>
          <small>{t('quizFoot')}</small>
        </div>
      </div>
    </div>
  );
}

function Analysis({ onComplete }: { onComplete: () => void }) {
  const { t } = useLang();
  const [progress, setProgress] = useState(0);
  const [msg, setMsg] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    const start = Date.now();
    const tick = window.setInterval(() => {
      const p = Math.min(100, Math.round(((Date.now() - start) / 3000) * 100));
      setProgress(p);
      if (p >= 100 && !done.current) {
        done.current = true;
        window.clearInterval(tick);
        window.setTimeout(onComplete, 350);
      }
    }, 70);
    const messages = window.setInterval(() => setMsg((m) => (m + 1) % ANALYSIS_KEYS.length), 850);
    return () => { window.clearInterval(tick); window.clearInterval(messages); };
  }, [onComplete]);

  return (
    <div className="loading-screen">
      <div className="loading-stickers" aria-hidden="true">
        <span className="sticker">{t('loadSticker1')}</span>
        <span className="sticker pink">{t('loadSticker2')}</span>
        <span className="sticker cyan">{t('loadSticker3')}</span>
      </div>
      <div className="loading-inner">
        <div className="radar-wrap">
          <div className="radar-ring" />
          <div className="radar-ring two" />
          <div className="radar-sweep" />
          <div className="radar-core" aria-hidden="true">🔎</div>
        </div>
        <h2 className="display">{t('buildingLabel')} <span>{t('dossierLabel')}</span></h2>
        <div className="load-message" aria-live="polite"><span key={msg}>{t(ANALYSIS_KEYS[msg])}</span></div>
        <div className="load-bar"><div className="load-fill" style={{ width: `${progress}%` }} /></div>
        <div className="load-meta"><span>{t('analyzing')}</span><span>{progress}%</span></div>
      </div>
    </div>
  );
}

function Results({
  you, friend, scores, answers, onRetake, onAnother,
}: {
  you: string; friend: string; scores: Scores; answers: AnswerRecord[];
  onRetake: () => void; onAnother: () => void;
}) {
  const { t, lang } = useLang();
  const cardRef = useRef<HTMLDivElement>(null);
  const { titleKey, emoji, verdict } = classify(scores, friend, lang, t);
  const identity = TITLE_META[titleKey] ?? { clsKey: 'cls_disloyal', theme: 'chaos' as ArtVariant };
  const displayTitle = t(identity.clsKey);
  const evidence = useMemo(() => buildEvidence(friend, scores, answers, lang, t), [friend, scores, answers, lang, t]);
  const caseNumber = useMemo(() => String(Math.floor(Math.random() * 9000) + 1000), []);
  const date = useMemo(() => new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase(), []);

  const download = async () => {
    if (!cardRef.current) return;
    try {
      if (document.fonts?.ready) await document.fonts.ready;
      const { toPng } = await import('html-to-image');
      const url = await toPng(cardRef.current, {
        canvasWidth: 1080,
        canvasHeight: 1350,
        pixelRatio: 1,
        cacheBust: true,
      });
      const link = document.createElement('a');
      link.href = url;
      link.download = `friendship-fbi-${friend.toLowerCase().replace(/\s+/g, '-')}.png`;
      link.click();
    } catch {
      alert(t('downloadFail'));
    }
  };

  const share = async () => {
    const trait = TRAITS.reduce((best, x) => (scores[x.key] > scores[best.key] ? x : best), TRAITS[0]);
    const text = `${friend}: ${displayTitle} ${emoji}\n${t('shareSnake')} ${scores.snake}% · ${t('shareLoyalty')} ${scores.loyalty}% · ${trait.label[lang]} ${scores[trait.key]}%\n"${verdict}" — ${t('shareVia')}`;
    try {
      if (navigator.share) await navigator.share({ title: t('shareTitle', { friend }), text, url: window.location.href });
      else { await navigator.clipboard.writeText(`${text} ${window.location.href}`); alert(t('copied')); }
    } catch {
      // share sheet dismissed
    }
  };

  return (
    <div className="results-screen">
      <div className="results-inner">
        <div className="results-head">
          <span className="sticker">{t('investComplete')}</span>
          <h2 className="display">{t('sendLabel')} <span style={{ color: 'var(--cream)' }}>{t('receipts')}</span></h2>
        </div>

        <ResultCard
          ref={cardRef}
          friend={friend}
          investigator={you}
          scores={scores}
          displayTitle={displayTitle}
          emoji={emoji}
          verdict={verdict}
          theme={identity.theme}
          evidence={evidence}
          caseNumber={caseNumber}
          date={date}
        />

        <div className="result-actions">
          <button className="btn btn-lg btn-purple" onClick={share}>{t('share')}</button>
          <button className="btn btn-lg btn-lime" onClick={download}>{t('download')}</button>
          <button className="btn btn-lg btn-pink" onClick={onRetake}>{t('again')}</button>
          <button className="btn btn-lg btn-cyan" onClick={onAnother}>{t('another')}</button>
        </div>
        <div className="disclaimer">{t('disclaimer')}</div>
      </div>
    </div>
  );
}

function AppInner() {
  const [screen, setScreen] = useState<Screen>('home');
  const [names, setNames] = useState({ you: '', friend: '' });
  const [scores, setScores] = useState<Scores | null>(null);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [runId, setRunId] = useState(0);

  const start = (you: string, friend: string) => {
    setNames({ you, friend });
    setScores(null);
    setAnswers([]);
    setRunId((n) => n + 1);
    setScreen('quiz');
  };
  const retake = () => {
    setScores(null);
    setAnswers([]);
    setRunId((n) => n + 1);
    setScreen('quiz');
  };
  const another = () => {
    setNames({ you: '', friend: '' });
    setScores(null);
    setAnswers([]);
    setScreen('home');
  };

  return (
    <div className="app">
      <TopBar onHome={another} />
      <main className="main">
        {screen === 'home' && <Home onStart={start} />}
        {screen === 'quiz' && <Quiz friend={names.friend} runId={runId} onDone={(s, a) => { setScores(s); setAnswers(a); setScreen('analysis'); }} onExit={another} />}
        {screen === 'analysis' && <Analysis onComplete={() => setScreen('results')} />}
        {screen === 'results' && scores && (
          <Results you={names.you} friend={names.friend} scores={scores} answers={answers} onRetake={retake} onAnother={another} />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return <LangProvider><AppInner /></LangProvider>;
}