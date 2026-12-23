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

export function PlateMaliciousLink() {
  const [threshold, setThreshold] = useState(0.6);

  return <div className="demo-content">
    <div className="browser-bar" aria-hidden="true"><i /><span>↤　↦　↻</span><b>Link detector</b></div>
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
      <span className="text-sm shrink-0 tabular-nums">
        {`Threshold: ${threshold.toFixed(2)}`}
      </span>
    </div>
    <div className="sample-results" aria-live="polite">
      {SAMPLE_URLS.map((sample) => {
        const isMalicious = sample.probability >= threshold;
        return (
          <div key={sample.url} className={`sample-row ${isMalicious ? 'is-danger' : ''}`}>
            <span className="sample-url">{sample.url}</span>
            <span className="sample-score">{`${Math.round(sample.probability * 100)}%`}</span>
            <span className={isMalicious ? 'status-danger' : 'status-safe'}>{isMalicious ? '! Malicious' : '✓ Benign'}</span>
          </div>
        );
      })}
    </div>

  </div>;
}
