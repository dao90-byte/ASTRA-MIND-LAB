import { AgeGroup } from '../types';
import {
  MemoryMazeSpec,
  Spatial3DSpec,
  Voxel,
  normalizeVoxels,
  rotateVoxels,
} from '../memorySpatial';

export type CelestialMemoryStageNumber = 101 | 106 | 111 | 116 | 121 | 126;
export type CelestialSpatial3DStageNumber = 102 | 107 | 112 | 117 | 122 | 127;

export function getCelestialMemoryMazeStage(
  age: AgeGroup,
  stageNumber: CelestialMemoryStageNumber
): MemoryMazeSpec {
  // =========================================================================
  // AGE 7 CELESTIAL MEMORY MAZES (101, 106, 111, 116, 121, 126)
  // Strictly induced paths (no non-consecutive orthogonal adjacencies)
  // =========================================================================
  if (age === 7 && stageNumber === 101) {
    // Age 7, Stage 101: 7x7 Astral Knot — Counter-Clockwise 7x7 Spiral (31 cells)
    return {
      id: 'mem-7-101',
      age: 7,
      stageNumber: 101,
      rows: 7,
      cols: 7,
      observeMs: 4800,
      start: { r: 6, c: 0 },
      goal: { r: 2, c: 4 },
      safePath: [
        { r: 6, c: 0 }, { r: 6, c: 1 }, { r: 6, c: 2 }, { r: 6, c: 3 }, { r: 6, c: 4 }, { r: 6, c: 5 }, { r: 6, c: 6 },
        { r: 5, c: 6 }, { r: 4, c: 6 }, { r: 3, c: 6 }, { r: 2, c: 6 }, { r: 1, c: 6 }, { r: 0, c: 6 },
        { r: 0, c: 5 }, { r: 0, c: 4 }, { r: 0, c: 3 }, { r: 0, c: 2 }, { r: 0, c: 1 }, { r: 0, c: 0 },
        { r: 1, c: 0 }, { r: 2, c: 0 }, { r: 3, c: 0 }, { r: 4, c: 0 },
        { r: 4, c: 1 }, { r: 4, c: 2 }, { r: 4, c: 3 }, { r: 4, c: 4 },
        { r: 3, c: 4 }, { r: 2, c: 4 },
      ],
      decoyCells: [
        { r: 5, c: 2 }, { r: 5, c: 4 }, { r: 1, c: 2 }, { r: 1, c: 4 },
        { r: 2, c: 2 }, { r: 3, c: 2 }, { r: 3, c: 5 },
      ],
      waypoints: [
        { r: 6, c: 6 }, { r: 0, c: 6 }, { r: 0, c: 0 }, { r: 4, c: 4 },
      ],
    };
  }

  if (age === 7 && stageNumber === 106) {
    // Age 7, Stage 106: 7x7 Void Thread — Inverted 4-Row Horizontal Loom (31 cells)
    return {
      id: 'mem-7-106',
      age: 7,
      stageNumber: 106,
      rows: 7,
      cols: 7,
      observeMs: 4700,
      start: { r: 6, c: 0 },
      goal: { r: 0, c: 0 },
      safePath: [
        { r: 6, c: 0 }, { r: 6, c: 1 }, { r: 6, c: 2 }, { r: 6, c: 3 }, { r: 6, c: 4 }, { r: 6, c: 5 }, { r: 6, c: 6 },
        { r: 5, c: 6 },
        { r: 4, c: 6 }, { r: 4, c: 5 }, { r: 4, c: 4 }, { r: 4, c: 3 }, { r: 4, c: 2 }, { r: 4, c: 1 }, { r: 4, c: 0 },
        { r: 3, c: 0 },
        { r: 2, c: 0 }, { r: 2, c: 1 }, { r: 2, c: 2 }, { r: 2, c: 3 }, { r: 2, c: 4 }, { r: 2, c: 5 }, { r: 2, c: 6 },
        { r: 1, c: 6 },
        { r: 0, c: 6 }, { r: 0, c: 5 }, { r: 0, c: 4 }, { r: 0, c: 3 }, { r: 0, c: 2 }, { r: 0, c: 1 }, { r: 0, c: 0 },
      ],
      decoyCells: [
        { r: 5, c: 1 }, { r: 5, c: 3 }, { r: 5, c: 5 }, { r: 3, c: 2 },
        { r: 3, c: 4 }, { r: 3, c: 6 }, { r: 1, c: 1 }, { r: 1, c: 4 },
      ],
      waypoints: [
        { r: 6, c: 6 }, { r: 4, c: 0 }, { r: 2, c: 6 }, { r: 0, c: 6 },
      ],
    };
  }

  if (age === 7 && stageNumber === 111) {
    // Age 7, Stage 111: 8x8 Nebula Lattice — First 8x8 Age 7 Memory Spiral (37 cells)
    return {
      id: 'mem-7-111',
      age: 7,
      stageNumber: 111,
      rows: 8,
      cols: 8,
      observeMs: 5600,
      start: { r: 0, c: 0 },
      goal: { r: 4, c: 2 },
      safePath: [
        { r: 0, c: 0 }, { r: 0, c: 1 }, { r: 0, c: 2 }, { r: 0, c: 3 }, { r: 0, c: 4 }, { r: 0, c: 5 }, { r: 0, c: 6 }, { r: 0, c: 7 },
        { r: 1, c: 7 }, { r: 2, c: 7 }, { r: 3, c: 7 }, { r: 4, c: 7 }, { r: 5, c: 7 }, { r: 6, c: 7 }, { r: 7, c: 7 },
        { r: 7, c: 6 }, { r: 7, c: 5 }, { r: 7, c: 4 }, { r: 7, c: 3 }, { r: 7, c: 2 }, { r: 7, c: 1 }, { r: 7, c: 0 },
        { r: 6, c: 0 }, { r: 5, c: 0 }, { r: 4, c: 0 }, { r: 3, c: 0 }, { r: 2, c: 0 },
        { r: 2, c: 1 }, { r: 2, c: 2 }, { r: 2, c: 3 }, { r: 2, c: 4 }, { r: 2, c: 5 },
        { r: 3, c: 5 }, { r: 4, c: 5 }, { r: 5, c: 5 },
        { r: 5, c: 4 }, { r: 5, c: 3 }, { r: 5, c: 2 },
        { r: 4, c: 2 },
      ],
      decoyCells: [
        { r: 1, c: 1 }, { r: 1, c: 3 }, { r: 1, c: 5 }, { r: 3, c: 2 },
        { r: 3, c: 4 }, { r: 6, c: 2 }, { r: 6, c: 5 }, { r: 4, c: 6 },
      ],
      waypoints: [
        { r: 0, c: 7 }, { r: 7, c: 7 }, { r: 7, c: 0 }, { r: 2, c: 5 }, { r: 5, c: 2 },
      ],
    };
  }

  if (age === 7 && stageNumber === 116) {
    // Age 7, Stage 116: 8x8 Star Spiral — 8x8 Horizontal Loom (35 cells)
    return {
      id: 'mem-7-116',
      age: 7,
      stageNumber: 116,
      rows: 8,
      cols: 8,
      observeMs: 5400,
      start: { r: 0, c: 0 },
      goal: { r: 6, c: 0 },
      safePath: [
        { r: 0, c: 0 }, { r: 0, c: 1 }, { r: 0, c: 2 }, { r: 0, c: 3 }, { r: 0, c: 4 }, { r: 0, c: 5 }, { r: 0, c: 6 }, { r: 0, c: 7 },
        { r: 1, c: 7 },
        { r: 2, c: 7 }, { r: 2, c: 6 }, { r: 2, c: 5 }, { r: 2, c: 4 }, { r: 2, c: 3 }, { r: 2, c: 2 }, { r: 2, c: 1 }, { r: 2, c: 0 },
        { r: 3, c: 0 },
        { r: 4, c: 0 }, { r: 4, c: 1 }, { r: 4, c: 2 }, { r: 4, c: 3 }, { r: 4, c: 4 }, { r: 4, c: 5 }, { r: 4, c: 6 }, { r: 4, c: 7 },
        { r: 5, c: 7 },
        { r: 6, c: 7 }, { r: 6, c: 6 }, { r: 6, c: 5 }, { r: 6, c: 4 }, { r: 6, c: 3 }, { r: 6, c: 2 }, { r: 6, c: 1 }, { r: 6, c: 0 },
      ],
      decoyCells: [
        { r: 1, c: 1 }, { r: 1, c: 4 }, { r: 3, c: 2 }, { r: 3, c: 5 },
        { r: 5, c: 1 }, { r: 5, c: 4 }, { r: 7, c: 2 }, { r: 7, c: 5 }, { r: 7, c: 7 },
      ],
      waypoints: [
        { r: 0, c: 7 }, { r: 2, c: 0 }, { r: 4, c: 7 }, { r: 6, c: 7 },
      ],
    };
  }

  if (age === 7 && stageNumber === 121) {
    // Age 7, Stage 121: 8x8 Cosmic Braid — 8x8 Vertical Loom (35 cells)
    return {
      id: 'mem-7-121',
      age: 7,
      stageNumber: 121,
      rows: 8,
      cols: 8,
      observeMs: 5200,
      start: { r: 7, c: 7 },
      goal: { r: 7, c: 1 },
      safePath: [
        { r: 7, c: 7 }, { r: 6, c: 7 }, { r: 5, c: 7 }, { r: 4, c: 7 }, { r: 3, c: 7 }, { r: 2, c: 7 }, { r: 1, c: 7 }, { r: 0, c: 7 },
        { r: 0, c: 6 },
        { r: 0, c: 5 }, { r: 1, c: 5 }, { r: 2, c: 5 }, { r: 3, c: 5 }, { r: 4, c: 5 }, { r: 5, c: 5 }, { r: 6, c: 5 }, { r: 7, c: 5 },
        { r: 7, c: 4 },
        { r: 7, c: 3 }, { r: 6, c: 3 }, { r: 5, c: 3 }, { r: 4, c: 3 }, { r: 3, c: 3 }, { r: 2, c: 3 }, { r: 1, c: 3 }, { r: 0, c: 3 },
        { r: 0, c: 2 },
        { r: 0, c: 1 }, { r: 1, c: 1 }, { r: 2, c: 1 }, { r: 3, c: 1 }, { r: 4, c: 1 }, { r: 5, c: 1 }, { r: 6, c: 1 }, { r: 7, c: 1 },
      ],
      decoyCells: [
        { r: 2, c: 6 }, { r: 5, c: 6 }, { r: 1, c: 4 }, { r: 4, c: 4 },
        { r: 3, c: 2 }, { r: 6, c: 2 }, { r: 1, c: 0 }, { r: 4, c: 0 }, { r: 7, c: 0 },
      ],
      waypoints: [
        { r: 0, c: 7 }, { r: 7, c: 5 }, { r: 0, c: 3 }, { r: 0, c: 1 },
      ],
    };
  }

  if (age === 7 && stageNumber === 126) {
    // Age 7, Stage 126: 8x8 Infinity Loom — Counter-Clockwise Full 8x8 Spiral (40 cells)
    return {
      id: 'mem-7-126',
      age: 7,
      stageNumber: 126,
      rows: 8,
      cols: 8,
      observeMs: 5400,
      start: { r: 7, c: 0 },
      goal: { r: 3, c: 2 },
      safePath: [
        { r: 7, c: 0 }, { r: 7, c: 1 }, { r: 7, c: 2 }, { r: 7, c: 3 }, { r: 7, c: 4 }, { r: 7, c: 5 }, { r: 7, c: 6 }, { r: 7, c: 7 },
        { r: 6, c: 7 }, { r: 5, c: 7 }, { r: 4, c: 7 }, { r: 3, c: 7 }, { r: 2, c: 7 }, { r: 1, c: 7 }, { r: 0, c: 7 },
        { r: 0, c: 6 }, { r: 0, c: 5 }, { r: 0, c: 4 }, { r: 0, c: 3 }, { r: 0, c: 2 }, { r: 0, c: 1 }, { r: 0, c: 0 },
        { r: 1, c: 0 }, { r: 2, c: 0 }, { r: 3, c: 0 }, { r: 4, c: 0 }, { r: 5, c: 0 },
        { r: 5, c: 1 }, { r: 5, c: 2 }, { r: 5, c: 3 }, { r: 5, c: 4 }, { r: 5, c: 5 },
        { r: 4, c: 5 }, { r: 3, c: 5 }, { r: 2, c: 5 },
        { r: 2, c: 4 }, { r: 2, c: 3 }, { r: 2, c: 2 },
        { r: 3, c: 2 },
      ],
      decoyCells: [
        { r: 6, c: 1 }, { r: 6, c: 3 }, { r: 6, c: 5 }, { r: 1, c: 2 },
        { r: 1, c: 4 }, { r: 1, c: 6 }, { r: 4, c: 2 }, { r: 4, c: 4 }, { r: 3, c: 6 },
      ],
      waypoints: [
        { r: 7, c: 7 }, { r: 0, c: 7 }, { r: 0, c: 0 }, { r: 5, c: 5 }, { r: 2, c: 2 },
      ],
    };
  }

  // =========================================================================
  // AGE 9 CELESTIAL MEMORY MAZES (101, 106, 111, 116, 121, 126 — ALL 8x8!)
  // =========================================================================
  if (age === 9 && stageNumber === 101) {
    // Age 9, Stage 101: 8x8 Astral Knot — Deep 8x8 Spiral (40 cells, tight 5.1s observe)
    return {
      id: 'mem-9-101',
      age: 9,
      stageNumber: 101,
      rows: 8,
      cols: 8,
      observeMs: 5100,
      start: { r: 0, c: 7 },
      goal: { r: 4, c: 5 },
      safePath: [
        { r: 0, c: 7 }, { r: 0, c: 6 }, { r: 0, c: 5 }, { r: 0, c: 4 }, { r: 0, c: 3 }, { r: 0, c: 2 }, { r: 0, c: 1 }, { r: 0, c: 0 },
        { r: 1, c: 0 }, { r: 2, c: 0 }, { r: 3, c: 0 }, { r: 4, c: 0 }, { r: 5, c: 0 }, { r: 6, c: 0 }, { r: 7, c: 0 },
        { r: 7, c: 1 }, { r: 7, c: 2 }, { r: 7, c: 3 }, { r: 7, c: 4 }, { r: 7, c: 5 }, { r: 7, c: 6 }, { r: 7, c: 7 },
        { r: 6, c: 7 }, { r: 5, c: 7 }, { r: 4, c: 7 }, { r: 3, c: 7 }, { r: 2, c: 7 },
        { r: 2, c: 6 }, { r: 2, c: 5 }, { r: 2, c: 4 }, { r: 2, c: 3 }, { r: 2, c: 2 },
        { r: 3, c: 2 }, { r: 4, c: 2 }, { r: 5, c: 2 },
        { r: 5, c: 3 }, { r: 5, c: 4 }, { r: 5, c: 5 },
        { r: 4, c: 5 },
      ],
      decoyCells: [
        { r: 1, c: 2 }, { r: 1, c: 4 }, { r: 1, c: 6 }, { r: 3, c: 4 },
        { r: 3, c: 6 }, { r: 6, c: 2 }, { r: 6, c: 4 }, { r: 6, c: 6 }, { r: 4, c: 1 },
      ],
      waypoints: [
        { r: 0, c: 0 }, { r: 7, c: 0 }, { r: 7, c: 7 }, { r: 2, c: 2 }, { r: 5, c: 5 },
      ],
    };
  }

  if (age === 9 && stageNumber === 106) {
    // Age 9, Stage 106: 8x8 Void Thread — Inverted 8x8 Horizontal Loom (35 cells, 4.9s)
    return {
      id: 'mem-9-106',
      age: 9,
      stageNumber: 106,
      rows: 8,
      cols: 8,
      observeMs: 4900,
      start: { r: 7, c: 7 },
      goal: { r: 1, c: 7 },
      safePath: [
        { r: 7, c: 7 }, { r: 7, c: 6 }, { r: 7, c: 5 }, { r: 7, c: 4 }, { r: 7, c: 3 }, { r: 7, c: 2 }, { r: 7, c: 1 }, { r: 7, c: 0 },
        { r: 6, c: 0 },
        { r: 5, c: 0 }, { r: 5, c: 1 }, { r: 5, c: 2 }, { r: 5, c: 3 }, { r: 5, c: 4 }, { r: 5, c: 5 }, { r: 5, c: 6 }, { r: 5, c: 7 },
        { r: 4, c: 7 },
        { r: 3, c: 7 }, { r: 3, c: 6 }, { r: 3, c: 5 }, { r: 3, c: 4 }, { r: 3, c: 3 }, { r: 3, c: 2 }, { r: 3, c: 1 }, { r: 3, c: 0 },
        { r: 2, c: 0 },
        { r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 1, c: 4 }, { r: 1, c: 5 }, { r: 1, c: 6 }, { r: 1, c: 7 },
      ],
      decoyCells: [
        { r: 6, c: 2 }, { r: 6, c: 5 }, { r: 6, c: 7 }, { r: 4, c: 1 }, { r: 4, c: 4 },
        { r: 2, c: 2 }, { r: 2, c: 5 }, { r: 0, c: 1 }, { r: 0, c: 4 }, { r: 0, c: 6 },
      ],
      waypoints: [
        { r: 7, c: 0 }, { r: 5, c: 7 }, { r: 3, c: 0 }, { r: 1, c: 0 },
      ],
    };
  }

  if (age === 9 && stageNumber === 111) {
    // Age 9, Stage 111: 8x8 Nebula Lattice — Twin-Folded Serpent (35 cells, 4.8s)
    return {
      id: 'mem-9-111',
      age: 9,
      stageNumber: 111,
      rows: 8,
      cols: 8,
      observeMs: 4800,
      start: { r: 0, c: 0 },
      goal: { r: 0, c: 6 },
      safePath: [
        { r: 0, c: 0 }, { r: 1, c: 0 }, { r: 2, c: 0 }, { r: 3, c: 0 }, { r: 4, c: 0 }, { r: 5, c: 0 }, { r: 6, c: 0 }, { r: 7, c: 0 },
        { r: 7, c: 1 },
        { r: 7, c: 2 }, { r: 6, c: 2 }, { r: 5, c: 2 }, { r: 4, c: 2 }, { r: 3, c: 2 }, { r: 2, c: 2 }, { r: 1, c: 2 }, { r: 0, c: 2 },
        { r: 0, c: 3 },
        { r: 0, c: 4 }, { r: 1, c: 4 }, { r: 2, c: 4 }, { r: 3, c: 4 }, { r: 4, c: 4 }, { r: 5, c: 4 }, { r: 6, c: 4 }, { r: 7, c: 4 },
        { r: 7, c: 5 },
        { r: 7, c: 6 }, { r: 6, c: 6 }, { r: 5, c: 6 }, { r: 4, c: 6 }, { r: 3, c: 6 }, { r: 2, c: 6 }, { r: 1, c: 6 }, { r: 0, c: 6 },
      ],
      decoyCells: [
        { r: 1, c: 1 }, { r: 4, c: 1 }, { r: 2, c: 3 }, { r: 5, c: 3 },
        { r: 1, c: 5 }, { r: 4, c: 5 }, { r: 2, c: 7 }, { r: 5, c: 7 }, { r: 7, c: 7 }, { r: 0, c: 7 },
      ],
      waypoints: [
        { r: 7, c: 0 }, { r: 0, c: 2 }, { r: 7, c: 4 }, { r: 7, c: 6 },
      ],
    };
  }

  if (age === 9 && stageNumber === 116) {
    // Age 9, Stage 116: 8x8 Star Spiral — Reverse Bottom-Right 8x8 Vortex (40 cells, 4.9s)
    return {
      id: 'mem-9-116',
      age: 9,
      stageNumber: 116,
      rows: 8,
      cols: 8,
      observeMs: 4900,
      start: { r: 7, c: 7 },
      goal: { r: 5, c: 3 },
      safePath: [
        { r: 7, c: 7 }, { r: 6, c: 7 }, { r: 5, c: 7 }, { r: 4, c: 7 }, { r: 3, c: 7 }, { r: 2, c: 7 }, { r: 1, c: 7 }, { r: 0, c: 7 },
        { r: 0, c: 6 }, { r: 0, c: 5 }, { r: 0, c: 4 }, { r: 0, c: 3 }, { r: 0, c: 2 }, { r: 0, c: 1 }, { r: 0, c: 0 },
        { r: 1, c: 0 }, { r: 2, c: 0 }, { r: 3, c: 0 }, { r: 4, c: 0 }, { r: 5, c: 0 }, { r: 6, c: 0 }, { r: 7, c: 0 },
        { r: 7, c: 1 }, { r: 7, c: 2 }, { r: 7, c: 3 }, { r: 7, c: 4 }, { r: 7, c: 5 },
        { r: 6, c: 5 }, { r: 5, c: 5 }, { r: 4, c: 5 }, { r: 3, c: 5 }, { r: 2, c: 5 },
        { r: 2, c: 4 }, { r: 2, c: 3 }, { r: 2, c: 2 },
        { r: 3, c: 2 }, { r: 4, c: 2 }, { r: 5, c: 2 },
        { r: 5, c: 3 },
      ],
      decoyCells: [
        { r: 1, c: 1 }, { r: 1, c: 3 }, { r: 1, c: 5 }, { r: 3, c: 6 }, { r: 6, c: 6 },
        { r: 6, c: 2 }, { r: 6, c: 4 }, { r: 3, c: 4 }, { r: 4, c: 1 }, { r: 4, c: 4 },
      ],
      waypoints: [
        { r: 0, c: 7 }, { r: 0, c: 0 }, { r: 7, c: 0 }, { r: 2, c: 5 }, { r: 5, c: 2 },
      ],
    };
  }

  if (age === 9 && stageNumber === 121) {
    // Age 9, Stage 121: 8x8 Cosmic Braid — Outward Center-to-Rim Spiral (40 cells, 4.8s)
    return {
      id: 'mem-9-121',
      age: 9,
      stageNumber: 121,
      rows: 8,
      cols: 8,
      observeMs: 4800,
      start: { r: 4, c: 2 },
      goal: { r: 0, c: 0 },
      safePath: [
        { r: 4, c: 2 },
        { r: 5, c: 2 }, { r: 5, c: 3 }, { r: 5, c: 4 }, { r: 5, c: 5 },
        { r: 4, c: 5 }, { r: 3, c: 5 }, { r: 2, c: 5 },
        { r: 2, c: 4 }, { r: 2, c: 3 }, { r: 2, c: 2 }, { r: 2, c: 1 }, { r: 2, c: 0 },
        { r: 3, c: 0 }, { r: 4, c: 0 }, { r: 5, c: 0 }, { r: 6, c: 0 }, { r: 7, c: 0 },
        { r: 7, c: 1 }, { r: 7, c: 2 }, { r: 7, c: 3 }, { r: 7, c: 4 }, { r: 7, c: 5 }, { r: 7, c: 6 }, { r: 7, c: 7 },
        { r: 6, c: 7 }, { r: 5, c: 7 }, { r: 4, c: 7 }, { r: 3, c: 7 }, { r: 2, c: 7 }, { r: 1, c: 7 }, { r: 0, c: 7 },
        { r: 0, c: 6 }, { r: 0, c: 5 }, { r: 0, c: 4 }, { r: 0, c: 3 }, { r: 0, c: 2 }, { r: 0, c: 1 }, { r: 0, c: 0 },
      ],
      decoyCells: [
        { r: 3, c: 2 }, { r: 3, c: 4 }, { r: 6, c: 2 }, { r: 6, c: 4 }, { r: 6, c: 6 },
        { r: 4, c: 6 }, { r: 1, c: 6 }, { r: 1, c: 4 }, { r: 1, c: 2 }, { r: 1, c: 0 },
      ],
      waypoints: [
        { r: 5, c: 5 }, { r: 2, c: 0 }, { r: 7, c: 0 }, { r: 7, c: 7 }, { r: 0, c: 7 },
      ],
    };
  }

  // Age 9, Stage 126: 8x8 Infinity Loom Finale — Outward Reverse Vortex (40 cells, 4.6s)
  return {
    id: 'mem-9-126',
    age: 9,
    stageNumber: 126,
    rows: 8,
    cols: 8,
    observeMs: 4600,
    start: { r: 3, c: 2 },
    goal: { r: 7, c: 0 },
    safePath: [
      { r: 3, c: 2 },
      { r: 2, c: 2 }, { r: 2, c: 3 }, { r: 2, c: 4 }, { r: 2, c: 5 },
      { r: 3, c: 5 }, { r: 4, c: 5 }, { r: 5, c: 5 },
      { r: 5, c: 4 }, { r: 5, c: 3 }, { r: 5, c: 2 }, { r: 5, c: 1 }, { r: 5, c: 0 },
      { r: 4, c: 0 }, { r: 3, c: 0 }, { r: 2, c: 0 }, { r: 1, c: 0 }, { r: 0, c: 0 },
      { r: 0, c: 1 }, { r: 0, c: 2 }, { r: 0, c: 3 }, { r: 0, c: 4 }, { r: 0, c: 5 }, { r: 0, c: 6 }, { r: 0, c: 7 },
      { r: 1, c: 7 }, { r: 2, c: 7 }, { r: 3, c: 7 }, { r: 4, c: 7 }, { r: 5, c: 7 }, { r: 6, c: 7 }, { r: 7, c: 7 },
      { r: 7, c: 6 }, { r: 7, c: 5 }, { r: 7, c: 4 }, { r: 7, c: 3 }, { r: 7, c: 2 }, { r: 7, c: 1 }, { r: 7, c: 0 },
    ],
    decoyCells: [
      { r: 4, c: 2 }, { r: 4, c: 4 }, { r: 1, c: 2 }, { r: 1, c: 4 }, { r: 1, c: 6 },
      { r: 3, c: 6 }, { r: 6, c: 6 }, { r: 6, c: 4 }, { r: 6, c: 2 }, { r: 6, c: 0 },
    ],
    waypoints: [
      { r: 2, c: 5 }, { r: 5, c: 0 }, { r: 0, c: 0 }, { r: 0, c: 7 }, { r: 7, c: 7 },
    ],
  };
}

