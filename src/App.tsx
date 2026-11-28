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

const TITLE_IDENTITY: Record<string, { display: string; theme: ArtVariant }> = {
  'CERTIFIED SNAKE': { display: 'CERTIFIED SNAKE', theme: 'snake' },
  'PART-TIME GHOST': { display: 'GHOST FRIEND', theme: 'ghost' },
  'EMOTIONALLY ELSEWHERE': { display: 'GHOST FRIEND', theme: 'ghost' },
  'DRAMA KING / QUEEN': { display: 'DRAMA KING', theme: 'drama' },
  'HUMAN GOSSIP MACHINE': { display: 'HUMAN MEGAPHONE', theme: 'gossip' },
  'ALLERGIC TO REPAYMENT': { display: 'HUMAN ATM', theme: 'money' },
  'LOW-KEY DISLOYAL': { display: 'CHAOS AGENT', theme: 'chaos' },
  'PARTNER IN CRIME': { display: 'PARTNER IN CRIME', theme: 'partner' },
  'ACTUALLY A GOOD FRIEND': { display: 'REAL BESTIE', theme: 'loyal' },
};

const MARQUEE_ITEMS = [
  'IS YOUR FRIEND SUS?', 'CHECK THE RECEIPTS', '₹500 STILL MISSING',
  'NO SECRETS ARE SAFE', 'WHO IS THE SNAKE?', 'SEND THIS TO THE GROUP CHAT',
];

function TopBar({ onHome }: { onHome: () => void }) {
  const { lang, setLang } = useLang();
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <button className="logo" onClick={onHome} aria-label="FBI Friendship FBI home">
          <span className="logo-mark" aria-hidden="true">FBI</span>
          <span className="logo-text">Friendship <span>FBI</span></span>
        </button>
        <div className="topbar-right">
          <span className="case-tag">CASE FILE #001</span>
          <select className="lang-select" value={lang} onChange={(e) => setLang(e.target.value)} aria-label="Choose language">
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
        <a href="#how-it-works">How it works</a>
        <a href="#about-friendship-fbi">About this quiz</a>
        <span>no friends were harmed (probably)</span>
        <span>made for chaos</span>
      </div>
      <div>{t('disclaimer')}</div>
    </footer>
  );
}

