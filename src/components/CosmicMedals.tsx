import { Dialog, VisuallyHidden } from 'radix-ui';
import { X } from 'lucide-react';
import { STAGE_DESCRIPTORS } from '../game/progression';
import { AgeGroup, CognitivePillar, MedalShape, StageNumber } from '../game/types';

export function PillarIcon({
  pillar,
  className = 'w-5 h-5',
  color = 'currentColor',
}: {
  pillar: CognitivePillar;
  className?: string;
  color?: string;
}) {
  switch (pillar) {
    case 'system':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon points="5,9 8,12 5,15 2,12" stroke={color} strokeWidth="2" fill={`${color}35`} />
          <polygon points="19,3 22,6 19,9 16,6" stroke={color} strokeWidth="2" fill={`${color}35`} />
          <polygon points="19,15 22,18 19,21 16,18" stroke={color} strokeWidth="2" fill={`${color}35`} />
          <path d="M8 12H12L16.5 7M12 12L16.5 17" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="miter" />
        </svg>
      );
    case 'inhibitory':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke={color} strokeWidth="1.9" strokeDasharray="3.2 2.2" />
          <polygon points="12,8 15.5,12 12,16 8.5,12" fill={color} />
        </svg>
      );
    case 'memory':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5 17L9 9L15 14L19 6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="miter" />
          <polygon points="5,14.5 7.5,17 5,19.5 2.5,17" fill={color} />
          <polygon points="9,6.5 11.5,9 9,11.5 6.5,9" fill={color} />
          <polygon points="15,11.5 17.5,14 15,16.5 12.5,14" fill={color} />
          <polygon points="19,3.5 21.5,6 19,8.5 16.5,6" fill={color} />
        </svg>
      );
    case 'spatial3d':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke={color} strokeWidth="2" fill={`${color}26`} strokeLinejoin="miter" />
          <path d="M12 12L20 7.5M12 12L4 7.5M12 12V21" stroke={color} strokeWidth="1.8" strokeLinejoin="miter" />
        </svg>
      );
    case 'sandbox':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 17L10 8L19 14" stroke={color} strokeWidth="2" strokeDasharray="2.8 2.2" />
          <polygon points="5,14.5 7.5,17 5,19.5 2.5,17" fill={color} />
          <polygon points="19,10 22.5,14 19,18 15.5,14" stroke={color} strokeWidth="2" fill={`${color}32`} />
        </svg>
      );
  }
}

