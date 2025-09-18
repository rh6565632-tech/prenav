import React from 'react';

const EmotionMeter: React.FC<{ intensity: number }> = ({ intensity }) => {
  const normalizedIntensity = Math.max(0, Math.min(100, intensity));
  const angle = -90 + (normalizedIntensity / 100) * 180;
  
  const getMeterColor = (value: number) => {
    if (value < 40) return 'text-sky-400';
    if (value < 75) return 'text-amber-400';
    return 'text-red-500';
  };

  const colorClass = getMeterColor(normalizedIntensity);

  return (
    <div className="relative w-48 h-24">
      <svg className="w-full h-full" viewBox="0 0 200 100">
        <path
          d="M 10 90 A 90 90 0 0 1 190 90"
          fill="none"
          stroke="currentColor"
          className="text-slate-700"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M 10 90 A 90 90 0 0 1 190 90"
          fill="none"
          stroke="currentColor"
          className={colorClass}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray="282.74"
          strokeDashoffset={282.74 - (normalizedIntensity / 100) * 141.37}
          style={{ transition: 'stroke-dashoffset 0.5s ease-in-out' }}
        />
      </svg>
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center"
      >
        <span className={`text-3xl font-bold ${colorClass}`}>
          {normalizedIntensity}
        </span>
        <span className="text-sm text-slate-400 block -mt-1">Intensity</span>
      </div>
    </div>
  );
};

export default EmotionMeter;
