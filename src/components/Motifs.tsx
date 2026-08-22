export function Divider({ className = "", color = "#B58A3A" }: { className?: string; color?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden>
      <svg width="60" height="12" viewBox="0 0 60 12" fill="none"><path d="M0 6 H48" stroke={color} strokeWidth="1"/><circle cx="54" cy="6" r="2.4" fill={color}/></svg>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M12 2 C14 6 18 8 12 12 C6 8 10 6 12 2 Z" fill={color}/>
        <path d="M12 22 C10 18 6 16 12 12 C18 16 14 18 12 22 Z" fill={color} opacity="0.7"/>
        <path d="M2 12 C6 10 8 6 12 12 C8 18 6 14 2 12 Z" fill={color} opacity="0.55"/>
        <path d="M22 12 C18 14 16 18 12 12 C16 6 18 10 22 12 Z" fill={color} opacity="0.55"/>
      </svg>
      <svg width="60" height="12" viewBox="0 0 60 12" fill="none"><path d="M60 6 H12" stroke={color} strokeWidth="1"/><circle cx="6" cy="6" r="2.4" fill={color}/></svg>
    </div>
  );
}

export function LeafSprig({ className = "", color = "#365C3A" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden>
      <path d="M40 72 C38 50 42 30 40 8" stroke={color} strokeWidth="1.4"/>
      {[52, 42, 32, 22].map((y, i) => (
        <g key={i}>
          <path d={`M40 ${y} Q${26 - i * 2} ${y - 8} ${20 - i * 2} ${y - 2}`} stroke={color} strokeWidth="1.1"/>
          <ellipse cx={23 - i * 2} cy={y - 5} rx="7" ry="3.4" transform={`rotate(-28 ${23 - i * 2} ${y - 5})`} fill={color} opacity="0.35"/>
          <path d={`M40 ${y + 8} Q${54 + i * 2} ${y} ${60 + i * 2} ${y + 6}`} stroke={color} strokeWidth="1.1"/>
          <ellipse cx={57 + i * 2} cy={y + 3} rx="7" ry="3.4" transform={`rotate(28 ${57 + i * 2} ${y + 3})`} fill={color} opacity="0.35"/>
        </g>
      ))}
    </svg>
  );
}

export function Paisley({ className = "", color = "#B58A3A", opacity = 0.12 }: { className?: string; color?: string; opacity?: number }) {
  return (
    <svg className={className} viewBox="0 0 120 160" fill="none" aria-hidden style={{opacity}}>
      <path d="M60 10 C100 30 110 70 88 104 C70 132 34 138 20 112 C8 90 22 68 44 66 C62 64 74 78 68 94 C63 106 46 108 42 96 C39 87 48 80 56 84"
        stroke={color} strokeWidth="2.2"/>
      <circle cx="58" cy="92" r="4" fill={color}/>
      <path d="M30 130 Q60 150 96 126" stroke={color} strokeWidth="1.4" strokeDasharray="2 5"/>
      <circle cx="98" cy="24" r="3" fill={color}/>
      <circle cx="108" cy="44" r="2" fill={color}/>
    </svg>
  );
}

export function CornerMotif({ className = "", color = "#B58A3A" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 60" fill="none" aria-hidden>
      <path d="M2 58 V20 Q2 2 20 2 H58" stroke={color} strokeWidth="1.4"/>
      <path d="M8 58 V24 Q8 8 24 8 H58" stroke={color} strokeWidth="1" strokeDasharray="3 4"/>
      <circle cx="14" cy="14" r="3.2" fill={color}/>
      <path d="M14 26 Q19 21 14 15 Q9 21 14 26 Z" fill={color} opacity="0.6"/>
    </svg>
  );
}

export function GrainStalk({ className = "", color = "#B58A3A" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 90" fill="none" aria-hidden>
      <path d="M20 88 V30" stroke={color} strokeWidth="1.6"/>
      {[...Array(5)].map((_, i) => {
        const y = 30 + i * 9;
        return (
          <g key={i}>
            <ellipse cx="13" cy={y} rx="3.2" ry="6.4" transform={`rotate(24 13 ${y})`} fill={color} opacity="0.75"/>
            <ellipse cx="27" cy={y} rx="3.2" ry="6.4" transform={`rotate(-24 27 ${y})`} fill={color} opacity="0.75"/>
          </g>
        );
      })}
      <ellipse cx="20" cy="22" rx="3.4" ry="7.5" fill={color}/>
    </svg>
  );
}
