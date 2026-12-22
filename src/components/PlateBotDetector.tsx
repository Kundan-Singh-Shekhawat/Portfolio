import { useMemo, useState } from 'react';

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

function buildBaselineStepPath(clickCadence: number): string {
  const xStart = 40;
  const width = 374;
  const yBase = 236;
  const ticks = Math.max(4, Math.min(20, Math.round(4 + (clickCadence / 120) * 16)));
  const segWidth = width / ticks;
  const parts: string[] = [];
  for (let i = 0; i < ticks; i += 1) {
    const x = xStart + i * segWidth;
    parts.push(`M ${x.toFixed(1)} ${yBase - 12} L ${x.toFixed(1)} ${yBase + 6}`);
  }
  return parts.join(' ');
}

/**
 * Interactive behavioral telemetry & probability gauge plate for Web Interaction Bot Detector.
 */
export function PlateBotDetector() {
  const [clickCadence, setClickCadence] = useState(HUMAN_PRESET.clickCadence);
  const [cursorEntropy, setCursorEntropy] = useState(HUMAN_PRESET.cursorEntropy);

  const botProb = useMemo(
    () => computeBotProbability(clickCadence, cursorEntropy),
    [clickCadence, cursorEntropy]
  );

  const waveformPath = useMemo(
    () => buildWaveformPath(clickCadence, cursorEntropy),
    [clickCadence, cursorEntropy]
  );

  const cadenceTicksPath = useMemo(
    () => buildBaselineStepPath(clickCadence),
    [clickCadence]
  );

  const classification =
    botProb >= THRESHOLD ? 'BOT' : botProb >= 0.35 ? 'SUSPICIOUS' : 'HUMAN';
  const action =
    botProb >= THRESHOLD ? 'BLOCK' : botProb >= 0.35 ? 'CAPTCHA' : 'ALLOW';

  const isHumanPreset =
    clickCadence === HUMAN_PRESET.clickCadence &&
    cursorEntropy === HUMAN_PRESET.cursorEntropy;
  const isBotPreset =
    clickCadence === BOT_PRESET.clickCadence &&
    cursorEntropy === BOT_PRESET.cursorEntropy;

  return (
    <div>
      <div className="px-4 sm:px-5 pt-5">
        <p className="widget-label">Interaction telemetry waveform</p>
        <svg viewBox="25 28 410 270" role="img" aria-label={`Interaction waveform, cadence ${clickCadence}, entropy ${cursorEntropy.toFixed(2)}`} className="wave-chart">
          <rect x="40" y="58" width="374" height="196" rx="6" fill="var(--bg-widget)" stroke="var(--border-subtle)" />
          {[106, 160, 214].map(y => <line key={y} x1="40" x2="414" y1={y} y2={y} stroke="var(--border-subtle)" strokeDasharray="3 4" />)}
          <path d={waveformPath} stroke="var(--accent-primary)" strokeWidth="2" fill="none" />
          <path d={cadenceTicksPath} stroke="var(--text-muted)" strokeWidth="1" />
        </svg>
        <p className="widget-label">{`Cadence: ${clickCadence} evt/min · Entropy: ${cursorEntropy.toFixed(2)}`}</p>
        <div className="bullet-graph" role="img" aria-label={`Bot probability ${Math.round(botProb*100)} percent, cutoff 65 percent, action ${action}`}>
          <div className="bullet-heading"><strong>P(Bot) {Math.round(botProb*100)}%</strong><span className={botProb >= THRESHOLD ? 'status-danger' : action === 'CAPTCHA' ? 'status-warn' : 'status-safe'}>{action}</span></div>
          <div className="bullet-track">
            <span className="prob-bar" style={{width: `${botProb*100}%`, background: botProb >= THRESHOLD ? 'var(--status-danger)' : 'var(--status-safe)'}} />
            <span className="cutoff-rule" />
          </div>
          <div className="bullet-labels"><span>Low 0–40%</span><span>Watch 40–65%</span><span>Bot 65–100%</span></div>
          <p className="widget-label">Cutoff 65%</p>
        </div>
        <div className="pt-4 pb-5 space-y-1 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.06em] uppercase text-muted">
          <p className="text-white/95">
            MODEL ACCURACY: 89% · BEHAVIORAL SESSION CLASSIFIER
          </p>
          <p>FEATURES: CLICK CADENCE · CURSOR ENTROPY · SCROLL VARIANCE</p>
        </div>
      </div>

      {/* Interactive Control Panel */}
      <div className="border-t border-white/12 p-4 sm:p-5 space-y-4 bg-white/[0.02]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-muted">
            Session type
          </span>
          <span
            className={`font-mono-tech text-[10px] uppercase tracking-[0.12em] rounded-full px-2.5 py-0.5 border tabular-nums ${
              classification === 'BOT'
                ? 'status-safe'
                : classification === 'SUSPICIOUS'
                  ? 'status-warn'
                  : 'status-safe'
            }`}
          >
            {`${classification} · ${(botProb * 100).toFixed(0)}%`}
          </span>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={isHumanPreset}
            onClick={() => {
              setClickCadence(HUMAN_PRESET.clickCadence);
              setCursorEntropy(HUMAN_PRESET.cursorEntropy);
            }}
            className={`font-mono-tech text-[10px] uppercase tracking-[0.1em] px-3.5 py-1.5 rounded-full border transition-all cursor-pointer ${
              isHumanPreset
                ? 'is-selected'
                : 'widget-option'
            }`}
          >
            Human Session
          </button>
          <button
            type="button"
            aria-pressed={isBotPreset}
            onClick={() => {
              setClickCadence(BOT_PRESET.clickCadence);
              setCursorEntropy(BOT_PRESET.cursorEntropy);
            }}
            className={`font-mono-tech text-[10px] uppercase tracking-[0.1em] px-3.5 py-1.5 rounded-full border transition-all cursor-pointer ${
              isBotPreset
                ? 'is-selected'
                : 'widget-option'
            }`}
          >
            Automated Bot
          </button>
        </div>

        {/* Feature sliders */}
        <div className="space-y-3">
          <div className="flex items-center gap-4">
            <label
              htmlFor="bot-cadence-slider"
              className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-muted w-[112px] shrink-0"
            >
              Click Cadence
            </label>
            <input
              id="bot-cadence-slider"
              type="range"
              min={2}
              max={120}
              step={2}
              value={clickCadence}
              onChange={(event) => setClickCadence(parseInt(event.target.value, 10))}
              style={{ "--range-progress": `${((clickCadence-2)/118)*100}%` } as React.CSSProperties}
              className="plate-slider flex-1"
            />
            <span className="font-mono-tech text-[11px] text-white w-[56px] text-right shrink-0 tabular-nums">
              {`${clickCadence}/m`}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <label
              htmlFor="bot-entropy-slider"
              className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-muted w-[112px] shrink-0"
            >
              Cursor Entropy
            </label>
            <input
              id="bot-entropy-slider"
              type="range"
              min={0.05}
              max={0.95}
              step={0.01}
              value={cursorEntropy}
              onChange={(event) => setCursorEntropy(parseFloat(event.target.value))}
              style={{ "--range-progress": `${((cursorEntropy-.05)/.9)*100}%` } as React.CSSProperties}
              className="plate-slider flex-1"
            />
            <span className="font-mono-tech text-[11px] text-white w-[56px] text-right shrink-0 tabular-nums">
              {cursorEntropy.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
