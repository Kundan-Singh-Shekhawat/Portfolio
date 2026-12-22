import { useState } from 'react';

interface SampleUrl {
  url: string;
  probability: number;
}

const SAMPLE_URLS: SampleUrl[] = [
  { url: 'docs.example.org', probability: 0.14 },
  { url: 'login-check.example', probability: 0.54 },
  { url: 'verify-0x.example', probability: 0.86 },
];

const BASE_X_START = 52;
const BASE_X_END = 588;
const BASE_WIDTH = BASE_X_END - BASE_X_START;
const BASE_Y = 262;
const CENTER_X = 320;

function getPolicyLabel(threshold: number): string {
  if (threshold < 0.45) return 'STRICT POLICY';
  if (threshold > 0.7) return 'PERMISSIVE';
  return 'BALANCED POLICY';
}

/**
 * Interactive threshold policy radar plate for Malicious Link Detector.
 */
export function PlateMaliciousLink() {
  const [threshold, setThreshold] = useState(0.6);

  const cutoffX = BASE_X_START + threshold * BASE_WIDTH;
  const labelOnLeft = threshold > 0.72;
  const policyLabel = getPolicyLabel(threshold);

  return (
    <div>
      {/* Technical Vector Diagram */}
      <div className="px-4 sm:px-5 pt-5">
        <div className="schedule-scroll" tabIndex={0} role="region" aria-label="Risk probability chart">
        <svg
          viewBox="0 0 640 300"
          fill="none"
          role="img"
          aria-label={`URL probability radar with decision cutoff at ${threshold.toFixed(2)}`}
          className="w-full h-auto block"
        >
          <defs>
            <clipPath id="cutoff-arc-clip">
              <rect x="0" y="0" width={cutoffX} height="300" />
            </clipPath>
          </defs>

          <rect width="640" height="300" fill="var(--bg-widget)" />

          <g className="radar-sweep">
            <path d="M320 262 L72 262 A248 212 0 0 1 100 164Z" fill="var(--border-subtle)" />
            <path d="M320 262 L100 164" stroke="var(--accent-primary)" strokeWidth="2" />
          </g>
          {/* Concentric semicircular radar arcs */}
          <path
            d={`M ${CENTER_X - 268} ${BASE_Y} A 268 232 0 0 1 ${CENTER_X + 268} ${BASE_Y}`}
            stroke="var(--text-muted)"
            strokeWidth="1"
          />
          <path
            d={`M ${CENTER_X - 210} ${BASE_Y} A 210 182 0 0 1 ${CENTER_X + 210} ${BASE_Y}`}
            stroke="var(--text-muted)"
            strokeWidth="1"
          />
          <path
            d={`M ${CENTER_X - 154} ${BASE_Y} A 154 132 0 0 1 ${CENTER_X + 154} ${BASE_Y}`}
            stroke="var(--text-muted)"
            strokeWidth="1"
          />
          <path
            d={`M ${CENTER_X - 102} ${BASE_Y} A 102 88 0 0 1 ${CENTER_X + 102} ${BASE_Y}`}
            stroke="var(--text-muted)"
            strokeWidth="1"
          />

          {/* Highlighted inner arc swept up to the cutoff line */}
          <path
            d={`M ${CENTER_X - 268} ${BASE_Y} A 268 232 0 0 1 ${CENTER_X + 268} ${BASE_Y}`}
            stroke="rgba(255,255,255,0.52)"
            strokeWidth="1.2"
            clipPath="url(#cutoff-arc-clip)"
          />
          <path
            d={`M ${CENTER_X - 102} ${BASE_Y} A 102 88 0 0 1 ${CENTER_X + 102} ${BASE_Y}`}
            stroke="var(--accent-primary)"
            strokeWidth="1.6"
            clipPath="url(#cutoff-arc-clip)"
          />

          {/* Subtle probability grid ticks */}
          {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
            const x = BASE_X_START + tick * BASE_WIDTH;
            return (
              <line
                key={tick}
                x1={x}
                y1={BASE_Y - 6}
                x2={x}
                y2={BASE_Y + 6}
                stroke="var(--text-muted)"
                strokeWidth="1"
              />
            );
          })}

          {/* Baseline */}
          <line
            x1={36}
            y1={BASE_Y}
            x2={604}
            y2={BASE_Y}
            stroke="var(--text-muted)"
            strokeWidth="1"
          />

          {/* Axis labels */}
          <text
            x={BASE_X_START}
            y={BASE_Y + 24}
            fill="var(--text-muted)"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="12"
            textAnchor="start"
          >
            0.00
          </text>
          <text
            x={CENTER_X}
            y={BASE_Y + 24}
            fill="var(--text-muted)"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="12"
            textAnchor="middle"
          >
            0.50
          </text>
          <text
            x={BASE_X_END}
            y={BASE_Y + 24}
            fill="var(--text-muted)"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="12"
            textAnchor="end"
          >
            1.00
          </text>

          {/* Movable vertical dashed CUTOFF line */}
          <line
            x1={cutoffX}
            y1={36}
            x2={cutoffX}
            y2={BASE_Y + 4}
            stroke="var(--accent-primary)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <circle cx={cutoffX} cy={BASE_Y} r="4.5" fill="var(--text-primary)" />
          <text
            x={labelOnLeft ? cutoffX - 10 : cutoffX + 10}
            y={50}
            fill="var(--text-primary)"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="12"
            textAnchor={labelOnLeft ? 'end' : 'start'}
          >
            {`CUTOFF ${threshold.toFixed(2)}`}
          </text>

          {/* Sample points plotted on baseline */}
          {SAMPLE_URLS.map((sample) => {
            const x = BASE_X_START + sample.probability * BASE_WIDTH;
            const isMalicious = sample.probability >= threshold;
            return (
              <g key={sample.url}>
                <circle
                  cx={x}
                  cy={BASE_Y}
                  r="5.5"
                  fill={isMalicious ? 'var(--status-danger)' : 'var(--bg-widget)'}
                  stroke="var(--accent-primary)"
                  strokeWidth="1.5"
                />
                <text
                  x={x}
                  y={BASE_Y - 14}
                  fill={isMalicious ? 'var(--text-primary)' : 'var(--text-muted)'}
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  fontSize="12"
                  textAnchor="middle"
                >
                  {sample.probability.toFixed(2)}
                </text>
              </g>
            );
          })}
        </svg>
        </div>

        {/* Monospace Metrics Readout */}
        <div className="pt-4 pb-5 space-y-1 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.06em] uppercase text-muted">
          <p className="text-white/95">
            TEST ACCURACY: 93% (UP FROM 72% BASELINE)
          </p>
          <p>PRECISION: 91% · RECALL: 92% · TF-IDF + LOGISTIC REGRESSION</p>
        </div>
      </div>

      {/* Interactive Policy Control Panel */}
      <div className="border-t border-white/12 p-4 sm:p-5 space-y-4 bg-white/[0.02]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-muted">
            Risk threshold
          </span>
          <span className="glass-chip font-mono-tech text-[10px] uppercase tracking-[0.12em] rounded-full px-2.5 py-0.5 text-white">
            {policyLabel}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <input
            type="range"
            style={{ "--range-progress": `${(threshold-.1)*125}%` } as React.CSSProperties}
            min={0.1}
            max={0.9}
            step={0.05}
            value={threshold}
            onChange={(event) => setThreshold(parseFloat(event.target.value))}
            aria-label="Decision probability threshold"
            className="plate-slider flex-1"
          />
          <span className="font-mono-tech text-[11px] sm:text-xs text-white shrink-0 whitespace-nowrap min-w-[112px] text-right tabular-nums">
            {`Threshold: ${threshold.toFixed(2)}`}
          </span>
        </div>


        <div className="sample-results">
          {SAMPLE_URLS.map((sample) => {
            const isMalicious = sample.probability >= threshold;
            return (
              <div key={sample.url} className={`sample-row ${isMalicious ? 'is-danger' : ''}`}>
                <span className="sample-url">{sample.url}</span>
                <span className="sample-score">{`p=${sample.probability.toFixed(2)}`}</span>
                <span className={isMalicious ? 'status-danger' : 'status-safe'}>{isMalicious ? '! Malicious' : '✓ Benign'}</span>
              </div>
            );
          })}
        </div>

        <p className="font-mono-tech text-[10px] text-muted leading-relaxed">
          Lower the threshold to flag more links. The scores stay the same.
        </p>
      </div>
    </div>
  );
}
