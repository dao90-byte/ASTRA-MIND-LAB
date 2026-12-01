import { AgeGroup } from './types';
import {
  ExtraMemoryStageNumber,
  ExtraSpatial3DStageNumber,
  getExtraMemoryMazeStage,
  getExtraSpatial3DStage,
} from './stages/memorySpatialStagesExtra';
import {
  AscensionMemoryStageNumber,
  AscensionSpatial3DStageNumber,
  getAscensionMemoryMazeStage,
  getAscensionSpatial3DStage,
} from './stages/memorySpatialStagesAscension';
import {
  CelestialMemoryStageNumber,
  CelestialSpatial3DStageNumber,
  getCelestialMemoryMazeStage,
  getCelestialSpatial3DStage,
} from './stages/memorySpatialStagesCelestial';

export interface MazeCoord {
  r: number;
  c: number;
}

export type MemoryStageNumber =
  | 3
  | 11
  | 16
  | 21
  | 26
  | 31
  | 36
  | ExtraMemoryStageNumber
  | AscensionMemoryStageNumber
  | CelestialMemoryStageNumber;

export interface MemoryMazeSpec {
  id: string;
  age: AgeGroup;
  stageNumber: MemoryStageNumber;
  rows: number;
  cols: number;
  observeMs: number;
  start: MazeCoord;
  goal: MazeCoord;
  safePath: MazeCoord[]; // Ordered constellation path from start to goal
  decoyCells?: MazeCoord[]; // Isolated distractor stars shown during observe phase
  waypoints?: MazeCoord[]; // Key harmonic crystal checkpoints along safePath
}

export interface Voxel {
  x: number;
  y: number;
  z: number;
  accent: 'cyan' | 'amber' | 'violet' | 'mint';
}

export type Axis3D = 'x' | 'y' | 'z';
export type Spatial3DStageNumber =
  | 7
  | 12
  | 17
  | 22
  | 27
  | 32
  | 37
  | ExtraSpatial3DStageNumber
  | AscensionSpatial3DStageNumber
  | CelestialSpatial3DStageNumber;

export interface Spatial3DSpec {
  id: string;
  age: AgeGroup;
  stageNumber: Spatial3DStageNumber;
  target: Voxel[];
  initial: Voxel[];
}

