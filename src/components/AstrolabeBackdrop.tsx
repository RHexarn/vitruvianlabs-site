import React from 'react';

interface AstrolabeBackdropProps {
  className?: string;
}

export const AstrolabeBackdrop: React.FC<AstrolabeBackdropProps> = ({ className = '' }) => {
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 800 800"
        className="w-full h-full opacity-[0.14]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer rotating calibrated astrolabe ring */}
        <g className="astrolabe-spin-slow" style={{ transformOrigin: '400px 400px' }}>
          <circle cx="400" cy="400" r="360" stroke="#D4AF6A" strokeWidth="1" />
          <circle cx="400" cy="400" r="342" stroke="#D4AF6A" strokeWidth="0.6" strokeOpacity="0.6" />
          {ticks.map((deg) => {
            const major = deg % 30 === 0;
            const mid = deg % 15 === 0 && !major;
            const r1 = 360;
            const r2 = major ? 332 : mid ? 344 : 351;
            const rad = (deg * Math.PI) / 180;
            const x1 = 400 + r1 * Math.cos(rad);
            const y1 = 400 + r1 * Math.sin(rad);
            const x2 = 400 + r2 * Math.cos(rad);
            const y2 = 400 + r2 * Math.sin(rad);
            return (
              <line
                key={deg}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#D4AF6A"
                strokeWidth={major ? '1.1' : '0.6'}
                strokeOpacity={major ? '0.9' : '0.5'}
              />
            );
          })}
        </g>

        {/* Inner counter-rotating Vitruvian square & harmonic arcs */}
        <g className="astrolabe-spin-reverse" style={{ transformOrigin: '400px 400px' }}>
          <circle cx="400" cy="400" r="248" stroke="#D4AF6A" strokeWidth="0.75" strokeDasharray="4 6" />
          <rect
            x="224.6"
            y="224.6"
            width="350.8"
            height="350.8"
            stroke="#D4AF6A"
            strokeWidth="0.75"
            strokeOpacity="0.65"
          />
          <rect
            x="224.6"
            y="224.6"
            width="350.8"
            height="350.8"
            transform="rotate(45 400 400)"
            stroke="#56C2A8"
            strokeWidth="0.6"
            strokeOpacity="0.45"
          />
        </g>

        {/* Static crosshair axes & verdigris cardinal vertices */}
        <line x1="40" y1="400" x2="760" y2="400" stroke="#242E3D" strokeWidth="1" />
        <line x1="400" y1="40" x2="400" y2="760" stroke="#242E3D" strokeWidth="1" />
        <circle cx="400" cy="152" r="3" fill="#56C2A8" fillOpacity="0.75" />
        <circle cx="400" cy="648" r="3" fill="#56C2A8" fillOpacity="0.75" />
        <circle cx="152" cy="400" r="3" fill="#D4AF6A" fillOpacity="0.75" />
        <circle cx="648" cy="400" r="3" fill="#D4AF6A" fillOpacity="0.75" />
      </svg>
    </div>
  );
};
