import { useEffect, useState } from 'react';

const presets = [
  { id: 'espresso', name: 'Espresso', duration: 30, description: 'Short, strong, and concentrated.' },
  { id: 'frenchpress', name: 'French Press', duration: 240, description: 'Bold and full-bodied immersion brew.' },
  { id: 'aeropress', name: 'Aeropress', duration: 120, description: 'Smooth, fast, and versatile.' },
];

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(remaining).padStart(2, '0')}`;
}

export default function App() {
  const [activePreset, setActivePreset] = useState(presets[0]);
  const [secondsLeft, setSecondsLeft] = useState(presets[0].duration);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    setSecondsLeft(activePreset.duration);
    setIsRunning(true);
  }, [activePreset]);

  useEffect(() => {
    if (!isRunning) return;
    if (secondsLeft <= 0) {
      setIsRunning(false);
      return;
    }

    const timerId = setInterval(() => {
      setSecondsLeft((value) => value - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [isRunning, secondsLeft]);

  const handlePresetClick = (preset) => {
    setActivePreset(preset);
  };

  const handleToggle = () => {
    if (secondsLeft <= 0) {
      setSecondsLeft(activePreset.duration);
    }
    setIsRunning((value) => !value);
  };

  const handleReset = () => {
    setSecondsLeft(activePreset.duration);
    setIsRunning(false);
  };

  return (
    <div className="app-shell">
      <div className="top-panel">
        <div>
          <p className="eyebrow">Coffee Brew Timer</p>
          <h1 className="title boldonse-regular">Brew the perfect cup</h1>
        </div>
        <p className="subtitle">Select a preset to start the countdown for your chosen brew method.</p>
      </div>

      <section className="presets-card">
        <div className="preset-list">
          {presets.map((preset) => (
            <button
              key={preset.id}
              className={`preset-button ${activePreset.id === preset.id ? 'active' : ''}`}
              onClick={() => handlePresetClick(preset)}
            >
              <span>{preset.name}</span>
              <strong>{formatTime(preset.duration)}</strong>
            </button>
          ))}
        </div>
      </section>

      <section className="timer-card">
        <div className="timer-details">
          <div>
            <p className="small-label">Current brew</p>
            <h2>{activePreset.name}</h2>
            <p className="description">{activePreset.description}</p>
          </div>
          <div className="timer-display">{formatTime(Math.max(secondsLeft, 0))}</div>
        </div>

        <div className="timer-actions">
          <button className="primary-button" onClick={handleToggle}>
            {isRunning ? 'Pause' : secondsLeft === 0 ? 'Restart' : 'Start'}
          </button>
          <button className="secondary-button" onClick={handleReset}>
            Reset
          </button>
        </div>
      </section>
    </div>
  );
}
