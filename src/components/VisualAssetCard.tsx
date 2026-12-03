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

export const ArchitecturalPlate: React.FC<ArchitecturalPlateProps> = ({
  variant,
  title,
}) => {
  const paletteMap: Record<
    ArchitecturalPlateProps['variant'],
    { bg: string; accent: string; secondary: string; code: string; specs: string[] }
  > = {
    apartment: {
      bg: '#20201E',
      accent: '#B89B68',
      secondary: '#F5F0E8',
      code: 'SPACE PLANNING · 2D ZONING',
      specs: ['Circulation Flow', 'Daylight Orientation', 'Ergonomic Layout'],
    },
    villa: {
      bg: '#252421',
      accent: '#B89B68',
      secondary: '#F5F0E8',
      code: 'ARCHITECTURE · ELEVATION',
      specs: ['Massing & Facade', 'Courtyard Axis', 'Spatial Proportion'],
    },
    turnkey: {
      bg: '#23211E',
      accent: '#D8C9B5',
      secondary: '#FFFFFF',
      code: 'COMPLETE SOLUTIONS',
      specs: ['Design Drawings', 'Finish Schedules', 'Site Coordination'],
    },
    'apartment-3bhk': {
      bg: '#20201E',
      accent: '#B89B68',
      secondary: '#F5F0E8',
      code: 'STUDY · 3BHK SPACE PLAN',
      specs: ['Living-Dining Axis', 'Private Suite Buffer', 'Editable Studio Plan'],
    },
    'commercial-atrium': {
      bg: '#1D1D1B',
      accent: '#B89B68',
      secondary: '#F5F0E8',
      code: '3D VISUALIZATION STUDY',
      specs: ['Portal Geometry', 'Material Harmony', 'Lighting Mood'],
    },
  };

  const config = paletteMap[variant];

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between p-4 sm:p-6 select-none"
      style={{ backgroundColor: config.bg }}
      aria-label={title}
    >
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

      <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono tracking-widest text-[#B89B68]">
        <span className="truncate">{config.code}</span>
        <Layers className="w-4 h-4 opacity-80 shrink-0" />
      </div>

      <div className="relative z-10 my-auto flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3">
        <div
          className="w-8 h-11 sm:w-11 sm:h-14 shrink-0 rounded-sm border border-white/15 shadow-inner"
          style={{
            background: 'linear-gradient(135deg, #F5F0E8 0%, #D8C9B5 100%)',
          }}
          title="Warm Ivory & Beige"
        />
        <div
          className="w-8 h-11 sm:w-11 sm:h-14 shrink-0 rounded-sm border border-white/15 shadow-inner"
          style={{
            background: 'linear-gradient(135deg, #A99A89 0%, #6E6256 100%)',
          }}
          title="Soft Taupe"
        />
        <div
          className="w-8 h-11 sm:w-11 sm:h-14 shrink-0 rounded-sm border border-white/15 shadow-inner"
          style={{
            background: 'linear-gradient(135deg, #D8C196 0%, #B89B68 100%)',
          }}
          title="Champagne Gold"
        />
        <div className="ml-1 sm:ml-2 min-w-0 text-[11px] sm:text-xs text-[#F5F0E8]/85 space-y-1">
          {config.specs.map((spec) => (
            <div key={spec} className="leading-tight">
              {spec}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/10 text-[10px] sm:text-[11px] text-[#D8C9B5]/80">
        <span>SHILLJA DESIGN STUDIO</span>
        <Compass className="w-3.5 h-3.5 text-[#B89B68] shrink-0" />
      </div>
    </div>
  );
};

interface BareShellVisualProps {
  variant: 'living-shell' | 'bedroom-shell' | 'kitchen-shell' | 'office-shell';
}

/**
 * Architectural bare-shell / raw civil condition drawing used strictly as an
 * honest editable "BEFORE" demo placeholder for the interactive comparison slider.
 */
export const BareShellVisual: React.FC<BareShellVisualProps> = ({ variant }) => {
  const detailsMap: Record<
    BareShellVisualProps['variant'],
    { subtitle: string; notes: string[] }
  > = {
    'living-shell': {
      subtitle: 'UNFINISHED DOUBLE-HEIGHT RCC SHELL · DEMO PLACEHOLDER',
      notes: ['Raw Concrete Ceiling Slab', 'Unplastered Masonry Wall', 'Pending Lighting Points'],
    },
    'bedroom-shell': {
      subtitle: 'BARE BEDROOM MASONRY SHELL · DEMO PLACEHOLDER',
      notes: ['Exposed Brick Headboard Wall', 'Conduit Rough-In', 'Unfinished Subfloor'],
    },
    'kitchen-shell': {
      subtitle: 'RAW UTILITY & PLUMBING SHELL · DEMO PLACEHOLDER',
      notes: ['Marked Island Footprint', 'Uncapped Plumbing Lines', 'Pending Cabinetry Millwork'],
    },
    'office-shell': {
      subtitle: 'BARE COMMERCIAL FLOORPLATE · DEMO PLACEHOLDER',
      notes: ['Exposed Structural Columns', 'Unfinished Acoustic Ceiling', 'Pending Glass Partitions'],
    },
  };

  const info = detailsMap[variant];

  return (
    <div className="relative w-full h-full bg-[#312F2C] overflow-hidden select-none flex flex-col justify-between p-3.5 sm:p-8">
      {/* Architectural perspective wireframe & raw concrete texture lines */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id={`brick-${variant}`} width="48" height="24" patternUnits="userSpaceOnUse">
            <rect width="48" height="24" fill="none" stroke="#5A554E" strokeWidth="0.7" strokeOpacity="0.45" />
            <line x1="24" y1="0" x2="24" y2="12" stroke="#5A554E" strokeWidth="0.7" strokeOpacity="0.45" />
            <line x1="0" y1="12" x2="48" y2="12" stroke="#5A554E" strokeWidth="0.7" strokeOpacity="0.45" />
          </pattern>
        </defs>

        {/* Raw masonry backdrop */}
        <rect width="800" height="500" fill="#2B2926" />
        <rect x="130" y="75" width="540" height="310" fill={`url(#brick-${variant})`} opacity="0.65" />

        {/* 1-point architectural room shell perspective lines */}
        <g stroke="#A99A89" strokeWidth="1.2" fill="none" strokeOpacity="0.65">
          <rect x="130" y="75" width="540" height="310" />
          <line x1="0" y1="0" x2="130" y2="75" />
          <line x1="800" y1="0" x2="670" y2="75" />
          <line x1="0" y1="500" x2="130" y2="385" />
          <line x1="800" y1="500" x2="670" y2="385" />
        </g>

        {/* Dimension / MEP callouts specific to room type */}
        {variant === 'kitchen-shell' && (
          <g stroke="#B89B68" strokeWidth="1.4" strokeDasharray="6 4" fill="none" strokeOpacity="0.85">
            <rect x="250" y="260" width="300" height="105" />
            <line x1="250" y1="210" x2="550" y2="210" />
            <circle cx="320" cy="235" r="8" />
            <circle cx="480" cy="235" r="8" />
          </g>
        )}
        {variant === 'bedroom-shell' && (
          <g stroke="#B89B68" strokeWidth="1.4" strokeDasharray="6 4" fill="none" strokeOpacity="0.85">
            <rect x="240" y="135" width="320" height="175" />
            <rect x="275" y="255" width="250" height="115" />
            <circle cx="215" cy="215" r="10" />
            <circle cx="585" cy="215" r="10" />
          </g>
        )}
        {variant === 'living-shell' && (
          <g stroke="#B89B68" strokeWidth="1.4" strokeDasharray="6 4" fill="none" strokeOpacity="0.85">
            <rect x="305" y="85" width="190" height="295" />
            <rect x="180" y="275" width="175" height="90" />
            <line x1="65" y1="40" x2="65" y2="440" />
          </g>
        )}
        {variant === 'office-shell' && (
          <g stroke="#B89B68" strokeWidth="1.4" strokeDasharray="6 4" fill="none" strokeOpacity="0.85">
            <rect x="210" y="250" width="380" height="110" />
            <line x1="540" y1="80" x2="540" y2="380" />
            <line x1="620" y1="80" x2="620" y2="380" />
          </g>
        )}
      </svg>

      {/* Top Left Placeholder Caption (leaves room for BEFORE badge) */}
      <div className="relative z-10 mt-1 sm:mt-6 max-w-md">
        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.16em] text-[#D8C9B5]/90 uppercase mb-1.5 sm:mb-2">
          {info.subtitle}
        </p>
        <div className="space-y-0.5 sm:space-y-1 text-[11px] sm:text-xs text-[#F5F0E8]/75">
          {info.notes.map((n) => (
            <div key={n}>· {n}</div>
          ))}
        </div>
      </div>

      <div className="relative z-10 text-[10px] sm:text-[11px] font-mono text-[#A99A89]">
        Replace with actual pre-renovation site photograph when available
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
  fit?: 'cover' | 'contain';
}

export const ResilientMedia: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  title,
  blueprintVariant,
  loading = 'lazy',
  fit = 'cover',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src && blueprintVariant) {
    return <ArchitecturalPlate variant={blueprintVariant} title={title || alt} />;
  }

  if (!src || hasError) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#2A2926] via-[#34312D] to-[#20201E] flex flex-col items-center justify-center p-6 text-center text-[#F5F0E8]">
        <Sparkles className="w-6 h-6 text-[#B89B68] mb-2 opacity-80" />
        <span className="font-serif text-lg tracking-wide">{title || alt}</span>
        <span className="text-xs text-[#D8C9B5]/80 mt-1">SHILLJA DESIGN STUDIO</span>
      </div>
    );
  }

  const fitClass = fit === 'contain' ? 'object-contain' : 'object-cover';

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${fitClass} ${className}`}
    />
  );
};
