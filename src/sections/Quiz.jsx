import { useState } from 'react';
import { QUIZ } from '../data/content.js';
import Icon from '../components/Icon.jsx';

const rank = (score, total) => {
  const p = score / total;
  if (p >= 0.9) return { title: 'Mission Commander', stars: 3, text: 'Incredible! You know space like a real NASA scientist.' };
  if (p >= 0.6) return { title: 'Space Explorer', stars: 2, text: 'Great job! You are ready for your next mission.' };
  return { title: 'Space Cadet', stars: 1, text: 'Good start! Explore the museum and try again to level up.' };
};

function Badge({ stars }) {
  return (
    <svg className="badge-art" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#45DFFF" />
          <stop offset="1" stopColor="#087BFF" />
        </linearGradient>
        <radialGradient id="bg2" cx="50%" cy="35%" r="70%">
          <stop offset="0" stopColor="#123f86" />
          <stop offset="1" stopColor="#020817" />
        </radialGradient>
      </defs>
      <path d="M100 8 178 50v100l-78 42-78-42V50z" fill="url(#bg2)" stroke="url(#bg1)" strokeWidth="5" />
      <path d="M100 24 164 58v84l-64 34-64-34V58z" fill="none" stroke="rgba(69,223,255,.35)" strokeWidth="1.5" />
      <ellipse cx="100" cy="98" rx="62" ry="20" fill="none" stroke="#F5F9FF" strokeWidth="3" transform="rotate(-20 100 98)" />
      <circle cx="100" cy="98" r="30" fill="url(#bg1)" />
      <path d="M100 74l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#fff" />
      <text x="100" y="152" textAnchor="middle" fontFamily="Orbitron, sans-serif" fontSize="13" fontWeight="700" fill="#F5F9FF" letterSpacing="2">SPACE</text>
      <text x="100" y="168" textAnchor="middle" fontFamily="Orbitron, sans-serif" fontSize="13" fontWeight="700" fill="#45DFFF" letterSpacing="2">EXPLORER</text>
      {[0, 1, 2].map((i) => (
        <path key={i} transform={`translate(${70 + i * 30} 36) scale(.9)`} d="M0-10l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill={i < stars ? '#ffc861' : 'rgba(255,255,255,.15)'} />
      ))}
    </svg>
  );
}

export default function Quiz() {
  const [i, setI] = useState(0);
  const [choice, setChoice] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = QUIZ[i];
  const answered = choice !== null;

  const answer = (k) => {
    if (answered) return;
    setChoice(k);
    if (k === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    if (i === QUIZ.length - 1) {
      setDone(true);
      try { localStorage.setItem('bts-badge', String(score)); } catch { /* ignore */ }
      return;
    }
    setI(i + 1);
    setChoice(null);
  };
  const restart = () => {
    setI(0);
    setChoice(null);
    setScore(0);
    setDone(false);
  };

  const r = rank(score, QUIZ.length);

  return (
    <div id="quiz" className="quiz glass hud reveal">
      <div className="quiz__head">
        <div>
          <p className="eyebrow">Become a space explorer</p>
          <h2 className="title-xl">Test Your <span className="grad">Space Knowledge</span></h2>
        </div>
        <div className="quiz__score">
          <Icon name="Trophy" size={20} />
          <span><b>{score}</b> / {QUIZ.length}</span>
        </div>
      </div>

      {!done ? (
        <>
          <div className="quiz__progress" aria-label={`Question ${i + 1} of ${QUIZ.length}`}>
            <span style={{ width: `${((i + (answered ? 1 : 0)) / QUIZ.length) * 100}%` }} />
          </div>
          <p className="quiz__count">Question {i + 1} of {QUIZ.length}</p>
          <div className="quiz__q" key={i}>
            <h3>{q.q}</h3>
            <div className="quiz__options">
              {q.options.map((o, k) => {
                const state = !answered ? '' : k === q.answer ? 'is-right' : k === choice ? 'is-wrong' : 'is-dim';
                return (
                  <button key={o} className={`quiz__opt ${state}`} onClick={() => answer(k)} disabled={answered}>
                    <span className="quiz__letter">{'ABCD'[k]}</span>
                    <span>{o}</span>
                    {answered && k === q.answer && <Icon name="CircleCheck" size={20} />}
                    {answered && k === choice && k !== q.answer && <Icon name="CircleX" size={20} />}
                  </button>
                );
              })}
            </div>
            {answered && (
              <div className={`quiz__feedback ${choice === q.answer ? 'ok' : 'no'}`}>
                <strong>{choice === q.answer ? 'Correct! 🚀' : 'Not quite!'}</strong>
                <p>{q.explain}</p>
                <button className="btn btn--sm" onClick={next}>
                  {i === QUIZ.length - 1 ? 'See My Badge' : 'Next Question'} <span className="btn-ico"><Icon name="ArrowRight" size={15} /></span>
                </button>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="quiz__result">
          <div className="quiz__burst" aria-hidden="true">{Array.from({ length: 14 }, (_, k) => <span key={k} style={{ '--a': `${k * 25.7}deg` }} />)}</div>
          <Badge stars={r.stars} />
          <p className="eyebrow">Achievement unlocked</p>
          <h3>{r.title}</h3>
          <p className="quiz__final">You scored <b>{score}</b> out of {QUIZ.length}. {r.text}</p>
          <div className="quiz__result-actions">
            <button className="btn" onClick={restart}>Restart Quiz <span className="btn-ico"><Icon name="RotateCcw" size={16} /></span></button>
            <a className="btn btn--ghost btn--plain" href="#museum"><Icon name="Rotate3d" size={17} /> Back to the Museum</a>
          </div>
        </div>
      )}
    </div>
  );
}
