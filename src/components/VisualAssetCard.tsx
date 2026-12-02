import React, { useState } from 'react';
import { Compass, Layers, Sparkles } from 'lucide-react';

interface ArchitecturalPlateProps {
  variant:
    | 'villa'
    | 'apartment'
    | 'turnkey'
    | 'apartment-3bhk'
    | 'commercial-atrium';
  title: string;
}

/**
 * High-craft inline architectural elevation & materiality plate
 * used cleanly for curated studio study slots.
 */
export const ArchitecturalPlate: React.FC<ArchitecturalPlateProps> = ({
  variant,
  title,
}) => {
  const paletteMap: Record<
    ArchitecturalPlateProps['variant'],
    { bg: string; accent: string; secondary: string; code: string; specs: string[] }
  > = {
    apartment: {
      bg: '#231F1D',
      accent: '#C9A978',
      secondary: '#EAE3D8',
      code: 'PLAN // 3BHK-03',
      specs: ['Open Living Axis', 'Concealed Joinery', 'Warm Cove Light'],
    },
    villa: {
      bg: '#1E1B18',
      accent: '#B89768',
      secondary: '#F2ECE2',
      code: 'ELEV // COM-04',
      specs: ['Travertine Portal', 'Acoustic Baffles', 'Museum Spotlights'],
    },
    turnkey: {
      bg: '#29221D',
      accent: '#D4B98C',
      secondary: '#F5F0E8',
      code: 'TURNKEY // 09',
      specs: ['MEP & Civil', 'Bespoke Millwork', 'White-Glove Styling'],
    },
    'apartment-3bhk': {
      bg: '#201C19',
      accent: '#C9A978',
      secondary: '#F2ECE2',
      code: 'WORLI // 3,100 SQ.FT',
      specs: ['Micro-Terrazzo', 'Quarter-Sawn Oak', 'Champagne Trim'],
    },
    'commercial-atrium': {
      bg: '#181615',
      accent: '#B89768',
      secondary: '#ECE6DC',
      code: 'ATRIUM // 4,800 SQ.FT',
      specs: ['Curved Travertine', 'Charred Oak', 'Acoustic Plaster'],
    },
  };

  const config = paletteMap[variant];

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between p-6 select-none"
      style={{ backgroundColor: config.bg }}
      aria-label={title}
    >
      {/* Subtle architectural blueprint grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id={`grid-${variant}`}
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke={config.accent}
              strokeWidth="0.5"
              strokeOpacity="0.4"
            />
          </pattern>
        </defs>
        <rect width="400" height="300" fill={`url(#grid-${variant})`} />

        {/* Architectural floorplan / elevation lines */}
        {variant === 'apartment-3bhk' || variant === 'apartment' ? (
          <g stroke={config.secondary} strokeWidth="1" fill="none" strokeOpacity="0.7">
            <rect x="44" y="42" width="312" height="216" />
            <line x1="168" y1="42" x2="168" y2="175" />
            <line x1="44" y1="175" x2="260" y2="175" />
            <path d="M 168 125 A 42 42 0 0 1 210 167" stroke={config.accent} strokeDasharray="3 3" />
            <circle cx="290" cy="112" r="34" stroke={config.accent} />
            <rect x="256" y="182" width="76" height="44" strokeOpacity="0.45" />
          </g>
        ) : (
          <g stroke={config.secondary} strokeWidth="1" fill="none" strokeOpacity="0.7">
            <path d="M 55 245 L 55 95 A 75 75 0 0 1 205 95 L 205 245" stroke={config.accent} />
            <path d="M 155 245 L 155 110 A 65 65 0 0 1 285 110 L 285 245" />
            <rect x="240" y="68" width="105" height="177" strokeOpacity="0.45" />
            <line x1="35" y1="245" x2="365" y2="245" stroke={config.accent} />
          </g>
        )}
      </svg>

      {/* Top technical architectural spec line */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono tracking-widest text-[#C9A978]">
        <span>{config.code}</span>
        <Layers className="w-4 h-4 opacity-80" />
      </div>

      {/* Material Swatch Trio */}
      <div className="relative z-10 my-auto flex items-center gap-3">
        <div
          className="w-11 h-14 rounded-sm border border-white/15 shadow-inner"
          style={{
            background: 'linear-gradient(135deg, #E7DFD3 0%, #C8B8A4 100%)',
          }}
          title="Honed Travertine"
        />
        <div
          className="w-11 h-14 rounded-sm border border-white/15 shadow-inner"
          style={{
            background: 'linear-gradient(135deg, #5C4332 0%, #36261B 100%)',
          }}
          title="Smoked American Walnut"
        />
        <div
          className="w-11 h-14 rounded-sm border border-white/15 shadow-inner"
          style={{
            background: 'linear-gradient(135deg, #D9BC8C 0%, #9E7C4B 100%)',
          }}
          title="Brushed Champagne Brass"
        />
        <div className="ml-2 text-xs text-[#EAE3D8]/80 space-y-1">
          {config.specs.map((spec) => (
            <div key={spec} className="leading-tight">
              {spec}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom caption */}
      <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/10 text-[11px] text-[#EAE3D8]/70">
        <span>Architectural Study</span>
        <Compass className="w-3.5 h-3.5 text-[#C9A978]" />
      </div>
    </div>
  );
};

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  title?: string;
  blueprintVariant?:
    | 'villa'
    | 'apartment'
    | 'turnkey'
    | 'apartment-3bhk'
    | 'commercial-atrium';
  loading?: 'lazy' | 'eager';
}

export const ResilientMedia: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  title,
  blueprintVariant,
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src && blueprintVariant) {
    return <ArchitecturalPlate variant={blueprintVariant} title={title || alt} />;
  }

  if (!src || hasError) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#2A2624] via-[#3A312B] to-[#181615] flex flex-col items-center justify-center p-6 text-center text-[#F7F4EF]">
        <Sparkles className="w-6 h-6 text-[#C9A978] mb-2 opacity-80" />
        <span className="font-serif text-lg tracking-wide">{title || alt}</span>
        <span className="text-xs text-[#C9A978]/80 mt-1">STUDIO ÉLÉGANCE</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