function Home({ onStart }: { onStart: (you: string, friend: string) => void }) {
  const { t } = useLang();
  const [you, setYou] = useState('');
  const [friend, setFriend] = useState('');
  const marquee = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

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
              <span className="sticker">CASE OPEN 🔎</span>
              <span className="eyebrow" style={{ color: 'var(--purple)' }}>UNSCIENCE SINCE 2026</span>
            </div>
            <h1 className="display">
              <span className="line ink-line">IS YOUR FRIEND</span>
              <span className="line pink-line">ACTUALLY</span>
              <span className="line"><span className="sus-sticker">SUS?</span></span>
            </h1>
            <p className="hero-sub">{t('sub')}</p>

            <form className="hero-form" onSubmit={(e) => { e.preventDefault(); if (you.trim() && friend.trim()) onStart(you.trim(), friend.trim()); }}>
              <div className="hero-form-row">
                <label className="hero-field">
                  <span className="field-tag tag-you">YOUR NAME</span>
                  <input value={you} onChange={(e) => setYou(e.target.value)} placeholder="e.g. Karthi" maxLength={24} autoComplete="off" aria-label="Your name" />
                </label>
                <label className="hero-field">
                  <span className="field-tag tag-friend">FRIEND'S NAME</span>
                  <input value={friend} onChange={(e) => setFriend(e.target.value)} placeholder="e.g. Rahul" maxLength={24} autoComplete="off" aria-label="Friend's name" />
                </label>
              </div>
              <div className="hero-form-actions">
                <button className="btn btn-lg btn-pink" type="submit" disabled={!you.trim() || !friend.trim()}>
                  {t('start')} <span aria-hidden="true">→</span>
                </button>
                <button className="icon-btn" type="button" onClick={surprise}>🎲 SURPRISE ME</button>
              </div>
              <p className="hero-form-hint">10 chaotic questions. One brutally honest report about your friend.</p>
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
          {marquee.map((item, i) => <span key={i}>{item} <i>✦</i></span>)}
        </div>
      </div>

      <section className="how-section" id="how-it-works">
        <div className="section-head">
          <span className="sticker pink">HOW IT WORKS</span>
          <h2 className="display">THREE STEPS.<br />ZERO MERCY.</h2>
          <p>Just two names and ten questions. We handle the suspicious paperwork.</p>
        </div>
        <div className="how-grid">
          <article className="how-step">
            <span className="how-emoji" aria-hidden="true">🗣️</span>
            <div className="num">01</div>
            <h3>Drop two names</h3>
            <p>Yours and the friend you want to investigate. Nicknames encouraged.</p>
          </article>
          <article className="how-step">
            <span className="how-emoji" aria-hidden="true">🎮</span>
            <div className="num">02</div>
            <h3>Answer 10 questions</h3>
            <p>Random, ridiculous, and weirdly specific. Pick what sounds most like them.</p>
          </article>
          <article className="how-step">
            <span className="how-emoji" aria-hidden="true">📸</span>
            <div className="num">03</div>
            <h3>Get the receipts</h3>
            <p>One shareable verdict card about your friend. Screenshot it. Send it. Laugh.</p>
          </article>
        </div>
      </section>

      <section className="seo-section" id="about-friendship-fbi">
        <div className="seo-inner">
          <span className="sticker cyan">ABOUT THE QUIZ</span>
          <h2 className="display">A FUNNY FRIENDSHIP QUIZ &amp; BEST FRIEND TEST FOR PEOPLE WHO KNOW TOO MUCH</h2>
          <p>
            Friendship FBI is a fun friendship quiz designed to investigate your best friend's habits, loyalty,
            ghosting behaviour, drama level and funny secrets. Answer entertaining questions and discover whether
            your bestie is a certified snake, loyal friend, ghost, drama king or partner in crime.
          </p>
          <p>
            It is a best friend quiz, a friendship test and a friendship game all at once. Treat it like a friend loyalty test with absolutely no legal standing, or a funny friendship test online you can finish in under two minutes. Use this funny quiz for friends to settle old debates, check someone's bestie quiz energy, or reveal a friend personality quiz result that is way too specific. Generate your hilarious friendship result and share it with your friends.
          </p>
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
  const { t } = useLang();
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
    const nextAnswers = [...answers, { question: qs[i].text, optionLabel: option.label, weights: option.weights }];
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
      {selected !== null && <div className="stamp-pop" aria-live="polite"><div>EVIDENCE LOGGED ✓</div></div>}
      <div className="quiz-inner" key={runId}>
        <div className="quiz-head">
          <div>
            <span className="eyebrow">{t('progress').replace('{n}', String(i + 1))}</span>
            <h2 className="screen-title display" style={{ fontSize: 'clamp(1.9rem, 5vw, 3.1rem)' }}>
              INVESTIGATING <span style={{ color: 'var(--lime)' }}>{friend.toUpperCase()}</span>
            </h2>
          </div>
          <button className="icon-btn" onClick={onExit} style={{ background: 'var(--lime)' }}>✕ EXIT</button>
        </div>
        <div className="progress-track" aria-label={`Question ${i + 1} of ${qs.length}`}>
          {qs.map((_, idx) => <span key={idx} className={`progress-block ${idx < i ? 'done' : idx === i ? 'now' : ''}`} />)}
        </div>
        <div className="question-card" key={q.id} style={{ animation: 'slide-up .35s ease both' }}>
          <span className="tape q-tape" aria-hidden="true" />
          <span className="q-label">THE QUESTION 👀</span>
          <h2 className="display">{q.text}</h2>
          <div className="answer-grid">
            {q.options.map((opt, idx) => (
              <button
                key={idx}
                className={`answer-btn opt-${idx} ${selected === idx ? 'picked' : ''}`}
                onClick={() => answer(idx)}
                disabled={selected !== null}
              >
                <span className="answer-key" aria-hidden="true">{idx + 1}</span>
                <span>{opt.label}</span>
                <span aria-hidden="true" style={{ marginLeft: 'auto', fontSize: '1.2rem' }}>{opt.emoji}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="quiz-foot">
          <span>press 1 / 2 / 3 / 4 ⌨️</span>
          <small>answer honestly. or at least in a way that is funny.</small>
        </div>
      </div>
    </div>
  );
}

const ANALYSIS_MSGS = [
  'Analyzing suspect behavior...',
  'Checking loyalty records...',
  'Detecting snake activities...',
  'Collecting friendship evidence...',
  'Calculating betrayal probability...',
  'Reading between the lines...',
  'Printing the receipts...',
];

function Analysis({ onComplete }: { onComplete: () => void }) {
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
    const messages = window.setInterval(() => setMsg((m) => (m + 1) % ANALYSIS_MSGS.length), 850);
    return () => { window.clearInterval(tick); window.clearInterval(messages); };
  }, [onComplete]);

  return (
    <div className="loading-screen">
      <div className="loading-stickers" aria-hidden="true">
        <span className="sticker">DO NOT CLOSE</span>
        <span className="sticker pink">RIP INTERNET</span>
        <span className="sticker cyan">ALMOST THERE</span>
      </div>
      <div className="loading-inner">
        <div className="radar-wrap">
          <div className="radar-ring" />
          <div className="radar-ring two" />
          <div className="radar-sweep" />
          <div className="radar-core" aria-hidden="true">🔎</div>
        </div>
        <h2 className="display">BUILDING THE <span>DOSSIER</span></h2>
        <div className="load-message" aria-live="polite"><span key={msg}>{ANALYSIS_MSGS[msg]}</span></div>
        <div className="load-bar"><div className="load-fill" style={{ width: `${progress}%` }} /></div>
        <div className="load-meta"><span>ANALYZING...</span><span>{progress}%</span></div>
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
  const { t } = useLang();
  const cardRef = useRef<HTMLDivElement>(null);
  const { title, emoji, verdict } = classify(scores, friend);
  const identity = TITLE_IDENTITY[title] ?? { display: title, theme: 'chaos' as ArtVariant };
  const evidence = useMemo(() => buildEvidence(friend, scores, answers), [friend, scores, answers]);
  const caseNumber = useMemo(() => String(Math.floor(Math.random() * 9000) + 1000), []);
  const date = useMemo(() => new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase(), []);

  const download = async () => {
    if (!cardRef.current) return;
    try {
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
      alert('Could not save the card. Try the share button instead!');
    }
  };

  const share = async () => {
    const trait = TRAITS.reduce((best, x) => (scores[x.key] > scores[best.key] ? x : best), TRAITS[0]);
    const text = `${friend}: ${identity.display} ${emoji}\nSnake ${scores.snake}% · Loyalty ${scores.loyalty}% · ${trait.label} ${scores[trait.key]}%\n"${verdict}" — via Friendship FBI`;
    try {
      if (navigator.share) await navigator.share({ title: `${friend}'s Friendship FBI report`, text, url: window.location.href });
      else { await navigator.clipboard.writeText(`${text} ${window.location.href}`); alert('Receipt copied to clipboard!'); }
    } catch {
      // share sheet dismissed
    }
  };

  return (
    <div className="results-screen">
      <div className="results-inner">
        <div className="results-head">
          <span className="sticker">INVESTIGATION COMPLETE 🚨</span>
          <h2 className="display">SEND THE <span style={{ color: 'var(--cream)' }}>RECEIPTS</span></h2>
        </div>

        <ResultCard
          ref={cardRef}
          friend={friend}
          investigator={you}
          scores={scores}
          displayTitle={identity.display}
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
