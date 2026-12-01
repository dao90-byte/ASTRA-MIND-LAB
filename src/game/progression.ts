import { AgeGroup, AgeProgress, AllProgress, StageDescriptor, StageNumber } from './types';

export const TOTAL_STAGES = 98;

export const STAGE_DESCRIPTORS: StageDescriptor[] = [
  { stage: 1, pillar: 'system', medalShape: 'prism', accentHex: '#22EBFF' },
  { stage: 2, pillar: 'inhibitory', medalShape: 'compass', accentHex: '#FFD23F' },
  { stage: 3, pillar: 'memory', medalShape: 'crescent', accentHex: '#B378FF' },
  { stage: 4, pillar: 'sandbox', medalShape: 'comet', accentHex: '#2DF59A' },
  { stage: 5, pillar: 'system', medalShape: 'astrolabe', accentHex: '#FF4EC6' },
  { stage: 6, pillar: 'inhibitory', medalShape: 'nexus', accentHex: '#FF8A3D' },
  { stage: 7, pillar: 'spatial3d', medalShape: 'tesseract', accentHex: '#C77DFF' },
  { stage: 8, pillar: 'sandbox', medalShape: 'nova', accentHex: '#38F2B0' },
  { stage: 9, pillar: 'system', medalShape: 'spire', accentHex: '#22EBFF' },
  { stage: 10, pillar: 'inhibitory', medalShape: 'quasar', accentHex: '#FFD23F' },
  { stage: 11, pillar: 'memory', medalShape: 'vortex', accentHex: '#B378FF' },
  { stage: 12, pillar: 'spatial3d', medalShape: 'helix', accentHex: '#FF4EC6' },
  { stage: 13, pillar: 'sandbox', medalShape: 'monolith', accentHex: '#2DF59A' },
  { stage: 14, pillar: 'system', medalShape: 'eclipse', accentHex: '#48F0FF' },
  { stage: 15, pillar: 'inhibitory', medalShape: 'hypercube', accentHex: '#FF9E44' },
  { stage: 16, pillar: 'memory', medalShape: 'pulsar', accentHex: '#D08BFF' },
  { stage: 17, pillar: 'spatial3d', medalShape: 'zenith', accentHex: '#FF66D6' },
  { stage: 18, pillar: 'sandbox', medalShape: 'infinity', accentHex: '#2DF59A' },
  { stage: 19, pillar: 'system', medalShape: 'constellation', accentHex: '#22EBFF' },
  { stage: 20, pillar: 'inhibitory', medalShape: 'sentinel', accentHex: '#FFD23F' },
  { stage: 21, pillar: 'memory', medalShape: 'aurora', accentHex: '#B378FF' },
  { stage: 22, pillar: 'spatial3d', medalShape: 'crown', accentHex: '#FF4EC6' },
  { stage: 23, pillar: 'sandbox', medalShape: 'singularity', accentHex: '#2DF59A' },
  { stage: 24, pillar: 'system', medalShape: 'prism_array', accentHex: '#48F0FF' },
  { stage: 25, pillar: 'inhibitory', medalShape: 'chrono_lock', accentHex: '#FF9E44' },
  { stage: 26, pillar: 'memory', medalShape: 'nebula_web', accentHex: '#D08BFF' },
  { stage: 27, pillar: 'spatial3d', medalShape: 'celestial_orb', accentHex: '#FF66D6' },
  { stage: 28, pillar: 'sandbox', medalShape: 'supernova', accentHex: '#FFD23F' },
  { stage: 29, pillar: 'system', medalShape: 'pulsar_gate', accentHex: '#22EBFF' },
  { stage: 30, pillar: 'inhibitory', medalShape: 'labyrinth', accentHex: '#FFD23F' },
  { stage: 31, pillar: 'memory', medalShape: 'starlight', accentHex: '#B378FF' },
  { stage: 32, pillar: 'spatial3d', medalShape: 'octahedron', accentHex: '#FF4EC6' },
  { stage: 33, pillar: 'sandbox', medalShape: 'orbit_ring', accentHex: '#2DF59A' },
  { stage: 34, pillar: 'system', medalShape: 'quantum_core', accentHex: '#48F0FF' },
  { stage: 35, pillar: 'inhibitory', medalShape: 'eclipse_seal', accentHex: '#FF9E44' },
  { stage: 36, pillar: 'memory', medalShape: 'cosmic_loom', accentHex: '#D08BFF' },
  { stage: 37, pillar: 'spatial3d', medalShape: 'prism_tower', accentHex: '#FF66D6' },
  { stage: 38, pillar: 'sandbox', medalShape: 'galactic_crown', accentHex: '#FFD23F' },
  // Tier A: Master (Stages 39-48)
  { stage: 39, pillar: 'system', medalShape: 'photon_lattice', accentHex: '#22EBFF' },
  { stage: 40, pillar: 'inhibitory', medalShape: 'aegis_hex', accentHex: '#FFD23F' },
  { stage: 41, pillar: 'memory', medalShape: 'void_spiral', accentHex: '#B378FF' },
  { stage: 42, pillar: 'spatial3d', medalShape: 'crystal_ark', accentHex: '#FF4EC6' },
  { stage: 43, pillar: 'sandbox', medalShape: 'gravity_sling', accentHex: '#2DF59A' },
  { stage: 44, pillar: 'system', medalShape: 'mirror_matrix', accentHex: '#48F0FF' },
  { stage: 45, pillar: 'inhibitory', medalShape: 'chrono_key', accentHex: '#FF9E44' },
  { stage: 46, pillar: 'memory', medalShape: 'astral_thread', accentHex: '#D08BFF' },
  { stage: 47, pillar: 'spatial3d', medalShape: 'poly_crown', accentHex: '#FF66D6' },
  { stage: 48, pillar: 'sandbox', medalShape: 'wormhole_twin', accentHex: '#38F2B0' },
  // Tier B: Grandmaster (Stages 49-58)
  { stage: 49, pillar: 'system', medalShape: 'logic_nexus', accentHex: '#22EBFF' },
  { stage: 50, pillar: 'inhibitory', medalShape: 'phase_warden', accentHex: '#FFD23F' },
  { stage: 51, pillar: 'memory', medalShape: 'nebula_coil', accentHex: '#B378FF' },
  { stage: 52, pillar: 'spatial3d', medalShape: 'hyper_spire', accentHex: '#FF4EC6' },
  { stage: 53, pillar: 'sandbox', medalShape: 'tri_orbit', accentHex: '#2DF59A' },
  { stage: 54, pillar: 'system', medalShape: 'omni_prism', accentHex: '#48F0FF' },
  { stage: 55, pillar: 'inhibitory', medalShape: 'ice_citadel', accentHex: '#FF9E44' },
  { stage: 56, pillar: 'memory', medalShape: 'star_weave', accentHex: '#D08BFF' },
  { stage: 57, pillar: 'spatial3d', medalShape: 'stellar_vault', accentHex: '#FF66D6' },
  { stage: 58, pillar: 'sandbox', medalShape: 'nova_engine', accentHex: '#38F2B0' },
  // Tier C: Cosmic Architect (Stages 59-68)
  { stage: 59, pillar: 'system', medalShape: 'quantum_arc', accentHex: '#22EBFF' },
  { stage: 60, pillar: 'inhibitory', medalShape: 'titan_seal', accentHex: '#FFD23F' },
  { stage: 61, pillar: 'memory', medalShape: 'memory_crown', accentHex: '#B378FF' },
  { stage: 62, pillar: 'spatial3d', medalShape: 'zenith_cube', accentHex: '#FF4EC6' },
  { stage: 63, pillar: 'sandbox', medalShape: 'cosmos_gate', accentHex: '#2DF59A' },
  { stage: 64, pillar: 'system', medalShape: 'apex_lens', accentHex: '#48F0FF' },
  { stage: 65, pillar: 'inhibitory', medalShape: 'eclipse_warden', accentHex: '#FF9E44' },
  { stage: 66, pillar: 'memory', medalShape: 'eternal_loom', accentHex: '#D08BFF' },
  { stage: 67, pillar: 'spatial3d', medalShape: 'sovereign_gem', accentHex: '#FF66D6' },
  { stage: 68, pillar: 'sandbox', medalShape: 'omega_star', accentHex: '#FFD23F' },
  // Tier D: Nebula Vanguard (Stages 69-78)
  { stage: 69, pillar: 'system', medalShape: 'prism_sigil', accentHex: '#22EBFF' },
  { stage: 70, pillar: 'inhibitory', medalShape: 'chrono_shield', accentHex: '#FFD23F' },
  { stage: 71, pillar: 'memory', medalShape: 'star_knot', accentHex: '#B378FF' },
  { stage: 72, pillar: 'spatial3d', medalShape: 'tetra_spire', accentHex: '#FF4EC6' },
  { stage: 73, pillar: 'sandbox', medalShape: 'comet_arc', accentHex: '#2DF59A' },
  { stage: 74, pillar: 'system', medalShape: 'beam_forge', accentHex: '#48F0FF' },
  { stage: 75, pillar: 'inhibitory', medalShape: 'warden_hex', accentHex: '#FF9E44' },
  { stage: 76, pillar: 'memory', medalShape: 'echo_ring', accentHex: '#D08BFF' },
  { stage: 77, pillar: 'spatial3d', medalShape: 'cubic_halo', accentHex: '#FF66D6' },
  { stage: 78, pillar: 'sandbox', medalShape: 'grav_well', accentHex: '#38F2B0' },
  // Tier E: Astral Sovereign (Stages 79-88)
  { stage: 79, pillar: 'system', medalShape: 'flux_matrix', accentHex: '#22EBFF' },
  { stage: 80, pillar: 'inhibitory', medalShape: 'frost_gate', accentHex: '#FFD23F' },
  { stage: 81, pillar: 'memory', medalShape: 'nebula_knot', accentHex: '#B378FF' },
  { stage: 82, pillar: 'spatial3d', medalShape: 'crystal_diadem', accentHex: '#FF4EC6' },
  { stage: 83, pillar: 'sandbox', medalShape: 'orbit_sling', accentHex: '#2DF59A' },
  { stage: 84, pillar: 'system', medalShape: 'quantum_prism', accentHex: '#48F0FF' },
  { stage: 85, pillar: 'inhibitory', medalShape: 'phase_crown', accentHex: '#FF9E44' },
  { stage: 86, pillar: 'memory', medalShape: 'astral_spiral', accentHex: '#D08BFF' },
  { stage: 87, pillar: 'spatial3d', medalShape: 'hyper_octa', accentHex: '#FF66D6' },
  { stage: 88, pillar: 'sandbox', medalShape: 'void_cannon', accentHex: '#38F2B0' },
  // Tier F: Transcendent Zenith (Stages 89-98)
  { stage: 89, pillar: 'system', medalShape: 'tri_nexus', accentHex: '#22EBFF' },
  { stage: 90, pillar: 'inhibitory', medalShape: 'eclipse_citadel', accentHex: '#FFD23F' },
  { stage: 91, pillar: 'memory', medalShape: 'infinity_weave', accentHex: '#B378FF' },
  { stage: 92, pillar: 'spatial3d', medalShape: 'poly_monolith', accentHex: '#FF4EC6' },
  { stage: 93, pillar: 'sandbox', medalShape: 'super_vortex', accentHex: '#2DF59A' },
  { stage: 94, pillar: 'system', medalShape: 'solaris_core', accentHex: '#48F0FF' },
  { stage: 95, pillar: 'inhibitory', medalShape: 'apex_sentinel', accentHex: '#FF9E44' },
  { stage: 96, pillar: 'memory', medalShape: 'eternal_constellation', accentHex: '#D08BFF' },
  { stage: 97, pillar: 'spatial3d', medalShape: 'zenith_tesseract', accentHex: '#FF66D6' },
  { stage: 98, pillar: 'sandbox', medalShape: 'transcendent_star', accentHex: '#FFD23F' },
];