export function CosmicMedalEmblem({
  shape,
  accentHex,
  earned,
  size = 56,
}: {
  shape: MedalShape;
  accentHex: string;
  earned: boolean;
  size?: number;
}) {
  const stroke = earned ? accentHex : '#3B4480';
  const fill = earned ? `${accentHex}30` : 'rgba(10, 14, 42, 0.72)';
  const core = earned ? accentHex : '#283063';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      style={earned ? { filter: `drop-shadow(0 0 12px ${accentHex}75)` } : undefined}
    >
      {/* Faceted Octagonal Cosmic Seal Frame */}
      <polygon
        points="32,4 52,12 60,32 52,52 32,60 12,52 4,32 12,12"
        fill="#0A0E2B"
        stroke={stroke}
        strokeWidth={earned ? 2 : 1.3}
        strokeDasharray={earned ? undefined : '4 3'}
      />
      <polygon
        points="32,10 47,16 54,32 47,48 32,54 17,48 10,32 17,16"
        fill={fill}
        stroke={stroke}
        strokeWidth="1"
        strokeOpacity={earned ? 0.65 : 0.3}
      />

      {shape === 'prism' && (
        <g>
          <polygon points="32,14 48,43 16,43" stroke={stroke} strokeWidth="2.2" fill={fill} strokeLinejoin="miter" />
          <polygon points="32,26 37,34 32,41 27,34" fill={core} stroke="#FFFFFF" strokeWidth="1" />
        </g>
      )}
      {shape === 'compass' && (
        <g>
          <polygon points="32,11 36.5,27.5 53,32 36.5,36.5 32,53 27.5,36.5 11,32 27.5,27.5" stroke={stroke} strokeWidth="2" fill={fill} strokeLinejoin="miter" />
          <polygon points="32,27 37,32 32,37 27,32" fill={core} />
        </g>
      )}
      {shape === 'crescent' && (
        <g>
          <polygon points="39,14 27,22 22,32 27,42 39,50 30,40 28,32 30,24" fill={core} stroke={stroke} strokeWidth="1.8" strokeLinejoin="miter" />
          <polygon points="43,20 46,24 43,28 40,24" fill={stroke} />
          <polygon points="46,33 48.5,36 46,39 43.5,36" fill={stroke} />
        </g>
      )}
      {shape === 'comet' && (
        <g>
          <path d="M16 46L30 30L45 19" stroke={stroke} strokeWidth="2.6" strokeLinecap="square" />
          <path d="M21 49L33 36L43 27" stroke={stroke} strokeWidth="1.5" strokeOpacity="0.65" />
          <polygon points="45,12 51,19 45,26 39,19" fill={core} stroke="#FFFFFF" strokeWidth="1.3" />
        </g>
      )}
      {shape === 'astrolabe' && (
        <g>
          <polygon points="32,13 49,32 32,51 15,32" stroke={stroke} strokeWidth="1.9" fill={fill} />
          <polygon points="13,32 32,20 51,32 32,44" stroke={stroke} strokeWidth="1.9" />
          <polygon points="32,27 37,32 32,37 27,32" fill={core} />
        </g>
      )}
      {shape === 'nexus' && (
        <g>
          <polygon points="32,13 48,22 48,42 32,51 16,42 16,22" stroke={stroke} strokeWidth="2.2" fill={fill} strokeLinejoin="miter" />
          <polygon points="32,23 40,32 32,41 24,32" stroke="#FFFFFF" strokeWidth="1.4" fill={core} />
        </g>
      )}
      {shape === 'tesseract' && (
        <g>
          <rect x="17" y="17" width="30" height="30" stroke={stroke} strokeWidth="2" fill={fill} />
          <rect x="24" y="24" width="16" height="16" stroke={stroke} strokeWidth="1.8" fill={core} fillOpacity="0.7" />
          <path d="M17 17L24 24M47 17L40 24M17 47L24 40M47 47L40 40" stroke={stroke} strokeWidth="1.5" />
        </g>
      )}
      {shape === 'nova' && (
        <g>
          <polygon points="32,22 42,32 32,42 22,32" fill={core} stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M32 10V20M32 44V54M10 32H20M44 32H54M17 17L24 24M40 40L47 47M47 17L40 24M24 40L17 47" stroke={stroke} strokeWidth="2.2" />
        </g>
      )}
      {shape === 'spire' && (
        <g>
          <polygon points="32,10 42,32 32,54 22,32" stroke={stroke} strokeWidth="2.2" fill={fill} />
          <polygon points="32,20 36,32 32,44 28,32" fill={core} stroke="#FFFFFF" strokeWidth="1.2" />
        </g>
      )}
      {shape === 'quasar' && (
        <g>
          <polygon points="32,14 50,32 32,50 14,32" stroke={stroke} strokeWidth="2" fill={fill} />
          <line x1="12" y1="12" x2="52" y2="52" stroke={stroke} strokeWidth="2" />
          <line x1="52" y1="12" x2="12" y2="52" stroke={stroke} strokeWidth="2" />
          <polygon points="32,25 39,32 32,39 25,32" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      )}
      {shape === 'vortex' && (
        <g>
          <polygon points="32,12 49,22 49,42 32,52 15,42 15,22" stroke={stroke} strokeWidth="1.8" strokeDasharray="4 3" />
          <polygon points="32,18 45,32 32,46 19,32" stroke={stroke} strokeWidth="2.2" fill={fill} />
          <polygon points="32,26 38,32 32,38 26,32" fill={core} />
        </g>
      )}
      {shape === 'helix' && (
        <g>
          <polygon points="22,16 42,16 32,32" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,32 42,48 22,48" stroke={stroke} strokeWidth="2" fill={core} />
          <polygon points="32,27 36,32 32,37 28,32" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'monolith' && (
        <g>
          <polygon points="32,11 44,19 44,45 32,53 20,45 20,19" stroke={stroke} strokeWidth="2.2" fill={fill} />
          <line x1="32" y1="11" x2="32" y2="53" stroke="#FFFFFF" strokeWidth="1.5" />
          <polygon points="32,24 39,32 32,40 25,32" fill={core} />
        </g>
      )}
      {shape === 'eclipse' && (
        <g>
          <polygon points="32,13 48,24 44,45 20,45 16,24" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,22 41,32 32,42 23,32" fill={core} stroke="#FFFFFF" strokeWidth="1.3" />
        </g>
      )}
      {shape === 'hypercube' && (
        <g>
          <polygon points="32,11 51,32 32,53 13,32" stroke={stroke} strokeWidth="2" fill={fill} />
          <rect x="23" y="23" width="18" height="18" stroke="#FFFFFF" strokeWidth="1.5" fill={core} />
        </g>
      )}
      {shape === 'pulsar' && (
        <g>
          <path d="M14 32L26 26L32 14L38 26L50 32L38 38L32 50L26 38Z" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,26 38,32 32,38 26,32" fill={core} stroke="#FFFFFF" strokeWidth="1.2" />
        </g>
      )}
      {shape === 'zenith' && (
        <g>
          <polygon points="32,12 49,38 15,38" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,52 49,26 15,26" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,26 38,32 32,38 26,32" fill={core} stroke="#FFFFFF" strokeWidth="1.2" />
        </g>
      )}
      {shape === 'infinity' && (
        <g>
          <polygon points="21,22 32,32 21,42 12,32" stroke={stroke} strokeWidth="2.2" fill={core} />
          <polygon points="43,22 52,32 43,42 32,32" stroke={stroke} strokeWidth="2.2" fill={core} />
          <polygon points="32,28 36,32 32,36 28,32" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'constellation' && (
        <g>
          <path d="M16 40L28 22L40 34L48 18" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <polygon points="16,36 20,40 16,44 12,40" fill={core} />
          <polygon points="28,18 32,22 28,26 24,22" fill="#FFFFFF" />
          <polygon points="40,30 44,34 40,38 36,34" fill={core} />
          <polygon points="48,14 52,18 48,22 44,18" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'sentinel' && (
        <g>
          <polygon points="32,12 49,32 32,52 15,32" stroke={stroke} strokeWidth="2" strokeDasharray="4 3" fill={fill} />
          <polygon points="32,20 42,32 32,44 22,32" stroke="#FFFFFF" strokeWidth="1.6" fill={core} />
          <polygon points="32,28 36,32 32,36 28,32" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'aurora' && (
        <g>
          <path d="M14 42L26 22L36 32L50 18" stroke={stroke} strokeWidth="2.6" strokeLinecap="square" />
          <path d="M16 48L28 31L38 40L50 26" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.6" />
          <polygon points="32,14 36,19 32,24 28,19" fill={core} />
        </g>
      )}
      {shape === 'crown' && (
        <g>
          <polygon points="15,43 18,22 26,31 32,15 38,31 46,22 49,43" stroke={stroke} strokeWidth="2.2" fill={fill} strokeLinejoin="miter" />
          <polygon points="32,29 36,34 32,39 28,34" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'singularity' && (
        <g>
          <polygon points="32,12 44,20 52,32 44,44 32,52 20,44 12,32 20,20" stroke={stroke} strokeWidth="1.8" strokeDasharray="3 3" />
          <polygon points="32,20 42,32 32,44 22,32" fill={core} stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="4" fill="#0A0E2B" />
        </g>
      )}
      {shape === 'prism_array' && (
        <g>
          <polygon points="32,13 46,34 18,34" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="22,31 31,47 13,47" stroke={stroke} strokeWidth="1.8" fill={core} />
          <polygon points="42,31 51,47 33,47" stroke={stroke} strokeWidth="1.8" fill={core} />
        </g>
      )}
      {shape === 'chrono_lock' && (
        <g>
          <polygon points="20,14 44,14 32,32" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,32 44,50 20,50" stroke={stroke} strokeWidth="2" fill={core} />
          <line x1="16" y1="32" x2="48" y2="32" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      )}
      {shape === 'nebula_web' && (
        <g>
          <polygon points="32,13 49,23 49,41 32,51 15,41 15,23" stroke={stroke} strokeWidth="1.9" fill={fill} />
          <line x1="32" y1="13" x2="32" y2="51" stroke={stroke} strokeWidth="1.5" />
          <line x1="15" y1="23" x2="49" y2="41" stroke={stroke} strokeWidth="1.5" />
          <line x1="49" y1="23" x2="15" y2="41" stroke={stroke} strokeWidth="1.5" />
          <polygon points="32,26 38,32 32,38 26,32" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'celestial_orb' && (
        <g>
          <polygon points="32,12 48,22 48,42 32,52 16,42 16,22" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="14,32 32,21 50,32 32,43" stroke="#FFFFFF" strokeWidth="1.6" />
          <polygon points="32,23 41,32 32,41 23,32" fill={core} />
        </g>
      )}
      {shape === 'supernova' && (
        <g>
          <polygon points="32,10 38,24 53,21 41,32 53,43 38,40 32,54 26,40 11,43 23,32 11,21 26,24" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,24 40,32 32,40 24,32" fill={core} stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      )}
      {shape === 'pulsar_gate' && (
        <g>
          <rect x="16" y="16" width="32" height="32" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,12 52,32 32,52 12,32" stroke="#FFFFFF" strokeWidth="1.4" />
          <polygon points="32,25 39,32 32,39 25,32" fill={core} />
        </g>
      )}
      {shape === 'labyrinth' && (
        <g>
          <path d="M16 46V18H48V46H24V26H40V38H32" stroke={stroke} strokeWidth="2.2" strokeLinecap="square" strokeLinejoin="miter" />
          <polygon points="32,34 36,38 32,42 28,38" fill={core} stroke="#FFFFFF" strokeWidth="1.2" />
        </g>
      )}
      {shape === 'starlight' && (
        <g>
          <polygon points="32,10 36,26 52,22 40,34 48,48 32,40 16,48 24,34 12,22 28,26" stroke={stroke} strokeWidth="1.9" fill={fill} />
          <polygon points="32,27 37,32 32,37 27,32" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'octahedron' && (
        <g>
          <polygon points="32,11 50,32 32,53 14,32" stroke={stroke} strokeWidth="2.1" fill={fill} />
          <line x1="14" y1="32" x2="50" y2="32" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="32" y1="11" x2="32" y2="53" stroke={stroke} strokeWidth="1.5" />
          <polygon points="32,24 40,32 32,40 24,32" fill={core} />
        </g>
      )}
      {shape === 'orbit_ring' && (
        <g>
          <ellipse cx="32" cy="32" rx="20" ry="10" transform="rotate(-28 32 32)" stroke={stroke} strokeWidth="2" />
          <ellipse cx="32" cy="32" rx="20" ry="10" transform="rotate(28 32 32)" stroke={stroke} strokeWidth="1.6" strokeOpacity="0.7" />
          <polygon points="32,24 40,32 32,40 24,32" fill={core} stroke="#FFFFFF" strokeWidth="1.3" />
        </g>
      )}
      {shape === 'quantum_core' && (
        <g>
          <polygon points="32,12 49,22 49,42 32,52 15,42 15,22" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,19 43,32 32,45 21,32" stroke="#FFFFFF" strokeWidth="1.6" fill={core} />
          <circle cx="32" cy="32" r="3.5" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'eclipse_seal' && (
        <g>
          <circle cx="32" cy="32" r="17" stroke={stroke} strokeWidth="2" fill={fill} />
          <circle cx="37" cy="29" r="11" fill="#0A0E2B" stroke={stroke} strokeWidth="1.5" />
          <polygon points="22,32 27,37 22,42 17,37" fill={core} />
        </g>
      )}
      {shape === 'cosmic_loom' && (
        <g>
          <path d="M16 18L48 46M48 18L16 46M32 13V51M13 32H51" stroke={stroke} strokeWidth="1.7" />
          <polygon points="32,21 43,32 32,43 21,32" fill={core} stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      )}
      {shape === 'prism_tower' && (
        <g>
          <polygon points="32,10 44,24 40,50 24,50 20,24" stroke={stroke} strokeWidth="2.1" fill={fill} />
          <polygon points="32,18 39,28 36,44 28,44 25,28" fill={core} stroke="#FFFFFF" strokeWidth="1.3" />
        </g>
      )}
      {shape === 'galactic_crown' && (
        <g>
          <polygon points="13,44 17,20 25,31 32,12 39,31 47,20 51,44" stroke={stroke} strokeWidth="2.2" fill={fill} strokeLinejoin="miter" />
          <polygon points="32,24 38,32 32,40 26,32" fill={core} stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="16" y1="49" x2="48" y2="49" stroke={stroke} strokeWidth="2.2" />
        </g>
      )}
      {shape === 'photon_lattice' && (
        <g>
          <path d="M18 18H46V46H18Z" stroke={stroke} strokeWidth="1.8" fill={fill} />
          <path d="M32 14V50M14 32H50" stroke={stroke} strokeWidth="1.8" />
          <polygon points="32,24 40,32 32,40 24,32" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      )}
      {shape === 'aegis_hex' && (
        <g>
          <polygon points="32,11 49,19 47,39 32,53 17,39 15,19" stroke={stroke} strokeWidth="2.2" fill={fill} />
          <polygon points="32,19 42,25 40,37 32,45 24,37 22,25" fill={core} stroke="#FFFFFF" strokeWidth="1.3" />
        </g>
      )}
      {shape === 'void_spiral' && (
        <g>
          <path d="M32 14L48 24L44 44L22 48L14 30L24 20L38 26L34 38L26 34" stroke={stroke} strokeWidth="2.1" strokeLinejoin="miter" />
          <circle cx="32" cy="32" r="4" fill={core} stroke="#FFFFFF" strokeWidth="1.2" />
        </g>
      )}
      {shape === 'crystal_ark' && (
        <g>
          <polygon points="32,11 48,26 42,49 22,49 16,26" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,18 41,30 32,44 23,30" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
          <line x1="16" y1="26" x2="48" y2="26" stroke={stroke} strokeWidth="1.4" />
        </g>
      )}
      {shape === 'gravity_sling' && (
        <g>
          <circle cx="26" cy="34" r="10" stroke={stroke} strokeWidth="2" fill={fill} />
          <path d="M14 48C26 48 42 40 48 16" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <polygon points="48,12 52,18 46,20 44,14" fill={core} />
        </g>
      )}
      {shape === 'mirror_matrix' && (
        <g>
          <line x1="16" y1="48" x2="48" y2="16" stroke="#FFFFFF" strokeWidth="2.4" />
          <polygon points="18,18 32,18 18,32" fill={core} stroke={stroke} strokeWidth="1.6" />
          <polygon points="46,46 32,46 46,32" fill={core} stroke={stroke} strokeWidth="1.6" />
        </g>
      )}
      {shape === 'chrono_key' && (
        <g>
          <polygon points="32,12 42,22 32,32 22,22" stroke={stroke} strokeWidth="2" fill={fill} />
          <path d="M32 32V52M32 42H42M32 48H39" stroke={stroke} strokeWidth="2.4" strokeLinecap="square" />
          <circle cx="32" cy="22" r="3.5" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'astral_thread' && (
        <g>
          <path d="M14 44L24 20L34 40L44 16L50 28" stroke={stroke} strokeWidth="2.2" strokeLinejoin="miter" />
          <polygon points="24,16 28,20 24,24 20,20" fill="#FFFFFF" />
          <polygon points="34,36 38,40 34,44 30,40" fill={core} />
          <polygon points="44,12 48,16 44,20 40,16" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'poly_crown' && (
        <g>
          <polygon points="16,44 20,20 32,12 44,20 48,44" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="22,44 32,22 42,44" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      )}
      {shape === 'wormhole_twin' && (
        <g>
          <circle cx="22" cy="32" r="10" stroke={stroke} strokeWidth="2" fill={fill} />
          <circle cx="42" cy="32" r="10" stroke={stroke} strokeWidth="2" fill={fill} />
          <path d="M22 32H42" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 2" />
          <circle cx="22" cy="32" r="3.5" fill={core} />
          <circle cx="42" cy="32" r="3.5" fill={core} />
        </g>
      )}
      {shape === 'logic_nexus' && (
        <g>
          <polygon points="32,12 46,20 46,44 32,52 18,44 18,20" stroke={stroke} strokeWidth="2" fill={fill} />
          <path d="M18 20L46 44M46 20L18 44" stroke={stroke} strokeWidth="1.5" />
          <rect x="26" y="26" width="12" height="12" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      )}
      {shape === 'phase_warden' && (
        <g>
          <polygon points="32,10 50,32 32,54 14,32" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,18 42,32 32,46 22,32" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="3 2" />
          <polygon points="32,26 38,32 32,38 26,32" fill={core} />
        </g>
      )}
      {shape === 'nebula_coil' && (
        <g>
          <ellipse cx="32" cy="32" rx="19" ry="11" stroke={stroke} strokeWidth="2" />
          <ellipse cx="32" cy="32" rx="11" ry="19" stroke={stroke} strokeWidth="2" />
          <polygon points="32,24 40,32 32,40 24,32" fill={core} stroke="#FFFFFF" strokeWidth="1.3" />
        </g>
      )}
      {shape === 'hyper_spire' && (
        <g>
          <polygon points="32,9 46,32 32,55 18,32" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,17 40,32 32,47 24,32" fill={core} stroke="#FFFFFF" strokeWidth="1.3" />
          <line x1="14" y1="32" x2="50" y2="32" stroke={stroke} strokeWidth="1.8" />
        </g>
      )}
      {shape === 'tri_orbit' && (
        <g>
          <ellipse cx="32" cy="32" rx="20" ry="8" stroke={stroke} strokeWidth="1.8" />
          <ellipse cx="32" cy="32" rx="20" ry="8" transform="rotate(60 32 32)" stroke={stroke} strokeWidth="1.8" />
          <ellipse cx="32" cy="32" rx="20" ry="8" transform="rotate(120 32 32)" stroke={stroke} strokeWidth="1.8" />
          <circle cx="32" cy="32" r="5" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      )}
      {shape === 'omni_prism' && (
        <g>
          <polygon points="32,10 51,44 13,44" stroke={stroke} strokeWidth="2.1" fill={fill} />
          <polygon points="32,20 43,40 21,40" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
          <line x1="32" y1="10" x2="32" y2="52" stroke={stroke} strokeWidth="1.5" />
        </g>
      )}
      {shape === 'ice_citadel' && (
        <g>
          <path d="M32 10V54M12 22L52 42M52 22L12 42" stroke={stroke} strokeWidth="2" />
          <polygon points="32,20 42,26 42,38 32,44 22,38 22,26" fill={core} stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      )}
      {shape === 'star_weave' && (
        <g>
          <polygon points="32,12 48,44 16,24 48,24 16,44" stroke={stroke} strokeWidth="1.9" fill={fill} strokeLinejoin="miter" />
          <circle cx="32" cy="32" r="4.5" fill={core} stroke="#FFFFFF" strokeWidth="1.3" />
        </g>
      )}
      {shape === 'stellar_vault' && (
        <g>
          <rect x="15" y="15" width="34" height="34" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,15 49,32 32,49 15,32" stroke="#FFFFFF" strokeWidth="1.5" fill={core} fillOpacity="0.65" />
          <rect x="27" y="27" width="10" height="10" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'nova_engine' && (
        <g>
          <circle cx="32" cy="32" r="16" stroke={stroke} strokeWidth="2" strokeDasharray="5 3" fill={fill} />
          <polygon points="32,14 38,26 50,32 38,38 32,50 26,38 14,32 26,26" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      )}
      {shape === 'quantum_arc' && (
        <g>
          <path d="M14 42C14 22 50 22 50 42" stroke={stroke} strokeWidth="2.4" fill="none" />
          <path d="M20 46C20 30 44 30 44 46" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
          <polygon points="32,12 38,20 32,28 26,20" fill={core} stroke="#FFFFFF" strokeWidth="1.3" />
        </g>
      )}
      {shape === 'titan_seal' && (
        <g>
          <polygon points="32,10 50,18 50,46 32,54 14,46 14,18" stroke={stroke} strokeWidth="2.2" fill={fill} />
          <line x1="14" y1="32" x2="50" y2="32" stroke="#FFFFFF" strokeWidth="1.8" />
          <polygon points="32,21 41,32 32,43 23,32" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      )}
      {shape === 'memory_crown' && (
        <g>
          <polygon points="14,42 18,22 27,32 32,16 37,32 46,22 50,42" stroke={stroke} strokeWidth="2" fill={fill} />
          <circle cx="18" cy="18" r="2.5" fill="#FFFFFF" />
          <circle cx="32" cy="12" r="3" fill={core} stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="46" cy="18" r="2.5" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'zenith_cube' && (
        <g>
          <polygon points="32,11 49,21 49,43 32,53 15,43 15,21" stroke={stroke} strokeWidth="2" fill={fill} />
          <path d="M32 11V32M32 32L49 21M32 32L15 21M32 32V53" stroke="#FFFFFF" strokeWidth="1.6" />
          <polygon points="32,25 39,32 32,39 25,32" fill={core} />
        </g>
      )}
      {shape === 'cosmos_gate' && (
        <g>
          <path d="M18 50V24C18 14 46 14 46 24V50" stroke={stroke} strokeWidth="2.4" fill={fill} />
          <polygon points="32,22 40,34 32,46 24,34" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      )}
      {shape === 'apex_lens' && (
        <g>
          <path d="M12 32C20 18 44 18 52 32C44 46 20 46 12 32Z" stroke={stroke} strokeWidth="2.1" fill={fill} />
          <circle cx="32" cy="32" r="8" fill={core} stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="3" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'eclipse_warden' && (
        <g>
          <polygon points="32,10 52,32 32,54 12,32" stroke={stroke} strokeWidth="2" fill={fill} />
          <circle cx="32" cy="32" r="10" fill={core} stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="36" cy="30" r="6.5" fill="#0A0E2B" />
        </g>
      )}
      {shape === 'eternal_loom' && (
        <g>
          <polygon points="20,16 44,16 32,32" fill={core} stroke={stroke} strokeWidth="1.8" />
          <polygon points="20,48 44,48 32,32" fill={core} stroke={stroke} strokeWidth="1.8" />
          <polygon points="16,20 16,44 32,32" fill={fill} stroke="#FFFFFF" strokeWidth="1.4" />
          <polygon points="48,20 48,44 32,32" fill={fill} stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      )}
      {shape === 'sovereign_gem' && (
        <g>
          <polygon points="22,14 42,14 52,28 32,52 12,28" stroke={stroke} strokeWidth="2.2" fill={fill} />
          <path d="M12 28H52M22 14L26 28L32 52M42 14L38 28L32 52" stroke="#FFFFFF" strokeWidth="1.4" />
          <polygon points="26,28 32,20 38,28 32,38" fill={core} />
        </g>
      )}
      {shape === 'omega_star' && (
        <g>
          <polygon points="32,8 37,23 53,20 42,32 53,44 37,41 32,56 27,41 11,44 22,32 11,20 27,23" stroke={stroke} strokeWidth="2.1" fill={fill} />
          <polygon points="32,18 42,32 32,46 22,32" fill={core} stroke="#FFFFFF" strokeWidth="1.6" />
          <circle cx="32" cy="32" r="4" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'prism_sigil' && (
        <g>
          <polygon points="32,10 52,44 12,44" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,20 43,39 21,39" fill={core} stroke="#FFFFFF" strokeWidth="1.3" />
          <circle cx="32" cy="33" r="3" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'chrono_shield' && (
        <g>
          <polygon points="32,10 50,18 46,42 32,54 18,42 14,18" stroke={stroke} strokeWidth="2.1" fill={fill} />
          <circle cx="32" cy="31" r="9" stroke="#FFFFFF" strokeWidth="1.6" fill={core} />
          <path d="M32 25V31L37 34" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      {shape === 'star_knot' && (
        <g>
          <path d="M18 18L46 46M46 18L18 46" stroke={stroke} strokeWidth="2.4" />
          <polygon points="32,12 44,32 32,52 20,32" stroke="#FFFFFF" strokeWidth="1.6" fill={fill} />
          <polygon points="32,24 40,32 32,40 24,32" fill={core} />
        </g>
      )}
      {shape === 'tetra_spire' && (
        <g>
          <polygon points="32,9 48,46 16,46" stroke={stroke} strokeWidth="2" fill={fill} />
          <line x1="32" y1="9" x2="32" y2="46" stroke="#FFFFFF" strokeWidth="1.5" />
          <polygon points="32,26 42,46 22,46" fill={core} />
        </g>
      )}
      {shape === 'comet_arc' && (
        <g>
          <path d="M14 48C20 26 36 16 50 14" stroke={stroke} strokeWidth="2.4" fill="none" />
          <path d="M18 52C26 34 38 24 48 22" stroke={stroke} strokeOpacity="0.6" strokeWidth="1.5" fill="none" />
          <polygon points="48,10 53,16 46,20 42,14" fill={core} stroke="#FFFFFF" strokeWidth="1.3" />
        </g>
      )}
      {shape === 'beam_forge' && (
        <g>
          <rect x="16" y="24" width="32" height="16" stroke={stroke} strokeWidth="2" fill={fill} />
          <line x1="10" y1="32" x2="54" y2="32" stroke="#FFFFFF" strokeWidth="2.2" />
          <polygon points="32,14 40,32 32,50 24,32" fill={core} stroke={stroke} strokeWidth="1.5" />
        </g>
      )}
      {shape === 'warden_hex' && (
        <g>
          <polygon points="32,10 50,21 50,43 32,54 14,43 14,21" stroke={stroke} strokeWidth="2.2" fill={fill} />
          <polygon points="32,19 42,25 42,39 32,45 22,39 22,25" stroke="#FFFFFF" strokeWidth="1.5" fill={core} />
          <circle cx="32" cy="32" r="3.5" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'echo_ring' && (
        <g>
          <circle cx="32" cy="32" r="19" stroke={stroke} strokeWidth="1.8" strokeDasharray="5 3" />
          <circle cx="32" cy="32" r="12" stroke="#FFFFFF" strokeWidth="1.8" fill={fill} />
          <polygon points="32,25 39,32 32,39 25,32" fill={core} />
        </g>
      )}
      {shape === 'cubic_halo' && (
        <g>
          <ellipse cx="32" cy="32" rx="22" ry="9" stroke={stroke} strokeWidth="1.8" />
          <rect x="22" y="22" width="20" height="20" stroke="#FFFFFF" strokeWidth="1.8" fill={core} fillOpacity="0.8" />
          <polygon points="32,26 38,32 32,38 26,32" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'grav_well' && (
        <g>
          <circle cx="32" cy="32" r="18" stroke={stroke} strokeWidth="1.8" fill={fill} />
          <circle cx="32" cy="32" r="11" stroke={stroke} strokeWidth="1.8" strokeDasharray="3 3" />
          <circle cx="32" cy="32" r="5" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      )}
      {shape === 'flux_matrix' && (
        <g>
          <rect x="16" y="16" width="32" height="32" stroke={stroke} strokeWidth="1.9" fill={fill} />
          <line x1="27" y1="16" x2="27" y2="48" stroke={stroke} strokeWidth="1.5" />
          <line x1="37" y1="16" x2="37" y2="48" stroke={stroke} strokeWidth="1.5" />
          <line x1="16" y1="27" x2="48" y2="27" stroke={stroke} strokeWidth="1.5" />
          <line x1="16" y1="37" x2="48" y2="37" stroke={stroke} strokeWidth="1.5" />
          <rect x="27" y="27" width="10" height="10" fill={core} stroke="#FFFFFF" strokeWidth="1.3" />
        </g>
      )}
      {shape === 'frost_gate' && (
        <g>
          <path d="M32 10V54M14 20L50 44M50 20L14 44" stroke={stroke} strokeWidth="2.1" />
          <polygon points="32,16 44,32 32,48 20,32" fill={core} stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      )}
      {shape === 'nebula_knot' && (
        <g>
          <polygon points="32,12 46,26 32,40 18,26" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,24 46,38 32,52 18,38" stroke="#FFFFFF" strokeWidth="1.6" fill={core} fillOpacity="0.65" />
          <circle cx="32" cy="32" r="3" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'crystal_diadem' && (
        <g>
          <polygon points="14,44 18,24 27,32 32,14 37,32 46,24 50,44" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,22 39,34 32,44 25,34" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      )}
      {shape === 'orbit_sling' && (
        <g>
          <ellipse cx="32" cy="32" rx="20" ry="12" transform="rotate(-35 32 32)" stroke={stroke} strokeWidth="2" />
          <circle cx="32" cy="32" r="7" fill={core} stroke="#FFFFFF" strokeWidth="1.5" />
          <polygon points="48,18 53,22 48,26 43,22" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'quantum_prism' && (
        <g>
          <polygon points="32,10 52,32 32,54 12,32" stroke={stroke} strokeWidth="2.1" fill={fill} />
          <polygon points="32,16 44,40 20,40" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      )}
      {shape === 'phase_crown' && (
        <g>
          <polygon points="15,44 19,20 32,30 45,20 49,44" stroke={stroke} strokeWidth="2.1" fill={fill} />
          <polygon points="32,12 38,22 32,32 26,22" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
          <line x1="15" y1="49" x2="49" y2="49" stroke="#FFFFFF" strokeWidth="1.8" />
        </g>
      )}
      {shape === 'astral_spiral' && (
        <g>
          <path d="M32 12L50 22L48 44L26 52L14 36L20 20L38 22L40 38L26 40L24 28L34 28" stroke={stroke} strokeWidth="2" fill="none" />
          <circle cx="32" cy="32" r="4" fill={core} stroke="#FFFFFF" strokeWidth="1.3" />
        </g>
      )}
      {shape === 'hyper_octa' && (
        <g>
          <polygon points="32,9 51,21 51,43 32,55 13,43 13,21" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,15 47,32 32,49 17,32" stroke="#FFFFFF" strokeWidth="1.6" fill={core} />
        </g>
      )}
      {shape === 'void_cannon' && (
        <g>
          <polygon points="16,44 44,16 48,20 20,48" fill={core} stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="46" cy="18" r="6" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="16,48 22,42 18,38 12,44" fill={stroke} />
        </g>
      )}
      {shape === 'tri_nexus' && (
        <g>
          <polygon points="32,12 49,42 15,42" stroke={stroke} strokeWidth="2" fill={fill} />
          <circle cx="32" cy="16" r="4" fill={core} stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="19" cy="40" r="4" fill={core} stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="45" cy="40" r="4" fill={core} stroke="#FFFFFF" strokeWidth="1.2" />
        </g>
      )}
      {shape === 'eclipse_citadel' && (
        <g>
          <polygon points="18,48 18,22 32,12 46,22 46,48" stroke={stroke} strokeWidth="2.1" fill={fill} />
          <circle cx="32" cy="32" r="8" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="35" cy="30" r="4.5" fill="#0A0E2B" />
        </g>
      )}
      {shape === 'infinity_weave' && (
        <g>
          <polygon points="22,20 34,32 22,44 10,32" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="42,20 54,32 42,44 30,32" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,24 40,32 32,40 24,32" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      )}
      {shape === 'poly_monolith' && (
        <g>
          <polygon points="32,9 46,18 42,53 22,53 18,18" stroke={stroke} strokeWidth="2.1" fill={fill} />
          <polygon points="32,17 40,26 37,46 27,46 24,26" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      )}
      {shape === 'super_vortex' && (
        <g>
          <circle cx="32" cy="32" r="19" stroke={stroke} strokeWidth="2" strokeDasharray="6 3" />
          <polygon points="32,13 40,26 51,32 40,38 32,51 24,38 13,32 24,26" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="32" cy="32" r="4" fill="#0A0E2B" />
        </g>
      )}
      {shape === 'solaris_core' && (
        <g>
          <circle cx="32" cy="32" r="12" fill={core} stroke="#FFFFFF" strokeWidth="1.8" />
          <path d="M32 8V17M32 47V56M8 32H17M47 32H56M15 15L22 22M42 42L49 49M49 15L42 22M22 42L15 49" stroke={stroke} strokeWidth="2.3" />
        </g>
      )}
      {shape === 'apex_sentinel' && (
        <g>
          <polygon points="32,9 52,25 44,52 20,52 12,25" stroke={stroke} strokeWidth="2.1" fill={fill} />
          <polygon points="32,18 43,32 32,46 21,32" fill={core} stroke="#FFFFFF" strokeWidth="1.5" />
          <polygon points="32,27 37,32 32,37 27,32" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'eternal_constellation' && (
        <g>
          <polygon points="32,12 48,24 42,46 22,46 16,24" stroke={stroke} strokeWidth="1.8" fill={fill} />
          <path d="M32 12L42 46L16 24H48L22 46Z" stroke="#FFFFFF" strokeWidth="1.4" fill="none" />
          <circle cx="32" cy="31" r="4" fill={core} />
        </g>
      )}
      {shape === 'zenith_tesseract' && (
        <g>
          <rect x="14" y="14" width="36" height="36" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,14 50,32 32,50 14,32" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
          <rect x="23" y="23" width="18" height="18" fill={core} stroke="#FFFFFF" strokeWidth="1.5" />
          <polygon points="32,27 37,32 32,37 27,32" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'transcendent_star' && (
        <g>
          <polygon points="32,7 37,22 52,15 43,29 57,36 41,40 46,55 32,45 18,55 23,40 7,36 21,29 12,15 27,22" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,18 42,32 32,46 22,32" fill={core} stroke="#FFFFFF" strokeWidth="1.6" />
          <circle cx="32" cy="32" r="4.5" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'prism_citadel' && (
        <g>
          <polygon points="32,10 50,24 44,50 20,50 14,24" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,18 42,44 22,44" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
          <rect x="28" y="30" width="8" height="12" fill={core} />
        </g>
      )}
      {shape === 'chrono_aegis' && (
        <g>
          <polygon points="32,11 49,19 45,42 32,53 19,42 15,19" stroke={stroke} strokeWidth="2" fill={fill} />
          <circle cx="32" cy="31" r="10" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
          <line x1="32" y1="31" x2="32" y2="23" stroke={core} strokeWidth="2" strokeLinecap="round" />
          <line x1="32" y1="31" x2="39" y2="35" stroke={core} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {shape === 'astral_knot' && (
        <g>
          <polygon points="32,12 52,32 32,52 12,32" stroke={stroke} strokeWidth="1.8" fill={fill} />
          <rect x="21" y="21" width="22" height="22" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
          <polygon points="32,24 40,32 32,40 24,32" fill={core} />
        </g>
      )}
      {shape === 'octa_spire' && (
        <g>
          <polygon points="32,9 46,32 32,55 18,32" stroke={stroke} strokeWidth="2" fill={fill} />
          <line x1="18" y1="32" x2="46" y2="32" stroke="#FFFFFF" strokeWidth="1.6" />
          <line x1="32" y1="9" x2="32" y2="55" stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="32" cy="32" r="4.5" fill={core} />
        </g>
      )}
      {shape === 'plasma_arc' && (
        <g>
          <path d="M14 44 C18 18, 46 18, 50 44" stroke={stroke} strokeWidth="2.4" fill="none" />
          <path d="M20 44 C24 25, 40 25, 44 44" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
          <polygon points="32,14 38,24 32,34 26,24" fill={core} />
        </g>
      )}
      {shape === 'beam_cathedral' && (
        <g>
          <polygon points="32,10 48,26 48,48 16,48 16,26" stroke={stroke} strokeWidth="2" fill={fill} />
          <line x1="24" y1="48" x2="24" y2="26" stroke="#FFFFFF" strokeWidth="1.6" />
          <line x1="40" y1="48" x2="40" y2="26" stroke="#FFFFFF" strokeWidth="1.6" />
          <polygon points="32,18 37,28 32,38 27,28" fill={core} />
        </g>
      )}
      {shape === 'warden_crest' && (
        <g>
          <polygon points="16,18 32,11 48,18 44,44 32,53 20,44" stroke={stroke} strokeWidth="2" fill={fill} />
          <polyline points="22,26 32,36 42,26" stroke="#FFFFFF" strokeWidth="2" fill="none" />
          <circle cx="32" cy="23" r="3.5" fill={core} />
        </g>
      )}
      {shape === 'void_thread' && (
        <g>
          <circle cx="32" cy="32" r="17" stroke={stroke} strokeWidth="1.8" fill={fill} />
          <path d="M18 32 Q32 14 46 32 Q32 50 18 32 Z" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
          <circle cx="32" cy="32" r="4.5" fill={core} />
        </g>
      )}
      {shape === 'crystal_monolith' && (
        <g>
          <polygon points="24,12 40,12 46,24 40,52 24,52 18,24" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="28,18 36,18 39,26 32,46 25,26" fill={core} stroke="#FFFFFF" strokeWidth="1.2" />
        </g>
      )}
      {shape === 'grav_singularity' && (
        <g>
          <circle cx="32" cy="32" r="18" stroke={stroke} strokeWidth="1.8" strokeDasharray="4 3" fill={fill} />
          <circle cx="32" cy="32" r="11" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
          <circle cx="32" cy="32" r="5" fill={core} />
          <circle cx="48" cy="22" r="2.5" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'flux_labyrinth' && (
        <g>
          <rect x="14" y="14" width="36" height="36" rx="3" stroke={stroke} strokeWidth="2" fill={fill} />
          <path d="M20 20 H44 V44 H24 V26 H38 V38 H30" stroke="#FFFFFF" strokeWidth="1.8" fill="none" />
          <circle cx="32" cy="32" r="3.5" fill={core} />
        </g>
      )}
      {shape === 'frost_bastion' && (
        <g>
          <polygon points="32,10 50,21 50,43 32,54 14,43 14,21" stroke={stroke} strokeWidth="2" fill={fill} />
          <line x1="32" y1="14" x2="32" y2="50" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="17" y1="23" x2="47" y2="41" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="47" y1="23" x2="17" y2="41" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="4.5" fill={core} />
        </g>
      )}
      {shape === 'nebula_lattice' && (
        <g>
          <polygon points="32,11 51,32 32,53 13,32" stroke={stroke} strokeWidth="1.8" fill={fill} />
          <line x1="22" y1="22" x2="42" y2="42" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="42" y1="22" x2="22" y2="42" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="32" cy="18" r="2.6" fill={core} />
          <circle cx="32" cy="46" r="2.6" fill={core} />
          <circle cx="18" cy="32" r="2.6" fill={core} />
          <circle cx="46" cy="32" r="2.6" fill={core} />
        </g>
      )}
      {shape === 'hyper_diadem' && (
        <g>
          <polygon points="14,44 18,22 27,31 32,14 37,31 46,22 50,44" stroke={stroke} strokeWidth="2" fill={fill} />
          <line x1="16" y1="48" x2="48" y2="48" stroke="#FFFFFF" strokeWidth="2" />
          <polygon points="32,26 36,34 32,42 28,34" fill={core} />
        </g>
      )}
      {shape === 'orbit_vortex' && (
        <g>
          <ellipse cx="32" cy="32" rx="20" ry="9" transform="rotate(30 32 32)" stroke={stroke} strokeWidth="1.8" fill="none" />
          <ellipse cx="32" cy="32" rx="20" ry="9" transform="rotate(-30 32 32)" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
          <polygon points="32,23 39,32 32,41 25,32" fill={core} />
        </g>
      )}
      {shape === 'quantum_citadel' && (
        <g>
          <polygon points="16,48 16,22 26,14 38,14 48,22 48,48" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,18 42,32 32,46 22,32" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
          <circle cx="32" cy="32" r="4.5" fill={core} />
        </g>
      )}
      {shape === 'phase_bastion' && (
        <g>
          <polygon points="32,10 52,25 44,50 20,50 12,25" stroke={stroke} strokeWidth="2" fill={fill} />
          <path d="M22 32 A10 10 0 0 1 42 32" stroke="#FFFFFF" strokeWidth="2" fill="none" />
          <path d="M42 32 A10 10 0 0 1 22 32" stroke={core} strokeWidth="2" fill="none" />
          <circle cx="32" cy="32" r="3.5" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'star_spiral' && (
        <g>
          <circle cx="32" cy="32" r="18" stroke={stroke} strokeWidth="1.8" fill={fill} />
          <path d="M32 16 C42 16, 46 26, 40 34 C34 42, 22 40, 22 31 C22 25, 29 22, 34 26" stroke="#FFFFFF" strokeWidth="1.8" fill="none" />
          <circle cx="32" cy="31" r="4" fill={core} />
        </g>
      )}
      {shape === 'poly_tesseract' && (
        <g>
          <polygon points="22,12 42,12 52,22 52,42 42,52 22,52 12,42 12,22" stroke={stroke} strokeWidth="1.8" fill={fill} />
          <rect x="22" y="22" width="20" height="20" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
          <rect x="27" y="27" width="10" height="10" fill={core} />
        </g>
      )}
      {shape === 'nova_cannon' && (
        <g>
          <polygon points="14,38 38,14 50,26 26,50" stroke={stroke} strokeWidth="2" fill={fill} />
          <line x1="20" y1="44" x2="46" y2="18" stroke="#FFFFFF" strokeWidth="1.8" />
          <circle cx="44" cy="20" r="4.5" fill={core} />
        </g>
      )}
      {shape === 'omni_nexus' && (
        <g>
          <circle cx="32" cy="32" r="17" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,12 48,42 16,42" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
          <polygon points="32,52 48,22 16,22" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
          <circle cx="32" cy="32" r="4.5" fill={core} />
        </g>
      )}
      {shape === 'eclipse_bastion' && (
        <g>
          <polygon points="32,10 50,20 50,44 32,54 14,44 14,20" stroke={stroke} strokeWidth="2" fill={fill} />
          <circle cx="30" cy="32" r="9.5" fill={core} />
          <circle cx="35" cy="30" r="8" fill="#0B0E2B" />
          <circle cx="41" cy="24" r="2.2" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'cosmic_braid' && (
        <g>
          <path d="M16 20 Q32 32 16 44" stroke={stroke} strokeWidth="2.4" fill="none" />
          <path d="M48 20 Q32 32 48 44" stroke={stroke} strokeWidth="2.4" fill="none" />
          <path d="M22 14 Q32 32 42 50" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
          <path d="M42 14 Q32 32 22 50" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
          <polygon points="32,25 39,32 32,39 25,32" fill={core} />
        </g>
      )}
      {shape === 'celestial_spire' && (
        <g>
          <polygon points="32,8 44,28 38,52 26,52 20,28" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,15 38,29 32,45 26,29" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
          <line x1="16" y1="28" x2="48" y2="28" stroke="#FFFFFF" strokeWidth="1.4" />
        </g>
      )}
      {shape === 'hyper_vortex' && (
        <g>
          <polygon points="32,10 47,19 52,36 41,51 23,51 12,36 17,19" stroke={stroke} strokeWidth="1.9" fill={fill} />
          <polygon points="32,18 43,28 38,44 26,44 21,28" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
          <circle cx="32" cy="32" r="5" fill={core} />
        </g>
      )}
      {shape === 'eternal_core' && (
        <g>
          <circle cx="32" cy="32" r="19" stroke={stroke} strokeWidth="2" fill={fill} />
          <polygon points="32,15 47,32 32,49 17,32" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
          <circle cx="32" cy="32" r="7" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="32" cy="32" r="2.8" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'omega_sentinel' && (
        <g>
          <polygon points="32,9 51,21 46,47 32,55 18,47 13,21" stroke={stroke} strokeWidth="2" fill={fill} />
          <path d="M22 40 A11 11 0 1 1 42 40" stroke="#FFFFFF" strokeWidth="2" fill="none" />
          <line x1="19" y1="42" x2="26" y2="42" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="38" y1="42" x2="45" y2="42" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="32" cy="31" r="4.5" fill={core} />
        </g>
      )}
      {shape === 'infinity_loom' && (
        <g>
          <rect x="14" y="14" width="36" height="36" stroke={stroke} strokeWidth="1.8" fill={fill} />
          <path d="M20 32 C20 22, 30 22, 32 32 C34 42, 44 42, 44 32 C44 22, 34 22, 32 32 C30 42, 20 42, 20 32 Z" stroke="#FFFFFF" strokeWidth="1.8" fill="none" />
          <circle cx="32" cy="32" r="3.8" fill={core} />
        </g>
      )}
      {shape === 'sovereign_tesseract' && (
        <g>
          <polygon points="32,9 53,22 53,42 32,55 11,42 11,22" stroke={stroke} strokeWidth="2" fill={fill} />
          <rect x="20" y="20" width="24" height="24" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
          <polygon points="32,20 44,32 32,44 20,32" fill={core} stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="32" cy="32" r="3.5" fill="#FFFFFF" />
        </g>
      )}
      {shape === 'eternal_star' && (
        <g>
          <polygon points="32,6 38,20 53,13 44,27 58,32 44,37 53,51 38,44 32,58 26,44 11,51 20,37 6,32 20,27 11,13 26,20" stroke={stroke} strokeWidth="1.9" fill={fill} />
          <polygon points="32,16 44,32 32,48 20,32" fill={core} stroke="#FFFFFF" strokeWidth="1.6" />
          <circle cx="32" cy="32" r="5" fill="#FFFFFF" />
        </g>
      )}
    </svg>
  );
}

export function MedalVaultModal({
  age,
  earnedMedals,
  onClose,
}: {
  age: AgeGroup;
  earnedMedals: StageNumber[];
  onClose: () => void;
}) {
  return (
    <Dialog.Root
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#040614]/88" />
        <Dialog.Content
          aria-label={`Age ${age} Medal Vault`}
          className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-[calc(100vw-2rem)] max-w-4xl max-h-[88dvh] overflow-y-auto rounded-2xl cosmo-panel border border-[#FFD23F]/50 p-6 focus:outline-none"
        >
          <VisuallyHidden.Root>
            <Dialog.Title>Age {age} Medal Vault</Dialog.Title>
            <Dialog.Description>
              Collected cosmic medals: {earnedMedals.length} of {STAGE_DESCRIPTORS.length}
            </Dialog.Description>
          </VisuallyHidden.Root>

          <div className="flex items-center justify-between mb-4 pb-3 border-b border-indigo-300/20">
            <div className="flex items-center gap-3.5">
              <span
                className={`inline-flex items-center justify-center w-11 h-11 rounded-xl border text-xl font-extrabold tabular-nums ${
                  age === 9
                    ? 'bg-[#FFD23F]/15 border-[#FFD23F] text-[#FFD23F]'
                    : 'bg-[#22EBFF]/15 border-[#22EBFF] text-[#22EBFF]'
                }`}
              >
                {age}
              </span>
              <div className="flex items-center gap-1.5 text-xl font-extrabold text-white tabular-nums">
                <span className="text-[#FFD23F]">{earnedMedals.length}</span>
                <span className="text-indigo-400/50">/</span>
                <span className="text-indigo-200">{STAGE_DESCRIPTORS.length}</span>
              </div>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close Medal Vault"
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#0C1236] hover:bg-[#162059] border border-indigo-300/35 hover:border-[#22EBFF] text-white transition-colors cursor-pointer cosmo-btn-3d focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22EBFF]"
              >
                <X className="w-5 h-5" />
              </button>
            </Dialog.Close>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
            {STAGE_DESCRIPTORS.map((desc) => {
              const earned = earnedMedals.includes(desc.stage);
              return (
                <div
                  key={desc.stage}
                  style={
                    earned
                      ? {
                          borderColor: `${desc.accentHex}99`,
                          boxShadow: `0 0 22px ${desc.accentHex}2A`,
                        }
                      : undefined
                  }
                  className={`flex flex-col items-center justify-center gap-1.5 p-2.5 rounded-xl border transition-transform ${
                    earned
                      ? 'bg-[#101746]'
                      : 'bg-[#080C26] border-[#1F2758] opacity-55'
                  }`}
                >
                  <CosmicMedalEmblem
                    shape={desc.medalShape}
                    accentHex={desc.accentHex}
                    earned={earned}
                    size={50}
                  />
                  <span className="text-xs font-extrabold tabular-nums text-indigo-100">
                    {desc.stage}
                  </span>
                </div>
              );
            })}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
