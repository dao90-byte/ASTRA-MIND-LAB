export type AgeGroup = 7 | 9;

export type StageNumber =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20
  | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30
  | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40
  | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50
  | 51 | 52 | 53 | 54 | 55 | 56 | 57 | 58 | 59 | 60
  | 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68 | 69 | 70
  | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80
  | 81 | 82 | 83 | 84 | 85 | 86 | 87 | 88 | 89 | 90
  | 91 | 92 | 93 | 94 | 95 | 96 | 97 | 98;

export type CognitivePillar =
  | 'system'
  | 'inhibitory'
  | 'memory'
  | 'spatial3d'
  | 'sandbox';

export type GameScreenState = 'title' | 'map' | 'playing' | 'paused' | 'victory';

export type MedalShape =
  | 'prism'
  | 'compass'
  | 'crescent'
  | 'comet'
  | 'astrolabe'
  | 'nexus'
  | 'tesseract'
  | 'nova'
  | 'spire'
  | 'quasar'
  | 'vortex'
  | 'helix'
  | 'monolith'
  | 'eclipse'
  | 'hypercube'
  | 'pulsar'
  | 'zenith'
  | 'infinity'
  | 'constellation'
  | 'sentinel'
  | 'aurora'
  | 'crown'
  | 'singularity'
  | 'prism_array'
  | 'chrono_lock'
  | 'nebula_web'
  | 'celestial_orb'
  | 'supernova'
  | 'pulsar_gate'
  | 'labyrinth'
  | 'starlight'
  | 'octahedron'
  | 'orbit_ring'
  | 'quantum_core'
  | 'eclipse_seal'
  | 'cosmic_loom'
  | 'prism_tower'
  | 'galactic_crown'
  // Stages 39-68 (30 new emblems)
  | 'photon_lattice'
  | 'aegis_hex'
  | 'void_spiral'
  | 'crystal_ark'
  | 'gravity_sling'
  | 'mirror_matrix'
  | 'chrono_key'
  | 'astral_thread'
  | 'poly_crown'
  | 'wormhole_twin'
  | 'logic_nexus'
  | 'phase_warden'
  | 'nebula_coil'
  | 'hyper_spire'
  | 'tri_orbit'
  | 'omni_prism'
  | 'ice_citadel'
  | 'star_weave'
  | 'stellar_vault'
  | 'nova_engine'
  | 'quantum_arc'
  | 'titan_seal'
  | 'memory_crown'
  | 'zenith_cube'
  | 'cosmos_gate'
  | 'apex_lens'
  | 'eclipse_warden'
  | 'eternal_loom'
  | 'sovereign_gem'
  | 'omega_star'
  // Stages 69-98 (30 Ascension emblems)
  | 'prism_sigil'
  | 'chrono_shield'
  | 'star_knot'
  | 'tetra_spire'
  | 'comet_arc'
  | 'beam_forge'
  | 'warden_hex'
  | 'echo_ring'
  | 'cubic_halo'
  | 'grav_well'
  | 'flux_matrix'
  | 'frost_gate'
  | 'nebula_knot'
  | 'crystal_diadem'
  | 'orbit_sling'
  | 'quantum_prism'
  | 'phase_crown'
  | 'astral_spiral'
  | 'hyper_octa'
  | 'void_cannon'
  | 'tri_nexus'
  | 'eclipse_citadel'
  | 'infinity_weave'
  | 'poly_monolith'
  | 'super_vortex'
  | 'solaris_core'
  | 'apex_sentinel'
  | 'eternal_constellation'
  | 'zenith_tesseract'
  | 'transcendent_star';

export interface StageDescriptor {
  stage: StageNumber;
  pillar: CognitivePillar;
  medalShape: MedalShape;
  accentHex: string;
}

export interface AgeProgress {
  highestUnlocked: StageNumber;
  earnedMedals: StageNumber[];
}

export interface AllProgress {
  7: AgeProgress;
  9: AgeProgress;
  muted: boolean;
}