export function getMemoryMazeStage(
  age: AgeGroup,
  stageNumber: MemoryStageNumber = 3
): MemoryMazeSpec {
  if (stageNumber >= 101) {
    return getCelestialMemoryMazeStage(age, stageNumber as CelestialMemoryStageNumber);
  }
  if (stageNumber >= 71) {
    return getAscensionMemoryMazeStage(age, stageNumber as AscensionMemoryStageNumber);
  }
  if (stageNumber >= 41) {
    return getExtraMemoryMazeStage(age, stageNumber as ExtraMemoryStageNumber);
  }
  if (age === 7 && stageNumber === 3) {
    return {
      id: 'mem-7-3',
      age: 7,
      stageNumber: 3,
      rows: 4,
      cols: 4,
      observeMs: 3600,
      start: { r: 3, c: 0 },
      goal: { r: 0, c: 3 },
      safePath: [
        { r: 3, c: 0 },
        { r: 2, c: 0 },
        { r: 2, c: 1 },
        { r: 1, c: 1 },
        { r: 1, c: 2 },
        { r: 0, c: 2 },
        { r: 0, c: 3 },
      ],
    };
  }

  if (age === 7 && stageNumber === 11) {
    return {
      id: 'mem-7-11',
      age: 7,
      stageNumber: 11,
      rows: 4,
      cols: 4,
      observeMs: 4100,
      start: { r: 3, c: 3 },
      goal: { r: 2, c: 0 },
      safePath: [
        { r: 3, c: 3 },
        { r: 2, c: 3 },
        { r: 1, c: 3 },
        { r: 0, c: 3 },
        { r: 0, c: 2 },
        { r: 0, c: 1 },
        { r: 1, c: 1 },
        { r: 2, c: 1 },
        { r: 2, c: 0 },
      ],
      decoyCells: [
        { r: 2, c: 2 },
        { r: 0, c: 0 },
      ],
      waypoints: [
        { r: 0, c: 3 },
        { r: 2, c: 1 },
      ],
    };
  }

  if (age === 7 && stageNumber === 16) {
    return {
      id: 'mem-7-16',
      age: 7,
      stageNumber: 16,
      rows: 5,
      cols: 5,
      observeMs: 4500,
      start: { r: 4, c: 0 },
      goal: { r: 2, c: 4 },
      safePath: [
        { r: 4, c: 0 },
        { r: 3, c: 0 },
        { r: 2, c: 0 },
        { r: 1, c: 0 },
        { r: 0, c: 0 },
        { r: 0, c: 1 },
        { r: 0, c: 2 },
        { r: 1, c: 2 },
        { r: 2, c: 2 },
        { r: 2, c: 3 },
        { r: 2, c: 4 },
      ],
      decoyCells: [
        { r: 2, c: 1 },
        { r: 4, c: 2 },
        { r: 0, c: 4 },
      ],
      waypoints: [
        { r: 0, c: 0 },
        { r: 2, c: 2 },
      ],
    };
  }

  if (age === 9 && stageNumber === 3) {
    return {
      id: 'mem-9-3',
      age: 9,
      stageNumber: 3,
      rows: 5,
      cols: 5,
      observeMs: 4400,
      start: { r: 4, c: 0 },
      goal: { r: 0, c: 4 },
      safePath: [
        { r: 4, c: 0 },
        { r: 3, c: 0 },
        { r: 2, c: 0 },
        { r: 2, c: 1 },
        { r: 2, c: 2 },
        { r: 3, c: 2 },
        { r: 4, c: 2 },
        { r: 4, c: 3 },
        { r: 4, c: 4 },
        { r: 3, c: 4 },
        { r: 2, c: 4 },
        { r: 1, c: 4 },
        { r: 0, c: 4 },
      ],
    };
  }

  if (age === 9 && stageNumber === 11) {
    return {
      id: 'mem-9-11',
      age: 9,
      stageNumber: 11,
      rows: 5,
      cols: 5,
      observeMs: 4700,
      start: { r: 0, c: 0 },
      goal: { r: 4, c: 4 },
      safePath: [
        { r: 0, c: 0 },
        { r: 0, c: 1 },
        { r: 0, c: 2 },
        { r: 0, c: 3 },
        { r: 0, c: 4 },
        { r: 1, c: 4 },
        { r: 2, c: 4 },
        { r: 2, c: 3 },
        { r: 2, c: 2 },
        { r: 2, c: 1 },
        { r: 3, c: 1 },
        { r: 4, c: 1 },
        { r: 4, c: 2 },
        { r: 4, c: 3 },
        { r: 4, c: 4 },
      ],
      decoyCells: [
        { r: 1, c: 1 },
        { r: 1, c: 2 },
        { r: 3, c: 3 },
      ],
      waypoints: [
        { r: 0, c: 4 },
        { r: 2, c: 1 },
      ],
    };
  }

  if (age === 9 && stageNumber === 16) {
    // Age 9, Stage 16: 6x6 Deep-Space Serpentine Nebula + Decoys
    return {
      id: 'mem-9-16',
      age: 9,
      stageNumber: 16,
      rows: 6,
      cols: 6,
      observeMs: 5200,
      start: { r: 5, c: 0 },
      goal: { r: 5, c: 2 },
      safePath: [
        { r: 5, c: 0 },
        { r: 4, c: 0 },
        { r: 3, c: 0 },
        { r: 2, c: 0 },
        { r: 1, c: 0 },
        { r: 0, c: 0 },
        { r: 0, c: 1 },
        { r: 0, c: 2 },
        { r: 0, c: 3 },
        { r: 0, c: 4 },
        { r: 0, c: 5 },
        { r: 1, c: 5 },
        { r: 2, c: 5 },
        { r: 3, c: 5 },
        { r: 3, c: 4 },
        { r: 3, c: 3 },
        { r: 3, c: 2 },
        { r: 4, c: 2 },
        { r: 5, c: 2 },
      ],
      decoyCells: [
        { r: 2, c: 2 },
        { r: 2, c: 3 },
        { r: 4, c: 4 },
        { r: 5, c: 4 },
      ],
      waypoints: [
        { r: 0, c: 0 },
        { r: 0, c: 5 },
        { r: 3, c: 2 },
      ],
    };
  }

  if (age === 7 && stageNumber === 21) {
    // Age 7, Stage 21: Inward Center Spiral Constellation
    return {
      id: 'mem-7-21',
      age: 7,
      stageNumber: 21,
      rows: 5,
      cols: 5,
      observeMs: 4100,
      start: { r: 4, c: 0 },
      goal: { r: 2, c: 2 },
      safePath: [
        { r: 4, c: 0 },
        { r: 4, c: 1 },
        { r: 4, c: 2 },
        { r: 4, c: 3 },
        { r: 4, c: 4 },
        { r: 3, c: 4 },
        { r: 2, c: 4 },
        { r: 1, c: 4 },
        { r: 0, c: 4 },
        { r: 0, c: 3 },
        { r: 0, c: 2 },
        { r: 1, c: 2 },
        { r: 2, c: 2 },
      ],
      decoyCells: [
        { r: 2, c: 0 },
        { r: 0, c: 0 },
        { r: 3, c: 1 },
        { r: 2, c: 3 },
      ],
      waypoints: [
        { r: 4, c: 4 },
        { r: 0, c: 4 },
        { r: 0, c: 2 },
      ],
    };
  }

  if (age === 7 && stageNumber === 26) {
    // Age 7, Stage 26: 5x5 Twin-Wave S-Zigzag Constellation
    return {
      id: 'mem-7-26',
      age: 7,
      stageNumber: 26,
      rows: 5,
      cols: 5,
      observeMs: 3900,
      start: { r: 4, c: 0 },
      goal: { r: 0, c: 4 },
      safePath: [
        { r: 4, c: 0 },
        { r: 3, c: 0 },
        { r: 2, c: 0 },
        { r: 1, c: 0 },
        { r: 0, c: 0 },
        { r: 0, c: 1 },
        { r: 0, c: 2 },
        { r: 1, c: 2 },
        { r: 2, c: 2 },
        { r: 3, c: 2 },
        { r: 4, c: 2 },
        { r: 4, c: 3 },
        { r: 4, c: 4 },
        { r: 3, c: 4 },
        { r: 2, c: 4 },
        { r: 1, c: 4 },
        { r: 0, c: 4 },
      ],
      decoyCells: [
        { r: 2, c: 1 },
        { r: 4, c: 1 },
        { r: 0, c: 3 },
        { r: 2, c: 3 },
      ],
      waypoints: [
        { r: 0, c: 0 },
        { r: 2, c: 2 },
        { r: 4, c: 4 },
      ],
    };
  }

  if (age === 9 && stageNumber === 21) {
    // Age 9, Stage 21: 6x6 Grand Orbital Spiral to Core
    return {
      id: 'mem-9-21',
      age: 9,
      stageNumber: 21,
      rows: 6,
      cols: 6,
      observeMs: 4600,
      start: { r: 5, c: 2 },
      goal: { r: 2, c: 2 },
      safePath: [
        { r: 5, c: 2 },
        { r: 5, c: 3 },
        { r: 5, c: 4 },
        { r: 5, c: 5 },
        { r: 4, c: 5 },
        { r: 3, c: 5 },
        { r: 2, c: 5 },
        { r: 1, c: 5 },
        { r: 0, c: 5 },
        { r: 0, c: 4 },
        { r: 0, c: 3 },
        { r: 0, c: 2 },
        { r: 0, c: 1 },
        { r: 0, c: 0 },
        { r: 1, c: 0 },
        { r: 2, c: 0 },
        { r: 3, c: 0 },
        { r: 3, c: 1 },
        { r: 3, c: 2 },
        { r: 2, c: 2 },
      ],
      decoyCells: [
        { r: 4, c: 2 },
        { r: 1, c: 2 },
        { r: 2, c: 3 },
        { r: 4, c: 4 },
        { r: 1, c: 4 },
      ],
      waypoints: [
        { r: 5, c: 5 },
        { r: 0, c: 5 },
        { r: 0, c: 0 },
        { r: 3, c: 0 },
      ],
    };
  }

  if (age === 9 && stageNumber === 26) {
    // Age 9, Stage 26: 6x6 Grand Triple-Column Aurora Wave
    return {
      id: 'mem-9-26',
      age: 9,
      stageNumber: 26,
      rows: 6,
      cols: 6,
      observeMs: 4800,
      start: { r: 5, c: 0 },
      goal: { r: 0, c: 5 },
      safePath: [
        { r: 5, c: 0 },
        { r: 4, c: 0 },
        { r: 3, c: 0 },
        { r: 2, c: 0 },
        { r: 1, c: 0 },
        { r: 0, c: 0 },
        { r: 0, c: 1 },
        { r: 0, c: 2 },
        { r: 1, c: 2 },
        { r: 2, c: 2 },
        { r: 3, c: 2 },
        { r: 4, c: 2 },
        { r: 5, c: 2 },
        { r: 5, c: 3 },
        { r: 5, c: 4 },
        { r: 4, c: 4 },
        { r: 3, c: 4 },
        { r: 2, c: 4 },
        { r: 1, c: 4 },
        { r: 0, c: 4 },
        { r: 0, c: 5 },
      ],
      decoyCells: [
        { r: 2, c: 1 },
        { r: 5, c: 1 },
        { r: 0, c: 3 },
        { r: 3, c: 3 },
        { r: 2, c: 5 },
        { r: 5, c: 5 },
      ],
      waypoints: [
        { r: 0, c: 0 },
        { r: 5, c: 2 },
        { r: 5, c: 4 },
        { r: 0, c: 4 },
      ],
    };
  }

  if (age === 7 && stageNumber === 31) {
    // Age 7, Stage 31: 5x5 Clockwise Starlight Core Spiral
    return {
      id: 'mem-7-31',
      age: 7,
      stageNumber: 31,
      rows: 5,
      cols: 5,
      observeMs: 4200,
      start: { r: 0, c: 0 },
      goal: { r: 2, c: 2 },
      safePath: [
        { r: 0, c: 0 },
        { r: 0, c: 1 },
        { r: 0, c: 2 },
        { r: 0, c: 3 },
        { r: 0, c: 4 },
        { r: 1, c: 4 },
        { r: 2, c: 4 },
        { r: 3, c: 4 },
        { r: 4, c: 4 },
        { r: 4, c: 3 },
        { r: 4, c: 2 },
        { r: 4, c: 1 },
        { r: 4, c: 0 },
        { r: 3, c: 0 },
        { r: 2, c: 0 },
        { r: 2, c: 1 },
        { r: 2, c: 2 },
      ],
      decoyCells: [
        { r: 1, c: 1 },
        { r: 1, c: 3 },
        { r: 3, c: 1 },
        { r: 3, c: 3 },
      ],
      waypoints: [
        { r: 0, c: 4 },
        { r: 4, c: 4 },
        { r: 4, c: 0 },
      ],
    };
  }

  if (age === 7 && stageNumber === 36) {
    // Age 7, Stage 36: 5x5 Horizontal Cosmic Loom Ribbon
    return {
      id: 'mem-7-36',
      age: 7,
      stageNumber: 36,
      rows: 5,
      cols: 5,
      observeMs: 3800,
      start: { r: 0, c: 0 },
      goal: { r: 4, c: 4 },
      safePath: [
        { r: 0, c: 0 },
        { r: 0, c: 1 },
        { r: 0, c: 2 },
        { r: 0, c: 3 },
        { r: 0, c: 4 },
        { r: 1, c: 4 },
        { r: 2, c: 4 },
        { r: 2, c: 3 },
        { r: 2, c: 2 },
        { r: 2, c: 1 },
        { r: 2, c: 0 },
        { r: 3, c: 0 },
        { r: 4, c: 0 },
        { r: 4, c: 1 },
        { r: 4, c: 2 },
        { r: 4, c: 3 },
        { r: 4, c: 4 },
      ],
      decoyCells: [
        { r: 1, c: 0 },
        { r: 1, c: 2 },
        { r: 3, c: 2 },
        { r: 3, c: 4 },
      ],
      waypoints: [
        { r: 0, c: 4 },
        { r: 2, c: 0 },
        { r: 4, c: 2 },
      ],
    };
  }

  if (age === 9 && stageNumber === 31) {
    // Age 9, Stage 31: 6x6 Counter-Clockwise Double Spiral
    return {
      id: 'mem-9-31',
      age: 9,
      stageNumber: 31,
      rows: 6,
      cols: 6,
      observeMs: 5000,
      start: { r: 0, c: 5 },
      goal: { r: 3, c: 2 },
      safePath: [
        { r: 0, c: 5 },
        { r: 0, c: 4 },
        { r: 0, c: 3 },
        { r: 0, c: 2 },
        { r: 0, c: 1 },
        { r: 0, c: 0 },
        { r: 1, c: 0 },
        { r: 2, c: 0 },
        { r: 3, c: 0 },
        { r: 4, c: 0 },
        { r: 5, c: 0 },
        { r: 5, c: 1 },
        { r: 5, c: 2 },
        { r: 5, c: 3 },
        { r: 5, c: 4 },
        { r: 5, c: 5 },
        { r: 4, c: 5 },
        { r: 3, c: 5 },
        { r: 2, c: 5 },
        { r: 2, c: 4 },
        { r: 2, c: 3 },
        { r: 2, c: 2 },
        { r: 3, c: 2 },
      ],
      decoyCells: [
        { r: 1, c: 2 },
        { r: 1, c: 4 },
        { r: 3, c: 4 },
        { r: 4, c: 2 },
        { r: 4, c: 3 },
      ],
      waypoints: [
        { r: 0, c: 0 },
        { r: 5, c: 0 },
        { r: 5, c: 5 },
        { r: 2, c: 2 },
      ],
    };
  }

  // Age 9, Stage 36: 6x6 Cosmic Loom Interwoven Wave
  return {
    id: 'mem-9-36',
    age: 9,
    stageNumber: 36,
    rows: 6,
    cols: 6,
    observeMs: 4700,
    start: { r: 0, c: 0 },
    goal: { r: 5, c: 5 },
    safePath: [
      { r: 0, c: 0 },
      { r: 0, c: 1 },
      { r: 0, c: 2 },
      { r: 0, c: 3 },
      { r: 0, c: 4 },
      { r: 0, c: 5 },
      { r: 1, c: 5 },
      { r: 2, c: 5 },
      { r: 2, c: 4 },
      { r: 2, c: 3 },
      { r: 2, c: 2 },
      { r: 2, c: 1 },
      { r: 2, c: 0 },
      { r: 3, c: 0 },
      { r: 4, c: 0 },
      { r: 4, c: 1 },
      { r: 4, c: 2 },
      { r: 4, c: 3 },
      { r: 4, c: 4 },
      { r: 4, c: 5 },
      { r: 5, c: 5 },
    ],
    decoyCells: [
      { r: 1, c: 1 },
      { r: 1, c: 3 },
      { r: 3, c: 2 },
      { r: 3, c: 4 },
      { r: 5, c: 1 },
      { r: 5, c: 3 },
    ],
    waypoints: [
      { r: 0, c: 5 },
      { r: 2, c: 0 },
      { r: 4, c: 4 },
    ],
  };
}