export const STORAGE_KEY = 'astral_mind_lab_progress_v1';

export function createInitialAgeProgress(): AgeProgress {
  return {
    highestUnlocked: 1,
    earnedMedals: [],
  };
}

export function createInitialProgress(): AllProgress {
  return {
    7: createInitialAgeProgress(),
    9: createInitialAgeProgress(),
    muted: false,
  };
}

export function completeStageInProgress(
  progress: AllProgress,
  age: AgeGroup,
  stage: StageNumber
): AllProgress {
  const current = progress[age];
  const earnedSet = new Set<StageNumber>(current.earnedMedals);
  earnedSet.add(stage);

  const nextUnlocked =
    stage >= current.highestUnlocked && stage < TOTAL_STAGES
      ? ((stage + 1) as StageNumber)
      : current.highestUnlocked;

  return {
    ...progress,
    [age]: {
      highestUnlocked: nextUnlocked,
      earnedMedals: Array.from(earnedSet).sort((a, b) => a - b) as StageNumber[],
    },
  };
}

export function isStageUnlocked(progress: AllProgress, age: AgeGroup, stage: StageNumber): boolean {
  return stage <= progress[age].highestUnlocked;
}

export function hasEarnedMedal(progress: AllProgress, age: AgeGroup, stage: StageNumber): boolean {
  return progress[age].earnedMedals.includes(stage);
}

