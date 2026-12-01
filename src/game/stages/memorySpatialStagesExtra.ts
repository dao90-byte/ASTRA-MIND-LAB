import { AgeGroup } from '../types';
import {
  MemoryMazeSpec,
  Spatial3DSpec,
  Voxel,
  normalizeVoxels,
  rotateVoxels,
} from '../memorySpatial';

export type ExtraMemoryStageNumber = 41 | 46 | 51 | 56 | 61 | 66;
export type ExtraSpatial3DStageNumber = 42 | 47 | 52 | 57 | 62 | 67;

export function getExtraMemoryMazeStage(
  age: AgeGroup,
  stageNumber: ExtraMemoryStageNumber
): MemoryMazeSpec {
  if (age === 7 && stageNumber === 41) {
    // Age 7, Stage 41: 6x6 Void Spiral from Bottom-Right
    return {
      id: 'mem-7-41',
      age: 7,
      stageNumber: 41,
      rows: 6,
      cols: 6,
      observeMs: 4400,
      start: { r: 5, c: 5 },
      goal: { r: 2, c: 2 },
      safePath: [
        { r: 5, c: 5 }, { r: 5, c: 4 }, { r: 5, c: 3 }, { r: 5, c: 2 }, { r: 5, c: 1 }, { r: 5, c: 0 },
        { r: 4, c: 0 }, { r: 3, c: 0 }, { r: 2, c: 0 }, { r: 1, c: 0 }, { r: 0, c: 0 },
        { r: 0, c: 1 }, { r: 0, c: 2 }, { r: 0, c: 3 }, { r: 0, c: 4 },
        { r: 1, c: 4 }, { r: 2, c: 4 }, { r: 2, c: 3 }, { r: 2, c: 2 },
      ],
      decoyCells: [
        { r: 3, c: 2 }, { r: 3, c: 4 }, { r: 1, c: 2 }, { r: 4, c: 3 }, { r: 2, c: 5 },
      ],
      waypoints: [
        { r: 5, c: 0 }, { r: 0, c: 0 }, { r: 0, c: 4 },
      ],
    };
  }

  if (age === 7 && stageNumber === 46) {
    // Age 7, Stage 46: 6x6 Reverse Triple-Column Astral Thread
    return {
      id: 'mem-7-46',
      age: 7,
      stageNumber: 46,
      rows: 6,
      cols: 6,
      observeMs: 4200,
      start: { r: 5, c: 5 },
      goal: { r: 0, c: 0 },
      safePath: [
        { r: 5, c: 5 }, { r: 4, c: 5 }, { r: 3, c: 5 }, { r: 2, c: 5 }, { r: 1, c: 5 }, { r: 0, c: 5 },
        { r: 0, c: 4 }, { r: 0, c: 3 },
        { r: 1, c: 3 }, { r: 2, c: 3 }, { r: 3, c: 3 }, { r: 4, c: 3 }, { r: 5, c: 3 },
        { r: 5, c: 2 }, { r: 5, c: 1 },
        { r: 4, c: 1 }, { r: 3, c: 1 }, { r: 2, c: 1 }, { r: 1, c: 1 }, { r: 0, c: 1 }, { r: 0, c: 0 },
      ],
      decoyCells: [
        { r: 2, c: 4 }, { r: 4, c: 4 }, { r: 1, c: 2 }, { r: 3, c: 2 }, { r: 4, c: 0 },
      ],
      waypoints: [
        { r: 0, c: 5 }, { r: 5, c: 3 }, { r: 5, c: 1 },
      ],
    };
  }

  if (age === 7 && stageNumber === 51) {
    // Age 7, Stage 51: 6x6 Nebula Coil Triple-Pillar Wave
    return {
      id: 'mem-7-51',
      age: 7,
      stageNumber: 51,
      rows: 6,
      cols: 6,
      observeMs: 3900,
      start: { r: 0, c: 0 },
      goal: { r: 4, c: 4 },
      safePath: [
        { r: 0, c: 0 }, { r: 1, c: 0 }, { r: 2, c: 0 }, { r: 3, c: 0 }, { r: 4, c: 0 }, { r: 5, c: 0 },
        { r: 5, c: 1 }, { r: 5, c: 2 },
        { r: 4, c: 2 }, { r: 3, c: 2 }, { r: 2, c: 2 }, { r: 1, c: 2 }, { r: 0, c: 2 },
        { r: 0, c: 3 }, { r: 0, c: 4 },
        { r: 1, c: 4 }, { r: 2, c: 4 }, { r: 3, c: 4 }, { r: 4, c: 4 },
      ],
      decoyCells: [
        { r: 1, c: 1 }, { r: 3, c: 1 }, { r: 2, c: 3 }, { r: 4, c: 3 }, { r: 1, c: 5 }, { r: 5, c: 5 },
      ],
      waypoints: [
        { r: 5, c: 0 }, { r: 0, c: 2 }, { r: 0, c: 4 },
      ],
    };
  }

  if (age === 7 && stageNumber === 56) {
    // Age 7, Stage 56: 6x6 Star Weave Full Outer-to-Inner Spiral
    return {
      id: 'mem-7-56',
      age: 7,
      stageNumber: 56,
      rows: 6,
      cols: 6,
      observeMs: 3700,
      start: { r: 0, c: 5 },
      goal: { r: 3, c: 2 },
      safePath: [
        { r: 0, c: 5 }, { r: 1, c: 5 }, { r: 2, c: 5 }, { r: 3, c: 5 }, { r: 4, c: 5 }, { r: 5, c: 5 },
        { r: 5, c: 4 }, { r: 5, c: 3 }, { r: 5, c: 2 }, { r: 5, c: 1 }, { r: 5, c: 0 },
        { r: 4, c: 0 }, { r: 3, c: 0 }, { r: 2, c: 0 }, { r: 1, c: 0 }, { r: 0, c: 0 },
        { r: 0, c: 1 }, { r: 0, c: 2 }, { r: 0, c: 3 },
        { r: 1, c: 3 }, { r: 2, c: 3 }, { r: 3, c: 3 }, { r: 3, c: 2 },
      ],
      decoyCells: [
        { r: 2, c: 1 }, { r: 4, c: 2 }, { r: 4, c: 4 }, { r: 1, c: 4 }, { r: 2, c: 2 }, { r: 1, c: 1 },
      ],
      waypoints: [
        { r: 5, c: 5 }, { r: 5, c: 0 }, { r: 0, c: 0 }, { r: 0, c: 3 },
      ],
    };
  }

  if (age === 7 && stageNumber === 61) {
    // Age 7, Stage 61: 6x6 Memory Crown Bottom-Up Triple Ribbon
    return {
      id: 'mem-7-61',
      age: 7,
      stageNumber: 61,
      rows: 6,
      cols: 6,
      observeMs: 3500,
      start: { r: 5, c: 0 },
      goal: { r: 0, c: 5 },
      safePath: [
        { r: 5, c: 0 }, { r: 5, c: 1 }, { r: 5, c: 2 }, { r: 5, c: 3 }, { r: 5, c: 4 }, { r: 5, c: 5 },
        { r: 4, c: 5 }, { r: 3, c: 5 },
        { r: 3, c: 4 }, { r: 3, c: 3 }, { r: 3, c: 2 }, { r: 3, c: 1 }, { r: 3, c: 0 },
        { r: 2, c: 0 }, { r: 1, c: 0 },
        { r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 1, c: 4 }, { r: 1, c: 5 }, { r: 0, c: 5 },
      ],
      decoyCells: [
        { r: 4, c: 1 }, { r: 4, c: 3 }, { r: 2, c: 2 }, { r: 2, c: 4 }, { r: 0, c: 0 }, { r: 0, c: 2 }, { r: 0, c: 4 },
      ],
      waypoints: [
        { r: 5, c: 5 }, { r: 3, c: 0 }, { r: 1, c: 5 },
      ],
    };
  }

  if (age === 7 && stageNumber === 66) {
    // Age 7, Stage 66: 7x7 Eternal Loom Grand Spiral Finale
    return {
      id: 'mem-7-66',
      age: 7,
      stageNumber: 66,
      rows: 7,
      cols: 7,
      observeMs: 4400,
      start: { r: 6, c: 0 },
      goal: { r: 2, c: 2 },
      safePath: [
        { r: 6, c: 0 }, { r: 6, c: 1 }, { r: 6, c: 2 }, { r: 6, c: 3 }, { r: 6, c: 4 }, { r: 6, c: 5 }, { r: 6, c: 6 },
        { r: 5, c: 6 }, { r: 4, c: 6 }, { r: 3, c: 6 }, { r: 2, c: 6 }, { r: 1, c: 6 }, { r: 0, c: 6 },
        { r: 0, c: 5 }, { r: 0, c: 4 }, { r: 0, c: 3 }, { r: 0, c: 2 }, { r: 0, c: 1 }, { r: 0, c: 0 },
        { r: 1, c: 0 }, { r: 2, c: 0 }, { r: 3, c: 0 }, { r: 4, c: 0 },
        { r: 4, c: 1 }, { r: 4, c: 2 }, { r: 4, c: 3 }, { r: 4, c: 4 },
        { r: 3, c: 4 }, { r: 2, c: 4 }, { r: 2, c: 3 }, { r: 2, c: 2 },
      ],
      decoyCells: [
        { r: 5, c: 2 }, { r: 5, c: 4 }, { r: 1, c: 2 }, { r: 1, c: 4 }, { r: 3, c: 2 }, { r: 3, c: 5 }, { r: 5, c: 0 },
      ],
      waypoints: [
        { r: 6, c: 6 }, { r: 0, c: 6 }, { r: 0, c: 0 }, { r: 4, c: 4 },
      ],
    };
  }

  if (age === 9 && stageNumber === 41) {
    // Age 9, Stage 41: 6x6 Mirror Clockwise Spiral to Inner Core
    return {
      id: 'mem-9-41',
      age: 9,
      stageNumber: 41,
      rows: 6,
      cols: 6,
      observeMs: 4500,
      start: { r: 5, c: 0 },
      goal: { r: 2, c: 3 },
      safePath: [
        { r: 5, c: 0 }, { r: 4, c: 0 }, { r: 3, c: 0 }, { r: 2, c: 0 }, { r: 1, c: 0 }, { r: 0, c: 0 },
        { r: 0, c: 1 }, { r: 0, c: 2 }, { r: 0, c: 3 }, { r: 0, c: 4 }, { r: 0, c: 5 },
        { r: 1, c: 5 }, { r: 2, c: 5 }, { r: 3, c: 5 }, { r: 4, c: 5 }, { r: 5, c: 5 },
        { r: 5, c: 4 }, { r: 5, c: 3 }, { r: 5, c: 2 },
        { r: 4, c: 2 }, { r: 3, c: 2 }, { r: 2, c: 2 }, { r: 2, c: 3 },
      ],
      decoyCells: [
        { r: 1, c: 2 }, { r: 1, c: 4 }, { r: 3, c: 4 }, { r: 4, c: 4 }, { r: 3, c: 1 }, { r: 4, c: 1 },
      ],
      waypoints: [
        { r: 0, c: 0 }, { r: 0, c: 5 }, { r: 5, c: 5 }, { r: 2, c: 2 },
      ],
    };
  }

  if (age === 9 && stageNumber === 46) {
    // Age 9, Stage 46: 6x6 Reverse Horizontal Astral Thread
    return {
      id: 'mem-9-46',
      age: 9,
      stageNumber: 46,
      rows: 6,
      cols: 6,
      observeMs: 4200,
      start: { r: 5, c: 5 },
      goal: { r: 0, c: 0 },
      safePath: [
        { r: 5, c: 5 }, { r: 5, c: 4 }, { r: 5, c: 3 }, { r: 5, c: 2 }, { r: 5, c: 1 }, { r: 5, c: 0 },
        { r: 4, c: 0 }, { r: 3, c: 0 },
        { r: 3, c: 1 }, { r: 3, c: 2 }, { r: 3, c: 3 }, { r: 3, c: 4 }, { r: 3, c: 5 },
        { r: 2, c: 5 }, { r: 1, c: 5 },
        { r: 1, c: 4 }, { r: 1, c: 3 }, { r: 1, c: 2 }, { r: 1, c: 1 }, { r: 1, c: 0 }, { r: 0, c: 0 },
      ],
      decoyCells: [
        { r: 4, c: 2 }, { r: 4, c: 4 }, { r: 2, c: 1 }, { r: 2, c: 3 }, { r: 0, c: 2 }, { r: 0, c: 4 },
      ],
      waypoints: [
        { r: 5, c: 0 }, { r: 3, c: 5 }, { r: 1, c: 0 },
      ],
    };
  }

  if (age === 9 && stageNumber === 51) {
    // Age 9, Stage 51: 7x7 Four-Column Aurora Wave (31 cells)
    return {
      id: 'mem-9-51',
      age: 9,
      stageNumber: 51,
      rows: 7,
      cols: 7,
      observeMs: 5000,
      start: { r: 6, c: 0 },
      goal: { r: 6, c: 6 },
      safePath: [
        { r: 6, c: 0 }, { r: 5, c: 0 }, { r: 4, c: 0 }, { r: 3, c: 0 }, { r: 2, c: 0 }, { r: 1, c: 0 }, { r: 0, c: 0 },
        { r: 0, c: 1 }, { r: 0, c: 2 },
        { r: 1, c: 2 }, { r: 2, c: 2 }, { r: 3, c: 2 }, { r: 4, c: 2 }, { r: 5, c: 2 }, { r: 6, c: 2 },
        { r: 6, c: 3 }, { r: 6, c: 4 },
        { r: 5, c: 4 }, { r: 4, c: 4 }, { r: 3, c: 4 }, { r: 2, c: 4 }, { r: 1, c: 4 }, { r: 0, c: 4 },
        { r: 0, c: 5 }, { r: 0, c: 6 },
        { r: 1, c: 6 }, { r: 2, c: 6 }, { r: 3, c: 6 }, { r: 4, c: 6 }, { r: 5, c: 6 }, { r: 6, c: 6 },
      ],
      decoyCells: [
        { r: 2, c: 1 }, { r: 5, c: 1 }, { r: 1, c: 3 }, { r: 4, c: 3 }, { r: 2, c: 5 }, { r: 5, c: 5 }, { r: 3, c: 1 },
      ],
      waypoints: [
        { r: 0, c: 0 }, { r: 6, c: 2 }, { r: 0, c: 4 }, { r: 0, c: 6 },
      ],
    };
  }

  if (age === 9 && stageNumber === 56) {
    // Age 9, Stage 56: 7x7 Four-Row Star Weave (31 cells)
    return {
      id: 'mem-9-56',
      age: 9,
      stageNumber: 56,
      rows: 7,
      cols: 7,
      observeMs: 4700,
      start: { r: 0, c: 0 },
      goal: { r: 6, c: 0 },
      safePath: [
        { r: 0, c: 0 }, { r: 0, c: 1 }, { r: 0, c: 2 }, { r: 0, c: 3 }, { r: 0, c: 4 }, { r: 0, c: 5 }, { r: 0, c: 6 },
        { r: 1, c: 6 }, { r: 2, c: 6 },
        { r: 2, c: 5 }, { r: 2, c: 4 }, { r: 2, c: 3 }, { r: 2, c: 2 }, { r: 2, c: 1 }, { r: 2, c: 0 },
        { r: 3, c: 0 }, { r: 4, c: 0 },
        { r: 4, c: 1 }, { r: 4, c: 2 }, { r: 4, c: 3 }, { r: 4, c: 4 }, { r: 4, c: 5 }, { r: 4, c: 6 },
        { r: 5, c: 6 }, { r: 6, c: 6 },
        { r: 6, c: 5 }, { r: 6, c: 4 }, { r: 6, c: 3 }, { r: 6, c: 2 }, { r: 6, c: 1 }, { r: 6, c: 0 },
      ],
      decoyCells: [
        { r: 1, c: 1 }, { r: 1, c: 4 }, { r: 3, c: 2 }, { r: 3, c: 5 }, { r: 5, c: 1 }, { r: 5, c: 3 }, { r: 5, c: 5 }, { r: 1, c: 2 },
      ],
      waypoints: [
        { r: 0, c: 6 }, { r: 2, c: 0 }, { r: 4, c: 6 }, { r: 6, c: 6 },
      ],
    };
  }

  if (age === 9 && stageNumber === 61) {
    // Age 9, Stage 61: 7x7 Deep Counter-Clockwise Vortex (31 cells)
    return {
      id: 'mem-9-61',
      age: 9,
      stageNumber: 61,
      rows: 7,
      cols: 7,
      observeMs: 4500,
      start: { r: 0, c: 6 },
      goal: { r: 4, c: 4 },
      safePath: [
        { r: 0, c: 6 }, { r: 0, c: 5 }, { r: 0, c: 4 }, { r: 0, c: 3 }, { r: 0, c: 2 }, { r: 0, c: 1 }, { r: 0, c: 0 },
        { r: 1, c: 0 }, { r: 2, c: 0 }, { r: 3, c: 0 }, { r: 4, c: 0 }, { r: 5, c: 0 }, { r: 6, c: 0 },
        { r: 6, c: 1 }, { r: 6, c: 2 }, { r: 6, c: 3 }, { r: 6, c: 4 }, { r: 6, c: 5 }, { r: 6, c: 6 },
        { r: 5, c: 6 }, { r: 4, c: 6 }, { r: 3, c: 6 }, { r: 2, c: 6 },
        { r: 2, c: 5 }, { r: 2, c: 4 }, { r: 2, c: 3 }, { r: 2, c: 2 },
        { r: 3, c: 2 }, { r: 4, c: 2 }, { r: 4, c: 3 }, { r: 4, c: 4 },
      ],
      decoyCells: [
        { r: 1, c: 2 }, { r: 1, c: 4 }, { r: 1, c: 6 }, { r: 3, c: 4 }, { r: 5, c: 2 }, { r: 5, c: 4 }, { r: 3, c: 1 }, { r: 5, c: 1 },
      ],
      waypoints: [
        { r: 0, c: 0 }, { r: 6, c: 0 }, { r: 6, c: 6 }, { r: 2, c: 2 },
      ],
    };
  }

  // Age 9, Stage 66: 7x7 Eternal Loom Grand Finale (31 cells, 9 decoys)
  return {
    id: 'mem-9-66',
    age: 9,
    stageNumber: 66,
    rows: 7,
    cols: 7,
    observeMs: 4200,
    start: { r: 6, c: 6 },
    goal: { r: 6, c: 0 },
    safePath: [
      { r: 6, c: 6 }, { r: 5, c: 6 }, { r: 4, c: 6 }, { r: 3, c: 6 }, { r: 2, c: 6 }, { r: 1, c: 6 }, { r: 0, c: 6 },
      { r: 0, c: 5 }, { r: 0, c: 4 },
      { r: 1, c: 4 }, { r: 2, c: 4 }, { r: 3, c: 4 }, { r: 4, c: 4 }, { r: 5, c: 4 }, { r: 6, c: 4 },
      { r: 6, c: 3 }, { r: 6, c: 2 },
      { r: 5, c: 2 }, { r: 4, c: 2 }, { r: 3, c: 2 }, { r: 2, c: 2 }, { r: 1, c: 2 }, { r: 0, c: 2 },
      { r: 0, c: 1 }, { r: 0, c: 0 },
      { r: 1, c: 0 }, { r: 2, c: 0 }, { r: 3, c: 0 }, { r: 4, c: 0 }, { r: 5, c: 0 }, { r: 6, c: 0 },
    ],
    decoyCells: [
      { r: 1, c: 5 }, { r: 3, c: 5 }, { r: 5, c: 5 },
      { r: 1, c: 3 }, { r: 3, c: 3 }, { r: 5, c: 3 },
      { r: 2, c: 1 }, { r: 4, c: 1 }, { r: 6, c: 1 },
    ],
    waypoints: [
      { r: 0, c: 6 }, { r: 6, c: 4 }, { r: 0, c: 2 }, { r: 0, c: 0 },
    ],
  };
}