export function isAdjacentCoord(a: MazeCoord, b: MazeCoord): boolean {
  return Math.abs(a.r - b.r) + Math.abs(a.c - b.c) === 1;
}

export function isSafeMazeCell(spec: MemoryMazeSpec, coord: MazeCoord): boolean {
  return spec.safePath.some((p) => p.r === coord.r && p.c === coord.c);
}

export function stepMemoryMaze(
  spec: MemoryMazeSpec,
  tracedPath: MazeCoord[],
  next: MazeCoord
): { ok: boolean; won: boolean; hitVoid: boolean; nextPath: MazeCoord[] } {
  const head = tracedPath[tracedPath.length - 1];
  if (!head || !isAdjacentCoord(head, next)) {
    return { ok: false, won: false, hitVoid: false, nextPath: tracedPath };
  }

  // Allow stepping back onto the previous star in tracedPath
  if (
    tracedPath.length >= 2 &&
    tracedPath[tracedPath.length - 2].r === next.r &&
    tracedPath[tracedPath.length - 2].c === next.c
  ) {
    return {
      ok: true,
      won: false,
      hitVoid: false,
      nextPath: tracedPath.slice(0, -1),
    };
  }

  // Disallow revisiting an already lit star
  if (tracedPath.some((p) => p.r === next.r && p.c === next.c)) {
    return { ok: false, won: false, hitVoid: false, nextPath: tracedPath };
  }

  if (!isSafeMazeCell(spec, next)) {
    return { ok: false, won: false, hitVoid: true, nextPath: tracedPath };
  }

  const nextPath = [...tracedPath, next];
  const won = next.r === spec.goal.r && next.c === spec.goal.c;
  return { ok: true, won, hitVoid: false, nextPath };
}