export function loadProgress(storage?: Pick<Storage, 'getItem'>): AllProgress {
  try {
    const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!target) return createInitialProgress();
    const raw = target.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<AllProgress> | null;
    if (!parsed || typeof parsed !== 'object') return createInitialProgress();
    const sanitizeAge = (rawAge?: Partial<AgeProgress>): AgeProgress => {
      const highest =
        typeof rawAge?.highestUnlocked === 'number' &&
        rawAge.highestUnlocked >= 1 &&
        rawAge.highestUnlocked <= TOTAL_STAGES
          ? (Math.floor(rawAge.highestUnlocked) as StageNumber)
          : 1;
      const medals = Array.isArray(rawAge?.earnedMedals)
        ? (Array.from(
            new Set(
              rawAge.earnedMedals.filter(
                (n): n is StageNumber =>
                  typeof n === 'number' && Number.isInteger(n) && n >= 1 && n <= TOTAL_STAGES
              )
            )
          ).sort((a, b) => a - b) as StageNumber[])
        : [];
      return { highestUnlocked: highest, earnedMedals: medals };
    };

    return {
      7: sanitizeAge(parsed[7]),
      9: sanitizeAge(parsed[9]),
      muted: Boolean(parsed.muted),
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(
  progress: AllProgress,
  storage?: Pick<Storage, 'setItem'>
): void {
  try {
    const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!target) return;
    target.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or iframe SecurityError silently
  }
}
