import Icon from '../components/Icon.jsx';
import './journey.css';

const STEPS = [
  { id: 'home', icon: 'Rocket', title: 'Welcome to Space Archive', text: 'Start the journey' },
  { id: 'explore', icon: 'Compass', title: 'Explore the Museum', text: 'Choose a spacecraft' },
  { id: 'museum', icon: 'Rotate3d', title: 'Interactive 3D', text: 'Rotate, zoom and discover' },
  { id: 'timeline', icon: 'BookOpen', title: 'Learn Its Story', text: 'Missions through time' },
  { id: 'discover', icon: 'Globe', title: 'Explore the Mission', text: 'Discoveries & fun facts' },
  { id: 'quiz', icon: 'Award', title: 'Become a Space Explorer', text: 'Complete the quiz, earn a badge' },
];

export default function Journey({ visited }) {
  const done = STEPS.filter((s) => visited.has(s.id)).length;
  return (
    <section id="journey" className="section section--tight journey">
      <div className="container">
        <div className="journey__head reveal">
          <div>
            <p className="eyebrow">Your mission path</p>
            <h2 className="title-xl">Six steps to become a <span className="grad">Space Explorer</span></h2>
          </div>
          <div className="journey__progress glass">
            <span className="journey__pct">{Math.round((done / STEPS.length) * 100)}%</span>
            <span>mission complete</span>
          </div>
        </div>

        <ol className="journey__track">
          <span className="journey__line" style={{ '--p': (done - 1) / (STEPS.length - 1) }} aria-hidden="true" />
          {STEPS.map((s, i) => {
            const isDone = visited.has(s.id);
            return (
              <li key={s.id} className={`journey__step reveal ${isDone ? 'is-done' : ''}`} style={{ '--d': `${i * 0.08}s` }}>
                <a href={`#${s.id}`}>
                  <span className="journey__node">
                    <Icon name={isDone ? 'CircleCheck' : s.icon} size={24} />
                  </span>
                  <span className="journey__num">0{i + 1}</span>
                  <strong>{s.title}</strong>
                  <small>{s.text}</small>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