export function rotateVoxel(v: Voxel, axis: Axis3D, dir: 1 | -1): Voxel {
  const { x, y, z, accent } = v;
  if (axis === 'x') {
    return dir === 1 ? { x, y: -z, z: y, accent } : { x, y: z, z: -y, accent };
  }
  if (axis === 'y') {
    return dir === 1 ? { x: z, y, z: -x, accent } : { x: -z, y, z: x, accent };
  }
  return dir === 1 ? { x: -y, y: x, z, accent } : { x: y, y: -x, z, accent };
}

export function rotateVoxels(voxels: Voxel[], axis: Axis3D, dir: 1 | -1): Voxel[] {
  return normalizeVoxels(voxels.map((v) => rotateVoxel(v, axis, dir)));
}

export function normalizeVoxels(voxels: Voxel[]): Voxel[] {
  if (voxels.length === 0) return [];
  let minX = Infinity;
  let minY = Infinity;
  let minZ = Infinity;
  for (const v of voxels) {
    if (v.x < minX) minX = v.x;
    if (v.y < minY) minY = v.y;
    if (v.z < minZ) minZ = v.z;
  }
  return voxels
    .map((v) => ({
      x: v.x - minX,
      y: v.y - minY,
      z: v.z - minZ,
      accent: v.accent,
    }))
    .sort((a, b) => a.x - b.x || a.y - b.y || a.z - b.z);
}

