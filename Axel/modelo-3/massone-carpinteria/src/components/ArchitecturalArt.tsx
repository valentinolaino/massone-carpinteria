import React from 'react';
import { COLOR_SWATCHES, FinishColor } from '../data/massone';

interface ArchitecturalArtProps {
  variant:
    | 'hero'
    | 'rack'
    | 'vajillero'
    | 'cajonera'
    | 'mesa-luz'
    | 'recepcion'
    | 'placar'
    | 'modular'
    | 'edificio'
    | 'empresarial';
  color?: FinishColor;
  term?: string;
  config?: string;
  manija?: string;
  medida?: string | number;
  className?: string;
}

export const ArchitecturalArt: React.FC<ArchitecturalArtProps> = ({
  variant,
  color = 'Roble',
  term = 'Recta',
  config = 'Puertas',
  manija = 'Oculta',
  medida = 120,
  className = '',
}) => {
  const palette = COLOR_SWATCHES[color] || COLOR_SWATCHES.Roble;
  const rx = term === 'Curva' ? 14 : 2;
  const widthLabel = typeof medida === 'number' ? `${medida} cm` : String(medida);

  return (
    <svg
      viewBox="0 0 640 460"
      className={`w-full h-full block select-none ${className}`}
      role="img"
      aria-label={`Plano técnico de ${variant}`}
    >
      <defs>
        <pattern id={`grid-${variant}`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#E5E0D3" strokeWidth="0.7" />
        </pattern>
        <pattern id={`grain-${variant}-${color}`} width="60" height="12" patternUnits="userSpaceOnUse">
          <path
            d="M 0 4 Q 15 2 30 4 T 60 4 M 0 9 Q 20 11 40 9 T 60 9"
            fill="none"
            stroke={palette.grain}
            strokeWidth="0.8"
            opacity="0.32"
          />
        </pattern>
      </defs>

      {/* Architectural drafting backdrop */}
      <rect width="640" height="460" fill="#F6F3EB" />
      <rect width="640" height="460" fill={`url(#grid-${variant})`} />

      {/* Floor horizon line */}
      <line x1="48" y1="382" x2="592" y2="382" stroke="#CFC8B8" strokeWidth="1" />
      <line x1="48" y1="382" x2="592" y2="382" stroke="#16294E" strokeWidth="0.6" strokeDasharray="3 5" opacity="0.4" />

      {/* Technical callout corner marks */}
      <g stroke="#B89128" strokeWidth="1.2" fill="none" opacity="0.8">
        <path d="M 28 42 L 28 28 L 42 28" />
        <path d="M 598 28 L 612 28 L 612 42" />
        <path d="M 28 418 L 28 432 L 42 432" />
        <path d="M 598 432 L 612 432 L 612 418" />
      </g>

      {variant === 'hero' && (
        <g>
          {/* Architectural board 183 x 260 background reference frame */}
          <rect x="78" y="64" width="220" height="318" rx="2" fill="#FFFFFF" stroke="#D2CCB9" strokeWidth="1.2" />
          <line x1="188" y1="64" x2="188" y2="382" stroke="#E5E0D3" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="78" y1="196" x2="298" y2="196" stroke="#E5E0D3" strokeWidth="1" strokeDasharray="4 4" />

          {/* Modular tall cabinet */}
          <rect x="96" y="88" width="184" height="278" rx="3" fill="#16294E" />
          <rect x="104" y="96" width="82" height="164" rx="2" fill="#233A68" stroke="#C9A227" strokeWidth="0.8" />
          <rect x="192" y="96" width="80" height="164" rx="2" fill="#233A68" stroke="#C9A227" strokeWidth="0.8" />
          <rect x="104" y="268" width="168" height="42" rx="2" fill="#C6A373" />
          <rect x="104" y="316" width="168" height="42" rx="2" fill="#B28D5C" />
          <line x1="172" y1="289" x2="204" y2="289" stroke="#16294E" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="172" y1="337" x2="204" y2="337" stroke="#16294E" strokeWidth="2.5" strokeLinecap="round" />

          {/* Right lowboard elevation */}
          <rect x="330" y="242" width="234" height="124" rx="4" fill="#7D5233" stroke="#4A2E1A" strokeWidth="1.2" />
          <rect x="342" y="254" width="68" height="100" rx="2" fill="#8E603E" stroke="#C9A227" strokeWidth="0.8" />
          <rect x="416" y="254" width="68" height="100" rx="2" fill="#8E603E" stroke="#C9A227" strokeWidth="0.8" />
          <rect x="490" y="254" width="62" height="46" rx="2" fill="#F5F2EA" />
          <rect x="490" y="308" width="62" height="46" rx="2" fill="#F5F2EA" />

          {/* Legs */}
          <line x1="348" y1="366" x2="348" y2="382" stroke="#16294E" strokeWidth="4" />
          <line x1="546" y1="366" x2="546" y2="382" stroke="#16294E" strokeWidth="4" />

          {/* Wall frame accent above lowboard */}
          <rect x="364" y="102" width="168" height="106" rx="2" fill="#FFFFFF" stroke="#D2CCB9" strokeWidth="1.2" />
          <rect x="378" y="116" width="140" height="78" fill="#16294E" opacity="0.08" />
          <path d="M 398 168 L 430 138 L 462 162 L 484 146 L 502 168" fill="none" stroke="#B89128" strokeWidth="1.6" />

          {/* Dimension annotations */}
          <g fill="#16294E" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            <line x1="330" y1="406" x2="564" y2="406" stroke="#16294E" strokeWidth="0.9" />
            <line x1="330" y1="400" x2="330" y2="412" stroke="#16294E" strokeWidth="0.9" />
            <line x1="564" y1="400" x2="564" y2="412" stroke="#16294E" strokeWidth="0.9" />
            <text x="447" y="422" textAnchor="middle">MODULO 180 CM · PLACA 18 MM</text>
          </g>
        </g>
      )}

      {variant === 'rack' && (
        <g>
          {/* Wall shadow */}
          <rect x="96" y="114" width="448" height="110" rx="4" fill="#FFFFFF" stroke="#D2CCB9" strokeWidth="1.2" />
          <line x1="120" y1="138" x2="290" y2="138" stroke="#E5E0D3" strokeWidth="1.2" />
          <rect x="210" y="128" width="220" height="82" rx="2" fill="#16294E" opacity="0.1" />

          {/* TV Rack Body */}
          <rect x="96" y="252" width="448" height="114" rx={rx} fill={palette.hex} stroke={palette.stroke} strokeWidth="1.5" />
          <rect x="96" y="252" width="448" height="114" rx={rx} fill={`url(#grain-${variant}-${color})`} />

          {/* Compartments */}
          {[0, 1, 2].map((idx) => {
            const x = 110 + idx * 144;
            return (
              <g key={idx}>
                {config === 'Cajones' ? (
                  <>
                    <rect x={x} y="264" width="132" height="42" rx={Math.max(2, rx - 6)} fill="none" stroke={palette.stroke} strokeWidth="1" opacity="0.7" />
                    <rect x={x} y="312" width="132" height="42" rx={Math.max(2, rx - 6)} fill="none" stroke={palette.stroke} strokeWidth="1" opacity="0.7" />
                    {manija === 'Vista' && (
                      <>
                        <rect x={x + 50} y="282" width="32" height="4" rx="2" fill="#B89128" />
                        <rect x={x + 50} y="330" width="32" height="4" rx="2" fill="#B89128" />
                      </>
                    )}
                    {manija === 'Gola' && (
                      <>
                        <line x1={x} y1="264" x2={x + 132} y2="264" stroke="#B89128" strokeWidth="2.5" />
                        <line x1={x} y1="312" x2={x + 132} y2="312" stroke="#B89128" strokeWidth="2.5" />
                      </>
                    )}
                  </>
                ) : (
                  <>
                    <rect x={x} y="264" width="132" height="90" rx={Math.max(2, rx - 6)} fill="none" stroke={palette.stroke} strokeWidth="1" opacity="0.7" />
                    {manija === 'Vista' && (
                      <rect x={x + 108} y="294" width="4" height="28" rx="2" fill="#B89128" />
                    )}
                    {manija === 'Gola' && (
                      <line x1={x} y1="264" x2={x + 132} y2="264" stroke="#B89128" strokeWidth="2.5" />
                    )}
                  </>
                )}
              </g>
            );
          })}

          {/* Base plinth */}
          <rect x="112" y="366" width="416" height="16" fill="#16294E" opacity="0.85" />
        </g>
      )}

      {variant === 'vajillero' && (
        <g>
          {/* Upper glass vitrine */}
          <rect x="138" y="84" width="364" height="148" rx={rx} fill={palette.hex} stroke={palette.stroke} strokeWidth="1.5" />
          <rect x="152" y="98" width="162" height="120" rx="2" fill="#FFFFFF" opacity="0.78" stroke={palette.stroke} strokeWidth="1" />
          <rect x="326" y="98" width="162" height="120" rx="2" fill="#FFFFFF" opacity="0.78" stroke={palette.stroke} strokeWidth="1" />
          <line x1="152" y1="158" x2="314" y2="158" stroke="#D2CCB9" strokeWidth="1.2" />
          <line x1="326" y1="158" x2="488" y2="158" stroke="#D2CCB9" strokeWidth="1.2" />

          {/* Lower credenza */}
          <rect x="138" y="238" width="364" height="128" rx={rx} fill={palette.hex} stroke={palette.stroke} strokeWidth="1.5" />
          <rect x="138" y="238" width="364" height="128" rx={rx} fill={`url(#grain-${variant}-${color})`} />
          {[0, 1, 2].map((idx) => (
            <g key={idx}>
              <rect
                x={152 + idx * 116}
                y="252"
                width="104"
                height={config === 'Cajones' ? '46' : '100'}
                rx="2"
                fill="none"
                stroke={palette.stroke}
                strokeWidth="1"
                opacity="0.75"
              />
              {config === 'Cajones' && (
                <rect x={152 + idx * 116} y="306" width="104" height="46" rx="2" fill="none" stroke={palette.stroke} strokeWidth="1" opacity="0.75" />
              )}
              {manija === 'Vista' && (
                <rect x={190 + idx * 116} y="272" width="28" height="3.5" rx="1.5" fill="#B89128" />
              )}
            </g>
          ))}
          <line x1="164" y1="366" x2="164" y2="382" stroke="#16294E" strokeWidth="4" />
          <line x1="476" y1="366" x2="476" y2="382" stroke="#16294E" strokeWidth="4" />
        </g>
      )}

      {variant === 'cajonera' && (
        <g>
          <rect x="186" y="96" width="268" height="270" rx={rx} fill={palette.hex} stroke={palette.stroke} strokeWidth="1.5" />
          <rect x="186" y="96" width="268" height="270" rx={rx} fill={`url(#grain-${variant}-${color})`} />
          {[0, 1, 2, 3].map((row) => (
            <g key={row}>
              <rect
                x="200"
                y={110 + row * 62}
                width="240"
                height="52"
                rx={Math.max(2, rx - 6)}
                fill="none"
                stroke={palette.stroke}
                strokeWidth="1"
                opacity="0.75"
              />
              {manija === 'Vista' && (
                <rect x="296" y={134 + row * 62} width="48" height="4" rx="2" fill="#B89128" />
              )}
              {manija === 'Gola' && (
                <line x1="200" y1={110 + row * 62} x2="440" y2={110 + row * 62} stroke="#B89128" strokeWidth="2.4" />
              )}
            </g>
          ))}
          <rect x="198" y="366" width="244" height="16" fill="#16294E" opacity="0.85" />
        </g>
      )}

      {variant === 'mesa-luz' && (
        <g>
          <rect x="220" y="196" width="200" height="168" rx={rx} fill={palette.hex} stroke={palette.stroke} strokeWidth="1.5" />
          <rect x="220" y="196" width="200" height="168" rx={rx} fill={`url(#grain-${variant}-${color})`} />
          <rect x="234" y="212" width="172" height="66" rx="2" fill="none" stroke={palette.stroke} strokeWidth="1" opacity="0.75" />
          <rect x="234" y="286" width="172" height="66" rx="2" fill="none" stroke={palette.stroke} strokeWidth="1" opacity="0.75" />
          {manija === 'Vista' && (
            <>
              <rect x="302" y="242" width="36" height="4" rx="2" fill="#B89128" />
              <rect x="302" y="316" width="36" height="4" rx="2" fill="#B89128" />
            </>
          )}
          <line x1="236" y1="364" x2="236" y2="382" stroke="#16294E" strokeWidth="4" />
          <line x1="404" y1="364" x2="404" y2="382" stroke="#16294E" strokeWidth="4" />
          {/* Minimalist lamp silhouette */}
          <line x1="320" y1="158" x2="320" y2="196" stroke="#16294E" strokeWidth="2.5" />
          <path d="M 288 158 L 352 158 L 340 120 L 300 120 Z" fill="#FFFFFF" stroke="#B89128" strokeWidth="1.2" />
        </g>
      )}

      {variant === 'recepcion' && (
        <g>
          <rect x="116" y="160" width="408" height="222" rx="3" fill={palette.hex} stroke={palette.stroke} strokeWidth="1.5" />
          <rect x="116" y="160" width="408" height="222" rx="3" fill={`url(#grain-${variant}-${color})`} />
          {/* Top counter return */}
          <rect x="116" y="160" width="256" height="44" rx="2" fill="#FFFFFF" stroke="#B89128" strokeWidth="1.2" />
          {/* Architectural vertical slats */}
          {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
            <line
              key={idx}
              x1={404 + idx * 16}
              y1="176"
              x2={404 + idx * 16}
              y2="368"
              stroke="#B89128"
              strokeWidth="2"
              opacity="0.7"
            />
          ))}
          <rect x="136" y="224" width="228" height="136" rx="2" fill="none" stroke={palette.stroke} strokeWidth="1" opacity="0.6" />
        </g>
      )}

      {variant === 'placar' && (
        <g>
          {/* Wall recess frame (vano) */}
          <rect x="112" y="64" width="416" height="318" fill="#E9E4D7" stroke="#CFC8B8" strokeWidth="1.2" />
          <rect x="128" y="80" width="384" height="302" rx="2" fill={palette.hex} stroke={palette.stroke} strokeWidth="1.4" />
          <rect x="128" y="80" width="384" height="302" rx="2" fill={`url(#grain-${variant}-${color})`} />
          {/* Sliding / hinged doors + interior bay */}
          <rect x="142" y="94" width="114" height="274" fill="none" stroke={palette.stroke} strokeWidth="1.1" opacity="0.8" />
          <rect x="262" y="94" width="114" height="274" fill="#FFFFFF" opacity="0.92" stroke={palette.stroke} strokeWidth="1.1" />
          <rect x="382" y="94" width="116" height="274" fill="none" stroke={palette.stroke} strokeWidth="1.1" opacity="0.8" />
          {/* Hanging rod + shelves in middle open bay */}
          <line x1="274" y1="136" x2="364" y2="136" stroke="#B89128" strokeWidth="2.5" />
          <line x1="262" y1="264" x2="376" y2="264" stroke="#CFC8B8" strokeWidth="1.5" />
          <rect x="272" y="278" width="94" height="34" fill="#F2EFE7" stroke="#CFC8B8" strokeWidth="1" />
          <rect x="272" y="320" width="94" height="34" fill="#F2EFE7" stroke="#CFC8B8" strokeWidth="1" />
        </g>
      )}

      {variant === 'modular' && (
        <g>
          {/* Plate 183x260 division grid */}
          <rect x="92" y="84" width="100" height="298" rx="2" fill={palette.hex} stroke={palette.stroke} strokeWidth="1.3" />
          <rect x="202" y="144" width="144" height="238" rx="2" fill={palette.hex} stroke={palette.stroke} strokeWidth="1.3" opacity="0.92" />
          <rect x="356" y="218" width="192" height="164" rx="2" fill="#16294E" stroke="#0E1B36" strokeWidth="1.3" />
          <line x1="356" y1="300" x2="548" y2="300" stroke="#B89128" strokeWidth="1.5" />
          <text x="142" y="72" textAnchor="middle" fill="#16294E" fontSize="10" fontFamily="IBM Plex Mono, monospace">60 CM</text>
          <text x="274" y="132" textAnchor="middle" fill="#16294E" fontSize="10" fontFamily="IBM Plex Mono, monospace">90 CM</text>
          <text x="452" y="206" textAnchor="middle" fill="#16294E" fontSize="10" fontFamily="IBM Plex Mono, monospace">120 CM</text>
        </g>
      )}

      {variant === 'edificio' && (
        <g>
          {/* Architectural multi-unit elevation */}
          <rect x="114" y="68" width="412" height="314" rx="2" fill="#FFFFFF" stroke="#CFC8B8" strokeWidth="1.2" />
          {[0, 1, 2].map((floor) => (
            <g key={floor}>
              <line x1="114" y1={172 + floor * 104} x2="526" y2={172 + floor * 104} stroke="#E2DDD0" strokeWidth="1.2" />
              <rect x="134" y={88 + floor * 104} width="170" height="68" rx="2" fill="#16294E" />
              <rect x="144" y={98 + floor * 104} width="70" height="48" fill="#233A68" />
              <rect x="224" y={98 + floor * 104} width="70" height="48" fill="#233A68" />
              <rect x="324" y={102 + floor * 104} width="182" height="54" rx="2" fill="#C6A373" />
              <line x1="384" y1={102 + floor * 104} x2="384" y2={156 + floor * 104} stroke="#8E6D43" strokeWidth="1" />
              <line x1="444" y1={102 + floor * 104} x2="444" y2={156 + floor * 104} stroke="#8E6D43" strokeWidth="1" />
            </g>
          ))}
        </g>
      )}

      {variant === 'empresarial' && (
        <g>
          {/* Coffee point + reception + phone booth */}
          <rect x="86" y="108" width="124" height="274" rx="3" fill="#16294E" />
          <rect x="104" y="128" width="88" height="184" rx="2" fill="#FFFFFF" opacity="0.92" />
          <circle cx="176" cy="224" r="4" fill="#B89128" />

          {/* Workstations & Coffee Point */}
          <rect x="234" y="190" width="320" height="192" rx="3" fill="#F2EFE7" stroke="#CFC8B8" strokeWidth="1.2" />
          <rect x="252" y="124" width="144" height="52" rx="2" fill="#7D5233" />
          <rect x="252" y="280" width="284" height="102" rx="2" fill="#16294E" />
          <rect x="252" y="266" width="284" height="14" fill="#C6A373" />
          <rect x="424" y="218" width="96" height="48" rx="2" fill="#FFFFFF" stroke="#CFC8B8" strokeWidth="1" />
        </g>
      )}

      {/* Dimension footer bar */}
      <g fill="#475061" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        <text x="48" y="420">PLACA 183 × 260 CM · 18 MM</text>
        <text x="592" y="420" textAnchor="end">
          {widthLabel.toUpperCase()} · {term.toUpperCase()}
        </text>
      </g>
    </svg>
  );
};