export function getExtraSpatial3DStage(
  age: AgeGroup,
  stageNumber: ExtraSpatial3DStageNumber
): Spatial3DSpec {
  const build = (
    id: string,
    raw: Voxel[],
    rotations: Array<['x' | 'y' | 'z', 1 | -1]>
  ): Spatial3DSpec => {
    const target = normalizeVoxels(raw);
    let initial = target;
    for (const [axis, dir] of rotations) {
      initial = rotateVoxels(initial, axis, dir);
    }
    return { id, age, stageNumber, target, initial };
  };

  if (age === 7 && stageNumber === 42) {
    // 8-Voxel Crystal Ark
    return build(
      'sp3d-7-42',
      [
        { x: 0, y: 0, z: 0, accent: 'cyan' },
        { x: 1, y: 0, z: 0, accent: 'amber' },
        { x: 2, y: 0, z: 0, accent: 'cyan' },
        { x: 2, y: 1, z: 0, accent: 'mint' },
        { x: 0, y: 1, z: 1, accent: 'violet' },
        { x: 0, y: 0, z: 1, accent: 'cyan' },
        { x: 1, y: 0, z: 2, accent: 'amber' },
        { x: 1, y: 0, z: 1, accent: 'mint' },
      ],
      [['x', 1], ['y', 1], ['z', -1]]
    );
  }

  if (age === 7 && stageNumber === 47) {
    // 9-Voxel Poly Crown
    return build(
      'sp3d-7-47',
      [
        { x: 0, y: 0, z: 0, accent: 'violet' },
        { x: 1, y: 0, z: 0, accent: 'cyan' },
        { x: 2, y: 0, z: 0, accent: 'mint' },
        { x: 0, y: 1, z: 0, accent: 'amber' },
        { x: 2, y: 1, z: 0, accent: 'cyan' },
        { x: 2, y: 2, z: 0, accent: 'violet' },
        { x: 1, y: 0, z: 1, accent: 'cyan' },
        { x: 1, y: 1, z: 1, accent: 'amber' },
        { x: 0, y: 0, z: 2, accent: 'mint' },
      ],
      [['y', -1], ['z', 1], ['x', 1]]
    );
  }

  if (age === 7 && stageNumber === 52) {
    // 9-Voxel Hyper Spire
    return build(
      'sp3d-7-52',
      [
        { x: 0, y: 0, z: 0, accent: 'cyan' },
        { x: 1, y: 0, z: 0, accent: 'cyan' },
        { x: 1, y: 1, z: 0, accent: 'mint' },
        { x: 1, y: 2, z: 0, accent: 'amber' },
        { x: 2, y: 2, z: 0, accent: 'violet' },
        { x: 0, y: 0, z: 1, accent: 'amber' },
        { x: 0, y: 1, z: 1, accent: 'cyan' },
        { x: 0, y: 1, z: 2, accent: 'mint' },
        { x: 1, y: 1, z: 2, accent: 'violet' },
      ],
      [['z', 1], ['x', -1], ['y', 1]]
    );
  }

  if (age === 7 && stageNumber === 57) {
    // 10-Voxel Stellar Vault
    return build(
      'sp3d-7-57',
      [
        { x: 0, y: 0, z: 0, accent: 'amber' },
        { x: 1, y: 0, z: 0, accent: 'cyan' },
        { x: 2, y: 0, z: 0, accent: 'violet' },
        { x: 0, y: 1, z: 0, accent: 'cyan' },
        { x: 0, y: 2, z: 0, accent: 'mint' },
        { x: 1, y: 2, z: 0, accent: 'amber' },
        { x: 2, y: 0, z: 1, accent: 'mint' },
        { x: 2, y: 1, z: 1, accent: 'cyan' },
        { x: 1, y: 1, z: 1, accent: 'violet' },
        { x: 1, y: 1, z: 2, accent: 'amber' },
      ],
      [['x', -1], ['y', -1], ['z', 1]]
    );
  }

  if (age === 7 && stageNumber === 62) {
    // 10-Voxel Zenith Cube Frame
    return build(
      'sp3d-7-62',
      [
        { x: 0, y: 0, z: 0, accent: 'cyan' },
        { x: 1, y: 0, z: 0, accent: 'mint' },
        { x: 2, y: 0, z: 0, accent: 'amber' },
        { x: 2, y: 1, z: 0, accent: 'cyan' },
        { x: 2, y: 2, z: 0, accent: 'violet' },
        { x: 1, y: 2, z: 0, accent: 'cyan' },
        { x: 0, y: 0, z: 1, accent: 'violet' },
        { x: 0, y: 0, z: 2, accent: 'amber' },
        { x: 1, y: 0, z: 2, accent: 'mint' },
        { x: 1, y: 1, z: 2, accent: 'cyan' },
      ],
      [['y', 1], ['x', 1], ['z', 1]]
    );
  }

  if (age === 7 && stageNumber === 67) {
    // 11-Voxel Sovereign Gem (Age 7 Finale)
    return build(
      'sp3d-7-67',
      [
        { x: 0, y: 0, z: 0, accent: 'violet' },
        { x: 1, y: 0, z: 0, accent: 'cyan' },
        { x: 2, y: 0, z: 0, accent: 'mint' },
        { x: 1, y: 1, z: 0, accent: 'amber' },
        { x: 1, y: 2, z: 0, accent: 'cyan' },
        { x: 0, y: 2, z: 0, accent: 'amber' },
        { x: 2, y: 0, z: 1, accent: 'cyan' },
        { x: 2, y: 1, z: 1, accent: 'violet' },
        { x: 1, y: 1, z: 1, accent: 'mint' },
        { x: 0, y: 1, z: 2, accent: 'amber' },
        { x: 1, y: 1, z: 2, accent: 'cyan' },
      ],
      [['z', -1], ['y', -1], ['x', 1]]
    );
  }

  if (age === 9 && stageNumber === 42) {
    // 10-Voxel Crystal Ark Pro
    return build(
      'sp3d-9-42',
      [
        { x: 0, y: 0, z: 0, accent: 'cyan' },
        { x: 1, y: 0, z: 0, accent: 'amber' },
        { x: 2, y: 0, z: 0, accent: 'violet' },
        { x: 0, y: 1, z: 0, accent: 'mint' },
        { x: 2, y: 1, z: 0, accent: 'cyan' },
        { x: 2, y: 2, z: 0, accent: 'amber' },
        { x: 1, y: 0, z: 1, accent: 'cyan' },
        { x: 1, y: 1, z: 1, accent: 'violet' },
        { x: 1, y: 1, z: 2, accent: 'mint' },
        { x: 0, y: 1, z: 2, accent: 'amber' },
      ],
      [['x', 1], ['y', -1], ['z', 1]]
    );
  }

  if (age === 9 && stageNumber === 47) {
    // 11-Voxel Poly Crown Pro
    return build(
      'sp3d-9-47',
      [
        { x: 0, y: 0, z: 0, accent: 'amber' },
        { x: 1, y: 0, z: 0, accent: 'cyan' },
        { x: 2, y: 0, z: 0, accent: 'mint' },
        { x: 0, y: 1, z: 0, accent: 'violet' },
        { x: 0, y: 2, z: 0, accent: 'amber' },
        { x: 1, y: 2, z: 0, accent: 'cyan' },
        { x: 2, y: 0, z: 1, accent: 'violet' },
        { x: 2, y: 1, z: 1, accent: 'cyan' },
        { x: 2, y: 2, z: 1, accent: 'mint' },
        { x: 1, y: 1, z: 1, accent: 'amber' },
        { x: 1, y: 1, z: 2, accent: 'violet' },
      ],
      [['z', 1], ['y', 1], ['x', -1]]
    );
  }

  if (age === 9 && stageNumber === 52) {
    // 12-Voxel Hyper Spire Matrix
    return build(
      'sp3d-9-52',
      [
        { x: 0, y: 0, z: 0, accent: 'mint' },
        { x: 1, y: 0, z: 0, accent: 'cyan' },
        { x: 2, y: 0, z: 0, accent: 'amber' },
        { x: 1, y: 1, z: 0, accent: 'cyan' },
        { x: 1, y: 2, z: 0, accent: 'violet' },
        { x: 2, y: 2, z: 0, accent: 'mint' },
        { x: 0, y: 0, z: 1, accent: 'amber' },
        { x: 0, y: 1, z: 1, accent: 'cyan' },
        { x: 0, y: 2, z: 1, accent: 'violet' },
        { x: 1, y: 1, z: 1, accent: 'mint' },
        { x: 1, y: 1, z: 2, accent: 'amber' },
        { x: 2, y: 1, z: 2, accent: 'cyan' },
      ],
      [['y', -1], ['x', -1], ['z', -1]]
    );
  }

  if (age === 9 && stageNumber === 57) {
    // 12-Voxel Stellar Vault Interlock
    return build(
      'sp3d-9-57',
      [
        { x: 0, y: 0, z: 0, accent: 'violet' },
        { x: 1, y: 0, z: 0, accent: 'cyan' },
        { x: 2, y: 0, z: 0, accent: 'cyan' },
        { x: 2, y: 1, z: 0, accent: 'amber' },
        { x: 2, y: 2, z: 0, accent: 'mint' },
        { x: 1, y: 2, z: 0, accent: 'violet' },
        { x: 0, y: 0, z: 1, accent: 'mint' },
        { x: 0, y: 1, z: 1, accent: 'amber' },
        { x: 0, y: 1, z: 2, accent: 'cyan' },
        { x: 1, y: 1, z: 2, accent: 'violet' },
        { x: 2, y: 1, z: 2, accent: 'amber' },
        { x: 2, y: 2, z: 2, accent: 'mint' },
      ],
      [['x', 1], ['z', 1], ['y', 1]]
    );
  }

  if (age === 9 && stageNumber === 62) {
    // 13-Voxel Zenith Hyper-Sculpture
    return build(
      'sp3d-9-62',
      [
        { x: 0, y: 0, z: 0, accent: 'cyan' },
        { x: 1, y: 0, z: 0, accent: 'amber' },
        { x: 2, y: 0, z: 0, accent: 'violet' },
        { x: 0, y: 1, z: 0, accent: 'mint' },
        { x: 0, y: 2, z: 0, accent: 'cyan' },
        { x: 1, y: 2, z: 0, accent: 'amber' },
        { x: 2, y: 2, z: 0, accent: 'violet' },
        { x: 1, y: 0, z: 1, accent: 'cyan' },
        { x: 1, y: 1, z: 1, accent: 'mint' },
        { x: 2, y: 1, z: 1, accent: 'amber' },
        { x: 1, y: 1, z: 2, accent: 'violet' },
        { x: 0, y: 1, z: 2, accent: 'mint' },
        { x: 0, y: 2, z: 2, accent: 'amber' },
      ],
      [['z', -1], ['x', -1], ['y', 1]]
    );
  }

  // Age 9, Stage 67: 14-Voxel Sovereign Gem Architect Finale
  return build(
    'sp3d-9-67',
    [
      { x: 0, y: 0, z: 0, accent: 'amber' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 2, y: 0, z: 0, accent: 'mint' },
      { x: 0, y: 1, z: 0, accent: 'violet' },
      { x: 1, y: 1, z: 0, accent: 'cyan' },
      { x: 1, y: 2, z: 0, accent: 'amber' },
      { x: 2, y: 2, z: 0, accent: 'violet' },
      { x: 2, y: 0, z: 1, accent: 'amber' },
      { x: 2, y: 1, z: 1, accent: 'cyan' },
      { x: 1, y: 1, z: 1, accent: 'mint' },
      { x: 0, y: 0, z: 2, accent: 'mint' },
      { x: 0, y: 1, z: 2, accent: 'cyan' },
      { x: 1, y: 1, z: 2, accent: 'violet' },
      { x: 1, y: 2, z: 2, accent: 'amber' },
    ],
    [['y', 1], ['z', -1], ['x', 1]]
  );
}
