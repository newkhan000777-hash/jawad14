import React from 'react';

export default function RoboBuddy({ mood = 'happy', message, size = 'md' }) {
  const dim = size === 'sm' ? 'w-14 h-14' : 'w-20 h-20';
  const eyeColor = mood === 'celebrate' ? '#fde047' : mood === 'thinking' ? '#f97316' : '#38bdf8';

  return (
    <div className="flex items-center gap-3">
      <div className={`${dim} shrink-0 animate-float select-none`}>
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Antenna */}
          <line x1="60" y1="8" x2="60" y2="24" stroke="#4f46e5" strokeWidth="5" strokeLinecap="round" />
          <circle cx="60" cy="8" r="6" fill={mood === 'thinking' ? '#f97316' : '#fde047'} />
          {/* Ears */}
          <rect x="10" y="45" width="12" height="28" rx="6" fill="#06b6d4" />
          <rect x="98" y="45" width="12" height="28" rx="6" fill="#06b6d4" />
          {/* Head 3D */}
          <rect x="20" y="24" width="80" height="68" rx="22" fill="#4f46e5" />
          <rect x="20" y="24" width="80" height="60" rx="22" fill="#6366f1" />
          {/* Visor Screen */}
          <rect x="30" y="36" width="60" height="34" rx="12" fill="#0f172a" />
          {/* Eyes */}
          {mood === 'celebrate' ? (
            <>
              <path d="M40 54 Q46 44 52 54" stroke={eyeColor} strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M68 54 Q74 44 80 54" stroke={eyeColor} strokeWidth="4" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="45" cy="52" r="6" fill={eyeColor} />
              <circle cx="75" cy="52" r="6" fill={eyeColor} />
              <circle cx="47" cy="50" r="2" fill="#ffffff" />
              <circle cx="77" cy="50" r="2" fill="#ffffff" />
            </>
          )}
          {/* Smile */}
          <path
            d={mood === 'thinking' ? 'M48 78 L72 78' : 'M45 75 Q60 86 75 75'}
            stroke="#fde047"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          {/* Body Collar */}
          <rect x="36" y="92" width="48" height="20" rx="10" fill="#06b6d4" />
          <text x="60" y="106" textAnchor="middle" fontSize="11" fontWeight="900" fill="#ffffff" fontFamily="Arial">
            J14
          </text>
        </svg>
      </div>

      {message && (
        <div className="relative bg-white border-2 border-indigo-200 rounded-2xl px-4 py-2.5 shadow-sm text-sm font-bold text-slate-700">
          {message}
        </div>
      )}
    </div>
  );
}