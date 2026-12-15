import '../../App.css';
import './Home.css';
import lunoLogo from '../../img/luno-logo.png';
import { useHistory } from 'react-router-dom';
import { Timer, PawPrint, Utensils, Film, CookingPot, ArrowUpRight } from 'lucide-react';

const tools = [
  { label: 'Focus Timer', description: 'Make time for what matters.', path: '/timer', Icon: Timer },
  { label: 'Brag Board', description: 'A little corner for your cats.', path: '/brag-board', Icon: PawPrint },
  { label: 'Calorie Tracker', description: 'Keep track of your daily nutrition.', path: '/cal-tracker', Icon: Utensils },
  { label: 'Watch List', description: 'Find your next favorite movie.', path: '/watch-list', Icon: Film },
  { label: 'Meal Ideas', description: 'Find inspiration for your next meal.', path: '/meal-idea', Icon: CookingPot },
];

export default function Home() {
  const history = useHistory();
  return (
    <>
      <main className="luno-dashboard">
        <section className="luno-hero">
          <div>
            <p className="luno-eyebrow">Your little daily space</p>
            <h1>Welcome to LuNo.</h1>
            <p className="luno-intro">Make time for yourself and the things you love.</p>
            <button type="button" onClick={() => history.push('/timer')}>Start focusing <ArrowUpRight size={16} /></button>
          </div>
          <img src={lunoLogo} alt="LuNo" />
        </section>
        <h2 className="luno-section-title">Your everyday tools</h2>
        <div className="luno-tools">
          {tools.map(({ label, description, path, Icon }) => (
            <button className="luno-tool" type="button" key={path} onClick={() => history.push(path)}>
              <span className="luno-tool-icon"><Icon size={21} aria-hidden="true" /></span>
              <strong>{label}<ArrowUpRight size={16} aria-hidden="true" /></strong>
              <small>{description}</small>
            </button>
          ))}
        </div>
      </main>
    </>
  );
}
