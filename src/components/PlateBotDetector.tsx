import { useState } from 'react';

const HUMAN_PRESET = { clickCadence: 20, cursorEntropy: 0.72 };
const BOT_PRESET = { clickCadence: 86, cursorEntropy: 0.16 };
const THRESHOLD = 0.65;

function computeBotProbability(clickCadence: number, cursorEntropy: number): number {
  const z = 0.042 * (clickCadence - 48) - 3.6 * (cursorEntropy - 0.46);
  return 1 / (1 + Math.exp(-z));
}

function buildWaveformPath(clickCadence: number, cursorEntropy: number): string {
  const xStart = 40;
  const width = 374;
  const midY = 160;
  const steps = 42;
  const freq = 2.4 + (clickCadence / 120) * 9.5;
  const points: string[] = [];

  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const x = xStart + t * width;

    const phase = t * freq * Math.PI * 2;
    const square = Math.sin(phase) >= 0 ? 1 : -1;
    const botSignal = square * 52;

    const humanSignal =
      Math.sin(t * 7.2) * 34 +
      Math.cos(t * 15.8 + 0.6) * 20 +
      Math.sin(t * 27.3 + 1.4) * 11;

    const blend = Math.min(1, Math.max(0, cursorEntropy));
    const y = midY + humanSignal * blend + botSignal * (1 - blend);
    points.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }

  return points.join(' ');
}

export function PlateBotDetector() {
  const [preset, setPreset] = useState(HUMAN_PRESET);
  const { clickCadence, cursorEntropy } = preset;
  const score = computeBotProbability(clickCadence, cursorEntropy);
  const isBot = score >= THRESHOLD;
  return <div className="demo-content">
    <div className="flex gap-2" role="group" aria-label="Session type">
      <button aria-pressed={preset === HUMAN_PRESET} onClick={() => setPreset(HUMAN_PRESET)}>Human</button>
      <button aria-pressed={preset === BOT_PRESET} onClick={() => setPreset(BOT_PRESET)}>Bot</button>
    </div>
    <svg viewBox="36 78 382 164" className="wave-chart" role="img" aria-label="Interaction waveform">
      {[110,160,210].map(y => <line key={y} x1="40" x2="414" y1={y} y2={y} stroke="var(--border-subtle)" strokeDasharray="3 4" />)}
      <path d={buildWaveformPath(clickCadence, cursorEntropy)} fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
    <output className="demo-result">Bot score {Math.round(score * 100)}%
      <span className={isBot ? 'status-danger' : 'status-safe'}>{isBot ? 'Bot' : 'Human'}</span>
    </output>
  </div>;
}
