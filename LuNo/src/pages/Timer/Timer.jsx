import './Timer.css';
import catImage from '../../img/cat-nobg.png';
import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import Meow from '../../audio/Luna.m4a';

const STORAGE_KEY = 'timer';
const MAX_CUSTOM_MINUTES = 600;

const PRESETS = [
    { label: 'Play', minutes: 30 },
    { label: 'Feed', minutes: 15 },
    { label: 'Pet', minutes: 90 },
    { label: 'Clean', minutes: 120 },
    { label: 'Go Work', minutes: 180 },
];

const IDLE = { status: 'idle', label: '', total: 0, remaining: 0 };

// Ring geometry
const SIZE = 260;
const STROKE = 12;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const secondsLeft = (endTime) => Math.max(0, Math.ceil((endTime - Date.now()) / 1000));

const pad = (n) => String(n).padStart(2, '0');

function formatClock(totalSeconds) {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return h ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

function formatMinutes(minutes) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (!h) return `${m} min`;
    return m ? `${h}h ${m}m` : `${h}h`;
}

// Restore a running or paused timer after a reload.
function loadSaved() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (!saved) return IDLE;
        if (saved.status === 'running') {
            const remaining = secondsLeft(saved.endTime);
            return remaining > 0
                ? { ...saved, remaining }
                : { ...saved, status: 'done', remaining: 0, endTime: undefined };
        }
        return saved;
    } catch {
        return IDLE;
    }
}

function Timer() {
    const [timer, setTimer] = useState(loadSaved);
    const [customMinutes, setCustomMinutes] = useState('');

    const update = (next) => {
        setTimer(next);
        if (next.status === 'idle') localStorage.removeItem(STORAGE_KEY);
        else localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    };

    const start = (label, minutes) => {
        const total = minutes * 60;
        update({ status: 'running', label, total, remaining: total, endTime: Date.now() + total * 1000 });
    };

    const pause = () => update({ ...timer, status: 'paused', remaining: secondsLeft(timer.endTime), endTime: undefined });
    const resume = () => update({ ...timer, status: 'running', endTime: Date.now() + timer.remaining * 1000 });
    const reset = () => {
        update(IDLE);
        setCustomMinutes('');
    };

    useEffect(() => {
        if (timer.status !== 'running') return;
        const id = setInterval(() => {
            const remaining = secondsLeft(timer.endTime);
            if (remaining > 0) {
                setTimer((t) => ({ ...t, remaining }));
                return;
            }
            new Audio(Meow).play().catch(() => {});
            update({ ...timer, status: 'done', remaining: 0, endTime: undefined });
        }, 1000);
        return () => clearInterval(id);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [timer.status, timer.endTime]);

    const customValue = Number(customMinutes);
    const customValid = Number.isInteger(customValue) && customValue >= 1 && customValue <= MAX_CUSTOM_MINUTES;

    const startCustom = (event) => {
        event.preventDefault();
        if (customValid) start('Custom', customValue);
    };

    const { status, label, total, remaining } = timer;
    const isActive = status === 'running' || status === 'paused';
    const progress = total ? remaining / total : 0;
    const totalMinutes = Math.round(total / 60);

    const title = {
        idle: 'What are we doing?',
        running: label,
        paused: label,
        done: 'Time is up!',
    }[status];

    return (
        <main className="timer-page">
            <section className="timer-card">
                <header className="timer-header">
                    <div>
                        <p className="luno-eyebrow">Focus Timer</p>
                        <h1>{title}</h1>
                    </div>
                    <p className="timer-date">{dayjs().format('ddd, MMM DD')}</p>
                </header>

                {isActive && (
                    <div className="timer-stage">
                        <div className="timer-ring">
                            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
                                <circle className="timer-ring-track" cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} strokeWidth={STROKE} />
                                <circle
                                    className="timer-ring-progress"
                                    cx={SIZE / 2}
                                    cy={SIZE / 2}
                                    r={RADIUS}
                                    strokeWidth={STROKE}
                                    strokeDasharray={CIRCUMFERENCE}
                                    strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
                                />
                            </svg>
                            <div className="timer-readout" role="timer" aria-live="off">
                                <span className="timer-time">{formatClock(remaining)}</span>
                                <span className="timer-sub">{status === 'paused' ? 'Paused' : `of ${formatMinutes(totalMinutes)}`}</span>
                            </div>
                        </div>
                        <div className="timer-controls">
                            {status === 'running'
                                ? <button type="button" onClick={pause}>Pause</button>
                                : <button type="button" onClick={resume}>Resume</button>}
                            <button type="button" className="timer-secondary" onClick={reset}>Cancel</button>
                        </div>
                    </div>
                )}

                {status === 'done' && (
                    <div className="timer-stage">
                        <img className="timer-cat" src={catImage} alt="Orange cartoon cat" />
                        <p className="timer-done-text">
                            {label === 'Custom'
                                ? `You focused for ${formatMinutes(totalMinutes)}.`
                                : `You spent ${formatMinutes(totalMinutes)} on ${label}.`}
                        </p>
                        <div className="timer-controls">
                            <button type="button" onClick={reset}>Start another</button>
                        </div>
                    </div>
                )}

                {status === 'idle' && (
                    <>
                        <div className="timer-presets">
                            {PRESETS.map(({ label: presetLabel, minutes }) => (
                                <button
                                    type="button"
                                    className="timer-preset"
                                    key={presetLabel}
                                    onClick={() => start(presetLabel, minutes)}
                                >
                                    <strong>{presetLabel}</strong>
                                    <small>{formatMinutes(minutes)}</small>
                                </button>
                            ))}
                        </div>
                        <form className="timer-custom" onSubmit={startCustom}>
                            <label htmlFor="timer-custom-minutes">Custom</label>
                            <input
                                id="timer-custom-minutes"
                                type="number"
                                inputMode="numeric"
                                min="1"
                                max={MAX_CUSTOM_MINUTES}
                                step="1"
                                placeholder="Minutes"
                                value={customMinutes}
                                onChange={(event) => setCustomMinutes(event.target.value)}
                            />
                            <button type="submit" disabled={!customValid}>Start</button>
                        </form>
                    </>
                )}
            </section>
        </main>
    );
}

export default Timer