export function voxelsMatch(a: Voxel[], b: Voxel[]): boolean {
  const na = normalizeVoxels(a);
  const nb = normalizeVoxels(b);
  if (na.length !== nb.length) return false;
  for (let i = 0; i < na.length; i++) {
    if (
      na[i].x !== nb[i].x ||
      na[i].y !== nb[i].y ||
      na[i].z !== nb[i].z ||
      na[i].accent !== nb[i].accent
    ) {
      return false;
    }
  }
  return true;
}

export function getSpatial3DStage(
  age: AgeGroup,
  stageNumber: Spatial3DStageNumber = 7
): Spatial3DSpec {
  if (stageNumber >= 102) {
    return getCelestialSpatial3DStage(age, stageNumber as CelestialSpatial3DStageNumber);
  }
  if (stageNumber >= 72) {
    return getAscensionSpatial3DStage(age, stageNumber as AscensionSpatial3DStageNumber);
  }
  if (stageNumber >= 42) {
    return getExtraSpatial3DStage(age, stageNumber as ExtraSpatial3DStageNumber);
  }
  if (age === 7 && stageNumber === 7) {
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 1, z: 0, accent: 'cyan' },
      { x: 1, y: 1, z: 1, accent: 'amber' },
    ]);
    let initial = rotateVoxels(target, 'y', 1);
    initial = rotateVoxels(initial, 'x', 1);
    return {
      id: 'sp3d-7-7',
      age: 7,
      stageNumber: 7,
      target,
      initial,
    };
  }

  if (age === 7 && stageNumber === 12) {
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'violet' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 2, y: 0, z: 0, accent: 'cyan' },
      { x: 2, y: 1, z: 0, accent: 'amber' },
      { x: 0, y: 0, z: 1, accent: 'cyan' },
    ]);
    let initial = rotateVoxels(target, 'z', 1);
    initial = rotateVoxels(initial, 'y', 1);
    return {
      id: 'sp3d-7-12',
      age: 7,
      stageNumber: 12,
      target,
      initial,
    };
  }

  if (age === 7 && stageNumber === 17) {
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 0, z: 0, accent: 'mint' },
      { x: 1, y: 1, z: 0, accent: 'cyan' },
      { x: 1, y: 2, z: 0, accent: 'amber' },
      { x: 1, y: 0, z: 1, accent: 'cyan' },
      { x: 2, y: 0, z: 1, accent: 'violet' },
    ]);
    let initial = rotateVoxels(target, 'x', 1);
    initial = rotateVoxels(initial, 'z', -1);
    return {
      id: 'sp3d-7-17',
      age: 7,
      stageNumber: 17,
      target,
      initial,
    };
  }

  if (age === 9 && stageNumber === 7) {
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 1, z: 0, accent: 'cyan' },
      { x: 1, y: 1, z: 1, accent: 'amber' },
      { x: 0, y: 0, z: 1, accent: 'cyan' },
      { x: 0, y: 1, z: 1, accent: 'violet' },
    ]);
    let initial = rotateVoxels(target, 'x', 1);
    initial = rotateVoxels(initial, 'y', 1);
    initial = rotateVoxels(initial, 'z', 1);
    return {
      id: 'sp3d-9-7',
      age: 9,
      stageNumber: 7,
      target,
      initial,
    };
  }

  if (age === 9 && stageNumber === 12) {
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'amber' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 1, z: 0, accent: 'cyan' },
      { x: 1, y: 1, z: 1, accent: 'mint' },
      { x: 1, y: 2, z: 1, accent: 'cyan' },
      { x: 2, y: 2, z: 1, accent: 'violet' },
      { x: 0, y: 1, z: 0, accent: 'cyan' },
    ]);
    let initial = rotateVoxels(target, 'y', 1);
    initial = rotateVoxels(initial, 'x', -1);
    initial = rotateVoxels(initial, 'z', 1);
    return {
      id: 'sp3d-9-12',
      age: 9,
      stageNumber: 12,
      target,
      initial,
    };
  }

  if (age === 9 && stageNumber === 17) {
    // Age 9, Stage 17: 8-Voxel Quad-Jewel Astral Crown
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'violet' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 2, y: 0, z: 0, accent: 'amber' },
      { x: 1, y: 1, z: 0, accent: 'cyan' },
      { x: 1, y: 2, z: 0, accent: 'mint' },
      { x: 0, y: 1, z: 1, accent: 'cyan' },
      { x: 1, y: 1, z: 1, accent: 'cyan' },
      { x: 2, y: 1, z: 1, accent: 'violet' },
    ]);
    let initial = rotateVoxels(target, 'z', 1);
    initial = rotateVoxels(initial, 'x', 1);
    initial = rotateVoxels(initial, 'y', -1);
    return {
      id: 'sp3d-9-17',
      age: 9,
      stageNumber: 17,
      target,
      initial,
    };
  }

  if (age === 7 && stageNumber === 22) {
    // Age 7, Stage 22: 7-Voxel 4-Color Stair Spire
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 0, z: 0, accent: 'mint' },
      { x: 1, y: 1, z: 0, accent: 'cyan' },
      { x: 2, y: 1, z: 0, accent: 'amber' },
      { x: 2, y: 2, z: 0, accent: 'violet' },
      { x: 0, y: 0, z: 1, accent: 'amber' },
      { x: 0, y: 1, z: 1, accent: 'cyan' },
    ]);
    let initial = rotateVoxels(target, 'y', 1);
    initial = rotateVoxels(initial, 'x', -1);
    initial = rotateVoxels(initial, 'z', 1);
    return {
      id: 'sp3d-7-22',
      age: 7,
      stageNumber: 22,
      target,
      initial,
    };
  }

  if (age === 7 && stageNumber === 27) {
    // Age 7, Stage 27: 8-Voxel Celestial Archway
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'violet' },
      { x: 0, y: 1, z: 0, accent: 'cyan' },
      { x: 0, y: 2, z: 0, accent: 'mint' },
      { x: 1, y: 2, z: 0, accent: 'cyan' },
      { x: 2, y: 2, z: 0, accent: 'amber' },
      { x: 2, y: 1, z: 0, accent: 'cyan' },
      { x: 2, y: 0, z: 1, accent: 'mint' },
      { x: 0, y: 0, z: 1, accent: 'amber' },
    ]);
    let initial = rotateVoxels(target, 'z', 1);
    initial = rotateVoxels(initial, 'y', -1);
    initial = rotateVoxels(initial, 'x', 1);
    return {
      id: 'sp3d-7-27',
      age: 7,
      stageNumber: 27,
      target,
      initial,
    };
  }

  if (age === 9 && stageNumber === 22) {
    // Age 9, Stage 22: 9-Voxel Spiral Helix Spire
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 0, z: 0, accent: 'mint' },
      { x: 1, y: 0, z: 1, accent: 'cyan' },
      { x: 1, y: 1, z: 1, accent: 'amber' },
      { x: 2, y: 1, z: 1, accent: 'cyan' },
      { x: 2, y: 2, z: 1, accent: 'violet' },
      { x: 2, y: 2, z: 2, accent: 'mint' },
      { x: 0, y: 1, z: 0, accent: 'amber' },
      { x: 0, y: 2, z: 0, accent: 'violet' },
    ]);
    let initial = rotateVoxels(target, 'x', 1);
    initial = rotateVoxels(initial, 'y', 1);
    initial = rotateVoxels(initial, 'z', -1);
    return {
      id: 'sp3d-9-22',
      age: 9,
      stageNumber: 22,
      target,
      initial,
    };
  }

  if (age === 9 && stageNumber === 27) {
    // Age 9, Stage 27: 10-Voxel Grand Sovereign Crystal Matrix
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'amber' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 2, y: 0, z: 0, accent: 'mint' },
      { x: 1, y: 1, z: 0, accent: 'cyan' },
      { x: 1, y: 2, z: 0, accent: 'violet' },
      { x: 2, y: 2, z: 0, accent: 'amber' },
      { x: 0, y: 0, z: 1, accent: 'violet' },
      { x: 0, y: 1, z: 1, accent: 'cyan' },
      { x: 1, y: 1, z: 1, accent: 'mint' },
      { x: 1, y: 1, z: 2, accent: 'amber' },
    ]);
    let initial = rotateVoxels(target, 'y', 1);
    initial = rotateVoxels(initial, 'z', 1);
    initial = rotateVoxels(initial, 'x', -1);
    return {
      id: 'sp3d-9-27',
      age: 9,
      stageNumber: 27,
      target,
      initial,
    };
  }

  if (age === 7 && stageNumber === 32) {
    // Age 7, Stage 32: 8-Voxel Octahedral Winged Cradle
    const target: Voxel[] = normalizeVoxels([
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 0, y: 1, z: 0, accent: 'amber' },
      { x: 1, y: 1, z: 0, accent: 'mint' },
      { x: 2, y: 1, z: 0, accent: 'violet' },
      { x: 1, y: 2, z: 0, accent: 'cyan' },
      { x: 1, y: 1, z: 1, accent: 'amber' },
      { x: 2, y: 1, z: 1, accent: 'cyan' },
      { x: 0, y: 0, z: 1, accent: 'mint' },
    ]);
    let initial = rotateVoxels(target, 'x', 1);
    initial = rotateVoxels(initial, 'z', 1);
    initial = rotateVoxels(initial, 'y', -1);
    return {
      id: 'sp3d-7-32',
      age: 7,
      stageNumber: 32,
      target,
      initial,
    };
  }

  if (age === 7 && stageNumber === 37) {
    // Age 7, Stage 37: 8-Voxel Twin-Cantilever Prism Tower
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'mint' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 1, z: 0, accent: 'cyan' },
      { x: 1, y: 2, z: 0, accent: 'amber' },
      { x: 2, y: 2, z: 0, accent: 'violet' },
      { x: 1, y: 0, z: 1, accent: 'violet' },
      { x: 1, y: 1, z: 1, accent: 'mint' },
      { x: 0, y: 2, z: 1, accent: 'amber' },
    ]);
    let initial = rotateVoxels(target, 'y', -1);
    initial = rotateVoxels(initial, 'x', 1);
    initial = rotateVoxels(initial, 'z', 1);
    return {
      id: 'sp3d-7-37',
      age: 7,
      stageNumber: 37,
      target,
      initial,
    };
  }

  if (age === 9 && stageNumber === 32) {
    // Age 9, Stage 32: 9-Voxel Asymmetric Crystal Satellite
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 1, z: 0, accent: 'violet' },
      { x: 1, y: 1, z: 0, accent: 'cyan' },
      { x: 2, y: 1, z: 0, accent: 'amber' },
      { x: 1, y: 0, z: 0, accent: 'mint' },
      { x: 1, y: 2, z: 0, accent: 'cyan' },
      { x: 1, y: 2, z: 1, accent: 'amber' },
      { x: 0, y: 1, z: 1, accent: 'cyan' },
      { x: 2, y: 0, z: 1, accent: 'violet' },
      { x: 1, y: 1, z: 2, accent: 'mint' },
    ]);
    let initial = rotateVoxels(target, 'z', -1);
    initial = rotateVoxels(initial, 'y', 1);
    initial = rotateVoxels(initial, 'x', 1);
    return {
      id: 'sp3d-9-32',
      age: 9,
      stageNumber: 32,
      target,
      initial,
    };
  }

  // Age 9, Stage 37: 11-Voxel Grand Galactic Monolith Spire
  const target: Voxel[] = normalizeVoxels([
    { x: 0, y: 0, z: 0, accent: 'cyan' },
    { x: 1, y: 0, z: 0, accent: 'mint' },
    { x: 2, y: 0, z: 0, accent: 'amber' },
    { x: 0, y: 1, z: 0, accent: 'violet' },
    { x: 1, y: 1, z: 0, accent: 'cyan' },
    { x: 1, y: 2, z: 0, accent: 'amber' },
    { x: 2, y: 2, z: 0, accent: 'mint' },
    { x: 1, y: 0, z: 1, accent: 'violet' },
    { x: 1, y: 1, z: 1, accent: 'cyan' },
    { x: 2, y: 1, z: 1, accent: 'amber' },
    { x: 0, y: 2, z: 2, accent: 'violet' },
  ]);
  let initial = rotateVoxels(target, 'x', -1);
  initial = rotateVoxels(initial, 'z', 1);
  initial = rotateVoxels(initial, 'y', 1);
  return {
    id: 'sp3d-9-37',
    age: 9,
    stageNumber: 37,
    target,
    initial,
  };
}
