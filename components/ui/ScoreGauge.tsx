"use client";

interface ScoreGaugeProps {
  value: number;
  className?: string;
}

function getColor(value: number): string {
  if (value < 40) return "#D94F4F";
  if (value < 70) return "#e1c07c";
  return "#4CAF50";
}

export function ScoreGauge({ value, className = "" }: ScoreGaugeProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const color = getColor(clamped);
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg width="120" height="120" viewBox="0 0 120 120">
        <circle
          cx="60"
          cy="60"
          r="45"
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="10"
        />
        <circle
          cx="60"
          cy="60"
          r="45"
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 60 60)"
          className="transition-all duration-500"
        />
      </svg>
      <span
        className="absolute text-2xl font-bold"
        style={{ color }}
      >
        {clamped}
      </span>
    </div>
  );
}