// =========================================================================
// SPATIAL 3D CELESTIAL STAGES (102, 107, 112, 117, 122, 127)
// =========================================================================
export function getCelestialSpatial3DStage(
  age: AgeGroup,
  stageNumber: CelestialSpatial3DStageNumber
): Spatial3DSpec {
  if (age === 7 && stageNumber === 102) {
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 2, y: 0, z: 0, accent: 'mint' },
      { x: 0, y: 1, z: 0, accent: 'amber' },
      { x: 0, y: 2, z: 0, accent: 'violet' },
      { x: 2, y: 0, z: 1, accent: 'violet' },
      { x: 2, y: 1, z: 1, accent: 'amber' },
      { x: 0, y: 1, z: -1, accent: 'cyan' },
    ]);
    let initial = rotateVoxels(target, 'y', 1);
    initial = rotateVoxels(initial, 'x', -1);
    return { id: 'sp3d-7-102', age: 7, stageNumber: 102, target, initial };
  }

  if (age === 7 && stageNumber === 107) {
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'violet' },
      { x: -1, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 1, z: 0, accent: 'amber' },
      { x: 1, y: 2, z: 0, accent: 'violet' },
      { x: -1, y: 0, z: 1, accent: 'mint' },
      { x: -1, y: -1, z: 1, accent: 'amber' },
      { x: 0, y: 0, z: -1, accent: 'amber' },
      { x: 0, y: 1, z: -1, accent: 'mint' },
    ]);
    let initial = rotateVoxels(target, 'z', 1);
    initial = rotateVoxels(initial, 'y', 1);
    return { id: 'sp3d-7-107', age: 7, stageNumber: 107, target, initial };
  }

  if (age === 7 && stageNumber === 112) {
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 0, z: 0, accent: 'amber' },
      { x: 1, y: 1, z: 0, accent: 'violet' },
      { x: 2, y: 1, z: 0, accent: 'mint' },
      { x: 0, y: 0, z: 1, accent: 'violet' },
      { x: 0, y: -1, z: 1, accent: 'amber' },
      { x: -1, y: -1, z: 1, accent: 'cyan' },
      { x: 1, y: 1, z: -1, accent: 'amber' },
      { x: 1, y: 2, z: -1, accent: 'violet' },
    ]);
    let initial = rotateVoxels(target, 'x', 1);
    initial = rotateVoxels(initial, 'z', 1);
    return { id: 'sp3d-7-112', age: 7, stageNumber: 112, target, initial };
  }

  if (age === 7 && stageNumber === 117) {
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'amber' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 0, y: 1, z: 0, accent: 'mint' },
      { x: 0, y: 0, z: 1, accent: 'violet' },
      { x: 1, y: 0, z: -1, accent: 'violet' },
      { x: 1, y: 1, z: -1, accent: 'amber' },
      { x: -1, y: 1, z: 0, accent: 'cyan' },
      { x: -1, y: 1, z: 1, accent: 'amber' },
      { x: 0, y: -1, z: 1, accent: 'mint' },
    ]);
    let initial = rotateVoxels(target, 'y', -1);
    initial = rotateVoxels(initial, 'z', 1);
    return { id: 'sp3d-7-117', age: 7, stageNumber: 117, target, initial };
  }

  if (age === 7 && stageNumber === 122) {
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'violet' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 2, y: 0, z: 0, accent: 'amber' },
      { x: 2, y: 1, z: 0, accent: 'mint' },
      { x: 0, y: 1, z: 0, accent: 'violet' },
      { x: 0, y: 1, z: 1, accent: 'amber' },
      { x: -1, y: 1, z: 1, accent: 'cyan' },
      { x: 1, y: 0, z: -1, accent: 'amber' },
      { x: 1, y: -1, z: -1, accent: 'violet' },
      { x: 2, y: 1, z: 1, accent: 'violet' },
    ]);
    let initial = rotateVoxels(target, 'x', -1);
    initial = rotateVoxels(initial, 'y', 1);
    initial = rotateVoxels(initial, 'x', -1);
    return { id: 'sp3d-7-122', age: 7, stageNumber: 122, target, initial };
  }

  if (age === 7 && stageNumber === 127) {
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 0, z: 0, accent: 'amber' },
      { x: 0, y: 1, z: 0, accent: 'violet' },
      { x: 0, y: 2, z: 0, accent: 'mint' },
      { x: 1, y: 2, z: 0, accent: 'violet' },
      { x: 1, y: 0, z: 1, accent: 'amber' },
      { x: 2, y: 0, z: 1, accent: 'cyan' },
      { x: -1, y: 0, z: 0, accent: 'mint' },
      { x: -1, y: 0, z: -1, accent: 'amber' },
      { x: -1, y: -1, z: -1, accent: 'violet' },
    ]);
    let initial = rotateVoxels(target, 'z', 1);
    initial = rotateVoxels(initial, 'x', 1);
    initial = rotateVoxels(initial, 'y', -1);
    return { id: 'sp3d-7-127', age: 7, stageNumber: 127, target, initial };
  }

  // =========================================================================
  // AGE 9 CELESTIAL SPATIAL 3D (102, 107, 112, 117, 122, 127)
  // =========================================================================
  if (age === 9 && stageNumber === 102) {
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 0, z: 0, accent: 'amber' },
      { x: 2, y: 0, z: 0, accent: 'violet' },
      { x: 2, y: 1, z: 0, accent: 'mint' },
      { x: 2, y: 1, z: 1, accent: 'violet' },
      { x: 0, y: 1, z: 0, accent: 'amber' },
      { x: 0, y: 2, z: 0, accent: 'cyan' },
      { x: 0, y: 2, z: -1, accent: 'amber' },
      { x: -1, y: 0, z: 0, accent: 'mint' },
      { x: -1, y: -1, z: 1, accent: 'violet' },
    ]);
    let initial = rotateVoxels(target, 'x', 1);
    initial = rotateVoxels(initial, 'y', 1);
    initial = rotateVoxels(initial, 'x', 1);
    return { id: 'sp3d-9-102', age: 9, stageNumber: 102, target, initial };
  }

  if (age === 9 && stageNumber === 107) {
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'violet' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 1, z: 0, accent: 'amber' },
      { x: 1, y: 1, z: 1, accent: 'mint' },
      { x: 2, y: 1, z: 1, accent: 'violet' },
      { x: 0, y: 0, z: -1, accent: 'amber' },
      { x: -1, y: 0, z: -1, accent: 'cyan' },
      { x: -1, y: -1, z: -1, accent: 'amber' },
      { x: 0, y: 1, z: -1, accent: 'mint' },
      { x: 0, y: 2, z: -1, accent: 'violet' },
    ]);
    let initial = rotateVoxels(target, 'y', -1);
    initial = rotateVoxels(initial, 'x', -1);
    initial = rotateVoxels(initial, 'z', 1);
    return { id: 'sp3d-9-107', age: 9, stageNumber: 107, target, initial };
  }

  if (age === 9 && stageNumber === 112) {
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'amber' },
      { x: -1, y: 0, z: 0, accent: 'cyan' },
      { x: -1, y: 1, z: 0, accent: 'violet' },
      { x: -1, y: 1, z: 1, accent: 'mint' },
      { x: 1, y: 0, z: 0, accent: 'violet' },
      { x: 1, y: 0, z: -1, accent: 'amber' },
      { x: 1, y: -1, z: -1, accent: 'cyan' },
      { x: 2, y: -1, z: -1, accent: 'amber' },
      { x: 0, y: 0, z: 1, accent: 'violet' },
      { x: 0, y: 1, z: 1, accent: 'mint' },
      { x: 0, y: 2, z: 1, accent: 'violet' },
    ]);
    let initial = rotateVoxels(target, 'z', -1);
    initial = rotateVoxels(initial, 'x', 1);
    initial = rotateVoxels(initial, 'y', 1);
    return { id: 'sp3d-9-112', age: 9, stageNumber: 112, target, initial };
  }

  if (age === 9 && stageNumber === 117) {
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 0, z: 0, accent: 'mint' },
      { x: 0, y: 1, z: 0, accent: 'amber' },
      { x: 0, y: 0, z: 1, accent: 'violet' },
      { x: 1, y: 1, z: 0, accent: 'violet' },
      { x: 1, y: 2, z: 0, accent: 'amber' },
      { x: 2, y: 2, z: 0, accent: 'cyan' },
      { x: -1, y: 0, z: 1, accent: 'mint' },
      { x: -1, y: -1, z: 1, accent: 'amber' },
      { x: 0, y: 0, z: -1, accent: 'violet' },
      { x: 0, y: -1, z: -1, accent: 'violet' },
    ]);
    let initial = rotateVoxels(target, 'x', -1);
    initial = rotateVoxels(initial, 'z', -1);
    initial = rotateVoxels(initial, 'x', -1);
    return { id: 'sp3d-9-117', age: 9, stageNumber: 117, target, initial };
  }

  if (age === 9 && stageNumber === 122) {
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'violet' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 2, y: 0, z: 0, accent: 'amber' },
      { x: 2, y: 0, z: 1, accent: 'mint' },
      { x: 2, y: 1, z: 1, accent: 'violet' },
      { x: 0, y: 1, z: 0, accent: 'amber' },
      { x: -1, y: 1, z: 0, accent: 'cyan' },
      { x: -1, y: 2, z: 0, accent: 'amber' },
      { x: -1, y: 2, z: -1, accent: 'violet' },
      { x: 0, y: -1, z: 0, accent: 'mint' },
      { x: 0, y: -1, z: 1, accent: 'violet' },
    ]);
    let initial = rotateVoxels(target, 'y', 1);
    initial = rotateVoxels(initial, 'z', 1);
    initial = rotateVoxels(initial, 'y', 1);
    return { id: 'sp3d-9-122', age: 9, stageNumber: 122, target, initial };
  }

  // Age 9, Stage 127: Sovereign Tesseract Finale (12-voxel hyper-asymmetric 3D crystal)
  const target: Voxel[] = normalizeVoxels([
    { x: 0, y: 0, z: 0, accent: 'amber' },
    { x: 1, y: 0, z: 0, accent: 'cyan' },
    { x: 2, y: 0, z: 0, accent: 'mint' },
    { x: 2, y: 1, z: 0, accent: 'violet' },
    { x: 2, y: 1, z: -1, accent: 'violet' },
    { x: 0, y: 1, z: 0, accent: 'amber' },
    { x: 0, y: 2, z: 0, accent: 'cyan' },
    { x: 0, y: 2, z: 1, accent: 'amber' },
    { x: -1, y: 0, z: 0, accent: 'mint' },
    { x: -1, y: 0, z: 1, accent: 'violet' },
    { x: -1, y: -1, z: 1, accent: 'violet' },
    { x: 1, y: -1, z: -1, accent: 'amber' },
  ]);
  let initial = rotateVoxels(target, 'z', -1);
  initial = rotateVoxels(initial, 'y', 1);
  initial = rotateVoxels(initial, 'x', -1);
  return { id: 'sp3d-9-127', age: 9, stageNumber: 127, target, initial };
}
