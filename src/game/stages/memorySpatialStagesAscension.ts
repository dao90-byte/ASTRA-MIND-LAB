import { AgeGroup } from '../types';
import {
  MemoryMazeSpec,
  Spatial3DSpec,
  Voxel,
  normalizeVoxels,
  rotateVoxels,
} from '../memorySpatial';

export type AscensionMemoryStageNumber = 71 | 76 | 81 | 86 | 91 | 96;
export type AscensionSpatial3DStageNumber = 72 | 77 | 82 | 87 | 92 | 97;

export function getAscensionMemoryMazeStage(
  age: AgeGroup,
  stageNumber: AscensionMemoryStageNumber
): MemoryMazeSpec {
  if (age === 7 && stageNumber === 71) {
    // Age 7, Stage 71: 6x6 Star Knot — Counter-Clockwise Core Spiral (23 cells)
    return {
      id: 'mem-7-71',
      age: 7,
      stageNumber: 71,
      rows: 6,
      cols: 6,
      observeMs: 4400,
      start: { r: 5, c: 0 },
      goal: { r: 2, c: 3 },
      safePath: [
        { r: 5, c: 0 }, { r: 5, c: 1 }, { r: 5, c: 2 }, { r: 5, c: 3 }, { r: 5, c: 4 }, { r: 5, c: 5 },
        { r: 4, c: 5 }, { r: 3, c: 5 }, { r: 2, c: 5 }, { r: 1, c: 5 }, { r: 0, c: 5 },
        { r: 0, c: 4 }, { r: 0, c: 3 }, { r: 0, c: 2 }, { r: 0, c: 1 }, { r: 0, c: 0 },
        { r: 1, c: 0 }, { r: 2, c: 0 }, { r: 3, c: 0 },
        { r: 3, c: 1 }, { r: 3, c: 2 }, { r: 3, c: 3 }, { r: 2, c: 3 },
      ],
      decoyCells: [
        { r: 4, c: 2 }, { r: 4, c: 4 }, { r: 1, c: 2 }, { r: 1, c: 4 }, { r: 2, c: 1 }, { r: 2, c: 4 },
      ],
      waypoints: [
        { r: 5, c: 5 }, { r: 0, c: 5 }, { r: 0, c: 0 }, { r: 3, c: 0 },
      ],
    };
  }

  if (age === 7 && stageNumber === 76) {
    // Age 7, Stage 76: 7x7 Echo Ring — Clockwise 7x7 Spiral (31 cells)
    return {
      id: 'mem-7-76',
      age: 7,
      stageNumber: 76,
      rows: 7,
      cols: 7,
      observeMs: 5200,
      start: { r: 0, c: 0 },
      goal: { r: 4, c: 2 },
      safePath: [
        { r: 0, c: 0 }, { r: 0, c: 1 }, { r: 0, c: 2 }, { r: 0, c: 3 }, { r: 0, c: 4 }, { r: 0, c: 5 }, { r: 0, c: 6 },
        { r: 1, c: 6 }, { r: 2, c: 6 }, { r: 3, c: 6 }, { r: 4, c: 6 }, { r: 5, c: 6 }, { r: 6, c: 6 },
        { r: 6, c: 5 }, { r: 6, c: 4 }, { r: 6, c: 3 }, { r: 6, c: 2 }, { r: 6, c: 1 }, { r: 6, c: 0 },
        { r: 5, c: 0 }, { r: 4, c: 0 }, { r: 3, c: 0 }, { r: 2, c: 0 },
        { r: 2, c: 1 }, { r: 2, c: 2 }, { r: 2, c: 3 }, { r: 2, c: 4 },
        { r: 3, c: 4 }, { r: 4, c: 4 }, { r: 4, c: 3 }, { r: 4, c: 2 },
      ],
      decoyCells: [
        { r: 1, c: 1 }, { r: 1, c: 3 }, { r: 1, c: 5 }, { r: 3, c: 2 }, { r: 5, c: 2 }, { r: 5, c: 4 }, { r: 3, c: 5 },
      ],
      waypoints: [
        { r: 0, c: 6 }, { r: 6, c: 6 }, { r: 6, c: 0 }, { r: 2, c: 4 },
      ],
    };
  }

  if (age === 7 && stageNumber === 81) {
    // Age 7, Stage 81: 7x7 Nebula Knot — 4-Row Horizontal Loom (31 cells)
    return {
      id: 'mem-7-81',
      age: 7,
      stageNumber: 81,
      rows: 7,
      cols: 7,
      observeMs: 5000,
      start: { r: 0, c: 6 },
      goal: { r: 6, c: 6 },
      safePath: [
        { r: 0, c: 6 }, { r: 0, c: 5 }, { r: 0, c: 4 }, { r: 0, c: 3 }, { r: 0, c: 2 }, { r: 0, c: 1 }, { r: 0, c: 0 },
        { r: 1, c: 0 },
        { r: 2, c: 0 }, { r: 2, c: 1 }, { r: 2, c: 2 }, { r: 2, c: 3 }, { r: 2, c: 4 }, { r: 2, c: 5 }, { r: 2, c: 6 },
        { r: 3, c: 6 },
        { r: 4, c: 6 }, { r: 4, c: 5 }, { r: 4, c: 4 }, { r: 4, c: 3 }, { r: 4, c: 2 }, { r: 4, c: 1 }, { r: 4, c: 0 },
        { r: 5, c: 0 },
        { r: 6, c: 0 }, { r: 6, c: 1 }, { r: 6, c: 2 }, { r: 6, c: 3 }, { r: 6, c: 4 }, { r: 6, c: 5 }, { r: 6, c: 6 },
      ],
      decoyCells: [
        { r: 1, c: 2 }, { r: 1, c: 4 }, { r: 1, c: 6 }, { r: 3, c: 1 }, { r: 3, c: 3 }, { r: 5, c: 2 }, { r: 5, c: 5 },
      ],
      waypoints: [
        { r: 0, c: 0 }, { r: 2, c: 6 }, { r: 4, c: 0 }, { r: 6, c: 0 },
      ],
    };
  }

  if (age === 7 && stageNumber === 86) {
    // Age 7, Stage 86: 7x7 Astral Spiral — 4-Column Vertical Loom (31 cells)
    return {
      id: 'mem-7-86',
      age: 7,
      stageNumber: 86,
      rows: 7,
      cols: 7,
      observeMs: 4900,
      start: { r: 6, c: 6 },
      goal: { r: 6, c: 0 },
      safePath: [
        { r: 6, c: 6 }, { r: 5, c: 6 }, { r: 4, c: 6 }, { r: 3, c: 6 }, { r: 2, c: 6 }, { r: 1, c: 6 }, { r: 0, c: 6 },
        { r: 0, c: 5 },
        { r: 0, c: 4 }, { r: 1, c: 4 }, { r: 2, c: 4 }, { r: 3, c: 4 }, { r: 4, c: 4 }, { r: 5, c: 4 }, { r: 6, c: 4 },
        { r: 6, c: 3 },
        { r: 6, c: 2 }, { r: 5, c: 2 }, { r: 4, c: 2 }, { r: 3, c: 2 }, { r: 2, c: 2 }, { r: 1, c: 2 }, { r: 0, c: 2 },
        { r: 0, c: 1 },
        { r: 0, c: 0 }, { r: 1, c: 0 }, { r: 2, c: 0 }, { r: 3, c: 0 }, { r: 4, c: 0 }, { r: 5, c: 0 }, { r: 6, c: 0 },
      ],
      decoyCells: [
        { r: 2, c: 5 }, { r: 5, c: 5 }, { r: 1, c: 3 }, { r: 4, c: 3 }, { r: 2, c: 1 }, { r: 5, c: 1 }, { r: 3, c: 5 },
      ],
      waypoints: [
        { r: 0, c: 6 }, { r: 6, c: 4 }, { r: 0, c: 2 }, { r: 0, c: 0 },
      ],
    };
  }

  if (age === 7 && stageNumber === 91) {
    // Age 7, Stage 91: 7x7 Infinity Weave — Reverse CCW Spiral from Bottom-Right (31 cells)
    return {
      id: 'mem-7-91',
      age: 7,
      stageNumber: 91,
      rows: 7,
      cols: 7,
      observeMs: 4700,
      start: { r: 6, c: 6 },
      goal: { r: 2, c: 4 },
      safePath: [
        { r: 6, c: 6 }, { r: 5, c: 6 }, { r: 4, c: 6 }, { r: 3, c: 6 }, { r: 2, c: 6 }, { r: 1, c: 6 }, { r: 0, c: 6 },
        { r: 0, c: 5 }, { r: 0, c: 4 }, { r: 0, c: 3 }, { r: 0, c: 2 }, { r: 0, c: 1 }, { r: 0, c: 0 },
        { r: 1, c: 0 }, { r: 2, c: 0 }, { r: 3, c: 0 }, { r: 4, c: 0 }, { r: 5, c: 0 }, { r: 6, c: 0 },
        { r: 6, c: 1 }, { r: 6, c: 2 }, { r: 6, c: 3 }, { r: 6, c: 4 },
        { r: 5, c: 4 }, { r: 4, c: 4 }, { r: 4, c: 3 }, { r: 4, c: 2 },
        { r: 3, c: 2 }, { r: 2, c: 2 }, { r: 2, c: 3 }, { r: 2, c: 4 },
      ],
      decoyCells: [
        { r: 1, c: 1 }, { r: 1, c: 3 }, { r: 1, c: 5 }, { r: 3, c: 1 }, { r: 5, c: 2 }, { r: 5, c: 5 }, { r: 3, c: 4 }, { r: 3, c: 5 },
      ],
      waypoints: [
        { r: 0, c: 6 }, { r: 0, c: 0 }, { r: 6, c: 0 }, { r: 4, c: 2 },
      ],
    };
  }

  if (age === 7 && stageNumber === 96) {
    // Age 7, Stage 96: 7x7 Eternal Constellation — Age 7 Memory Finale (31 cells, faster observe)
    return {
      id: 'mem-7-96',
      age: 7,
      stageNumber: 96,
      rows: 7,
      cols: 7,
      observeMs: 4400,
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
        { r: 1, c: 2 }, { r: 1, c: 4 }, { r: 1, c: 6 }, { r: 3, c: 1 }, { r: 3, c: 4 }, { r: 5, c: 2 }, { r: 5, c: 4 }, { r: 3, c: 5 },
      ],
      waypoints: [
        { r: 0, c: 0 }, { r: 6, c: 0 }, { r: 6, c: 6 }, { r: 2, c: 2 },
      ],
    };
  }

  if (age === 9 && stageNumber === 71) {
    // Age 9, Stage 71: 7x7 Star Knot Pro — High-Decoy Spiral (31 cells)
    return {
      id: 'mem-9-71',
      age: 9,
      stageNumber: 71,
      rows: 7,
      cols: 7,
      observeMs: 4700,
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
        { r: 5, c: 1 }, { r: 5, c: 3 }, { r: 5, c: 5 }, { r: 3, c: 2 }, { r: 1, c: 2 }, { r: 1, c: 4 }, { r: 3, c: 5 }, { r: 2, c: 5 },
      ],
      waypoints: [
        { r: 6, c: 6 }, { r: 0, c: 6 }, { r: 0, c: 0 }, { r: 4, c: 4 },
      ],
    };
  }

  if (age === 9 && stageNumber === 76) {
    // Age 9, Stage 76: 8x8 Echo Ring — First 8x8 Memory Maze (36-cell 4-Row Ribbon)
    return {
      id: 'mem-9-76',
      age: 9,
      stageNumber: 76,
      rows: 8,
      cols: 8,
      observeMs: 5600,
      start: { r: 0, c: 0 },
      goal: { r: 7, c: 0 },
      safePath: [
        { r: 0, c: 0 }, { r: 0, c: 1 }, { r: 0, c: 2 }, { r: 0, c: 3 }, { r: 0, c: 4 }, { r: 0, c: 5 }, { r: 0, c: 6 }, { r: 0, c: 7 },
        { r: 1, c: 7 },
        { r: 2, c: 7 }, { r: 2, c: 6 }, { r: 2, c: 5 }, { r: 2, c: 4 }, { r: 2, c: 3 }, { r: 2, c: 2 }, { r: 2, c: 1 }, { r: 2, c: 0 },
        { r: 3, c: 0 },
        { r: 4, c: 0 }, { r: 4, c: 1 }, { r: 4, c: 2 }, { r: 4, c: 3 }, { r: 4, c: 4 }, { r: 4, c: 5 }, { r: 4, c: 6 }, { r: 4, c: 7 },
        { r: 5, c: 7 },
        { r: 6, c: 7 }, { r: 6, c: 6 }, { r: 6, c: 5 }, { r: 6, c: 4 }, { r: 6, c: 3 }, { r: 6, c: 2 }, { r: 6, c: 1 }, { r: 6, c: 0 },
        { r: 7, c: 0 },
      ],
      decoyCells: [
        { r: 1, c: 1 }, { r: 1, c: 3 }, { r: 1, c: 5 }, { r: 3, c: 2 }, { r: 3, c: 5 }, { r: 3, c: 7 },
        { r: 5, c: 1 }, { r: 5, c: 4 }, { r: 7, c: 3 }, { r: 7, c: 6 },
      ],
      waypoints: [
        { r: 0, c: 7 }, { r: 2, c: 0 }, { r: 4, c: 7 }, { r: 6, c: 0 },
      ],
    };
  }

  if (age === 9 && stageNumber === 81) {
    // Age 9, Stage 81: 8x8 Nebula Knot Pro — 36-cell 4-Column Vertical Wave
    return {
      id: 'mem-9-81',
      age: 9,
      stageNumber: 81,
      rows: 8,
      cols: 8,
      observeMs: 5400,
      start: { r: 7, c: 0 },
      goal: { r: 7, c: 7 },
      safePath: [
        { r: 7, c: 0 }, { r: 6, c: 0 }, { r: 5, c: 0 }, { r: 4, c: 0 }, { r: 3, c: 0 }, { r: 2, c: 0 }, { r: 1, c: 0 }, { r: 0, c: 0 },
        { r: 0, c: 1 },
        { r: 0, c: 2 }, { r: 1, c: 2 }, { r: 2, c: 2 }, { r: 3, c: 2 }, { r: 4, c: 2 }, { r: 5, c: 2 }, { r: 6, c: 2 }, { r: 7, c: 2 },
        { r: 7, c: 3 },
        { r: 7, c: 4 }, { r: 6, c: 4 }, { r: 5, c: 4 }, { r: 4, c: 4 }, { r: 3, c: 4 }, { r: 2, c: 4 }, { r: 1, c: 4 }, { r: 0, c: 4 },
        { r: 0, c: 5 },
        { r: 0, c: 6 }, { r: 1, c: 6 }, { r: 2, c: 6 }, { r: 3, c: 6 }, { r: 4, c: 6 }, { r: 5, c: 6 }, { r: 6, c: 6 }, { r: 7, c: 6 },
        { r: 7, c: 7 },
      ],
      decoyCells: [
        { r: 2, c: 1 }, { r: 5, c: 1 }, { r: 1, c: 3 }, { r: 4, c: 3 }, { r: 2, c: 5 }, { r: 5, c: 5 },
        { r: 1, c: 7 }, { r: 3, c: 7 }, { r: 5, c: 7 }, { r: 7, c: 1 },
      ],
      waypoints: [
        { r: 0, c: 0 }, { r: 7, c: 2 }, { r: 0, c: 4 }, { r: 7, c: 6 },
      ],
    };
  }

  if (age === 9 && stageNumber === 86) {
    // Age 9, Stage 86: 8x8 Astral Spiral Pro — 39-cell Clockwise Grand Vortex!
    return {
      id: 'mem-9-86',
      age: 9,
      stageNumber: 86,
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
        { r: 1, c: 1 }, { r: 1, c: 3 }, { r: 1, c: 5 }, { r: 3, c: 1 }, { r: 3, c: 3 }, { r: 3, c: 6 },
        { r: 4, c: 4 }, { r: 6, c: 2 }, { r: 6, c: 4 }, { r: 6, c: 6 },
      ],
      waypoints: [
        { r: 0, c: 7 }, { r: 7, c: 7 }, { r: 7, c: 0 }, { r: 2, c: 5 }, { r: 5, c: 2 },
      ],
    };
  }

  if (age === 9 && stageNumber === 91) {
    // Age 9, Stage 91: 8x8 Infinity Weave Pro — 39-cell Counter-Clockwise Mirror Vortex!
    return {
      id: 'mem-9-91',
      age: 9,
      stageNumber: 91,
      rows: 8,
      cols: 8,
      observeMs: 5300,
      start: { r: 7, c: 7 },
      goal: { r: 3, c: 5 },
      safePath: [
        { r: 7, c: 7 }, { r: 7, c: 6 }, { r: 7, c: 5 }, { r: 7, c: 4 }, { r: 7, c: 3 }, { r: 7, c: 2 }, { r: 7, c: 1 }, { r: 7, c: 0 },
        { r: 6, c: 0 }, { r: 5, c: 0 }, { r: 4, c: 0 }, { r: 3, c: 0 }, { r: 2, c: 0 }, { r: 1, c: 0 }, { r: 0, c: 0 },
        { r: 0, c: 1 }, { r: 0, c: 2 }, { r: 0, c: 3 }, { r: 0, c: 4 }, { r: 0, c: 5 }, { r: 0, c: 6 }, { r: 0, c: 7 },
        { r: 1, c: 7 }, { r: 2, c: 7 }, { r: 3, c: 7 }, { r: 4, c: 7 }, { r: 5, c: 7 },
        { r: 5, c: 6 }, { r: 5, c: 5 }, { r: 5, c: 4 }, { r: 5, c: 3 }, { r: 5, c: 2 },
        { r: 4, c: 2 }, { r: 3, c: 2 }, { r: 2, c: 2 },
        { r: 2, c: 3 }, { r: 2, c: 4 }, { r: 2, c: 5 },
        { r: 3, c: 5 },
      ],
      decoyCells: [
        { r: 6, c: 2 }, { r: 6, c: 4 }, { r: 6, c: 6 }, { r: 4, c: 1 }, { r: 4, c: 4 }, { r: 4, c: 6 },
        { r: 1, c: 2 }, { r: 1, c: 4 }, { r: 1, c: 6 }, { r: 3, c: 3 }, { r: 3, c: 6 },
      ],
      waypoints: [
        { r: 7, c: 0 }, { r: 0, c: 0 }, { r: 0, c: 7 }, { r: 5, c: 2 }, { r: 2, c: 5 },
      ],
    };
  }

  // Age 9, Stage 96: 8x8 Eternal Constellation Grand Finale (39 cells, 12 decoys, crisp observe)
  return {
    id: 'mem-9-96',
    age: 9,
    stageNumber: 96,
    rows: 8,
    cols: 8,
    observeMs: 5000,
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
      { r: 1, c: 2 }, { r: 1, c: 4 }, { r: 1, c: 6 }, { r: 3, c: 1 }, { r: 3, c: 4 }, { r: 3, c: 6 },
      { r: 4, c: 3 }, { r: 4, c: 6 }, { r: 6, c: 1 }, { r: 6, c: 3 }, { r: 6, c: 5 }, { r: 1, c: 7 },
    ],
    waypoints: [
      { r: 0, c: 0 }, { r: 7, c: 0 }, { r: 7, c: 7 }, { r: 2, c: 2 }, { r: 5, c: 5 },
    ],
  };
}

export function getAscensionSpatial3DStage(
  age: AgeGroup,
  stageNumber: AscensionSpatial3DStageNumber
): Spatial3DSpec {
  if (age === 7 && stageNumber === 72) {
    // Age 7, Stage 72: 11-Voxel Tetra Spire (6-connected)
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 0, z: 0, accent: 'mint' },
      { x: 2, y: 0, z: 0, accent: 'amber' },
      { x: 1, y: 1, z: 0, accent: 'violet' },
      { x: 1, y: 2, z: 0, accent: 'cyan' },
      { x: 0, y: 0, z: 1, accent: 'amber' },
      { x: 0, y: 1, z: 1, accent: 'mint' },
      { x: 2, y: 0, z: 1, accent: 'violet' },
      { x: 1, y: 1, z: 1, accent: 'cyan' },
      { x: 1, y: 1, z: 2, accent: 'amber' },
      { x: 1, y: 2, z: 2, accent: 'mint' },
    ]);
    let initial = rotateVoxels(target, 'x', 1);
    initial = rotateVoxels(initial, 'y', 1);
    initial = rotateVoxels(initial, 'z', -1);
    return { id: 'sp3d-7-72', age: 7, stageNumber: 72, target, initial };
  }

  if (age === 7 && stageNumber === 77) {
    // Age 7, Stage 77: 11-Voxel Cubic Halo (6-connected)
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'violet' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 2, y: 0, z: 0, accent: 'mint' },
      { x: 2, y: 1, z: 0, accent: 'amber' },
      { x: 2, y: 2, z: 0, accent: 'violet' },
      { x: 1, y: 2, z: 0, accent: 'cyan' },
      { x: 0, y: 0, z: 1, accent: 'amber' },
      { x: 0, y: 1, z: 1, accent: 'mint' },
      { x: 0, y: 2, z: 1, accent: 'amber' },
      { x: 0, y: 0, z: 2, accent: 'cyan' },
      { x: 1, y: 0, z: 2, accent: 'violet' },
    ]);
    let initial = rotateVoxels(target, 'y', -1);
    initial = rotateVoxels(initial, 'z', 1);
    initial = rotateVoxels(initial, 'x', 1);
    return { id: 'sp3d-7-77', age: 7, stageNumber: 77, target, initial };
  }

  if (age === 7 && stageNumber === 82) {
    // Age 7, Stage 82: 12-Voxel Crystal Diadem (6-connected)
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'mint' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 2, y: 0, z: 0, accent: 'amber' },
      { x: 0, y: 1, z: 0, accent: 'violet' },
      { x: 2, y: 1, z: 0, accent: 'mint' },
      { x: 1, y: 0, z: 1, accent: 'amber' },
      { x: 1, y: 1, z: 1, accent: 'cyan' },
      { x: 1, y: 2, z: 1, accent: 'amber' },
      { x: 0, y: 2, z: 1, accent: 'violet' },
      { x: 1, y: 0, z: 2, accent: 'mint' },
      { x: 0, y: 0, z: 2, accent: 'violet' },
      { x: 1, y: 2, z: 2, accent: 'cyan' },
    ]);
    let initial = rotateVoxels(target, 'z', -1);
    initial = rotateVoxels(initial, 'x', 1);
    initial = rotateVoxels(initial, 'y', 1);
    return { id: 'sp3d-7-82', age: 7, stageNumber: 82, target, initial };
  }

  if (age === 7 && stageNumber === 87) {
    // Age 7, Stage 87: 12-Voxel Hyper Octa (6-connected)
    const target: Voxel[] = normalizeVoxels([
      { x: 1, y: 0, z: 1, accent: 'amber' },
      { x: 0, y: 1, z: 1, accent: 'cyan' },
      { x: 1, y: 1, z: 0, accent: 'mint' },
      { x: 1, y: 1, z: 1, accent: 'violet' },
      { x: 2, y: 1, z: 1, accent: 'amber' },
      { x: 1, y: 1, z: 2, accent: 'cyan' },
      { x: 1, y: 2, z: 1, accent: 'mint' },
      { x: 0, y: 0, z: 1, accent: 'violet' },
      { x: 2, y: 2, z: 1, accent: 'cyan' },
      { x: 1, y: 2, z: 2, accent: 'amber' },
      { x: 2, y: 1, z: 2, accent: 'mint' },
      { x: 1, y: 0, z: 0, accent: 'violet' },
    ]);
    let initial = rotateVoxels(target, 'x', -1);
    initial = rotateVoxels(initial, 'y', -1);
    initial = rotateVoxels(initial, 'x', -1);
    return { id: 'sp3d-7-87', age: 7, stageNumber: 87, target, initial };
  }

  if (age === 7 && stageNumber === 92) {
    // Age 7, Stage 92: 13-Voxel Poly Monolith (6-connected)
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 0, z: 0, accent: 'amber' },
      { x: 2, y: 0, z: 0, accent: 'violet' },
      { x: 0, y: 1, z: 0, accent: 'mint' },
      { x: 0, y: 2, z: 0, accent: 'amber' },
      { x: 1, y: 2, z: 0, accent: 'cyan' },
      { x: 1, y: 0, z: 1, accent: 'violet' },
      { x: 1, y: 1, z: 1, accent: 'cyan' },
      { x: 2, y: 1, z: 1, accent: 'mint' },
      { x: 2, y: 2, z: 1, accent: 'amber' },
      { x: 1, y: 0, z: 2, accent: 'mint' },
      { x: 0, y: 0, z: 2, accent: 'violet' },
      { x: 1, y: 1, z: 2, accent: 'amber' },
    ]);
    let initial = rotateVoxels(target, 'y', 1);
    initial = rotateVoxels(initial, 'x', 1);
    initial = rotateVoxels(initial, 'z', 1);
    return { id: 'sp3d-7-92', age: 7, stageNumber: 92, target, initial };
  }

  if (age === 7 && stageNumber === 97) {
    // Age 7, Stage 97: 14-Voxel Zenith Tesseract (Age 7 Spatial Finale, 6-connected)
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'amber' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 2, y: 0, z: 0, accent: 'mint' },
      { x: 0, y: 1, z: 0, accent: 'violet' },
      { x: 2, y: 1, z: 0, accent: 'amber' },
      { x: 0, y: 2, z: 0, accent: 'cyan' },
      { x: 1, y: 2, z: 0, accent: 'violet' },
      { x: 1, y: 0, z: 1, accent: 'cyan' },
      { x: 1, y: 1, z: 1, accent: 'mint' },
      { x: 2, y: 1, z: 1, accent: 'amber' },
      { x: 2, y: 2, z: 1, accent: 'cyan' },
      { x: 1, y: 0, z: 2, accent: 'amber' },
      { x: 0, y: 0, z: 2, accent: 'violet' },
      { x: 2, y: 1, z: 2, accent: 'mint' },
    ]);
    let initial = rotateVoxels(target, 'z', 1);
    initial = rotateVoxels(initial, 'y', -1);
    initial = rotateVoxels(initial, 'x', -1);
    return { id: 'sp3d-7-97', age: 7, stageNumber: 97, target, initial };
  }

  if (age === 9 && stageNumber === 72) {
    // Age 9, Stage 72: 14-Voxel Tetra Spire Pro (6-connected)
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 0, z: 0, accent: 'mint' },
      { x: 2, y: 0, z: 0, accent: 'amber' },
      { x: 0, y: 1, z: 0, accent: 'violet' },
      { x: 1, y: 1, z: 0, accent: 'cyan' },
      { x: 2, y: 1, z: 0, accent: 'amber' },
      { x: 2, y: 2, z: 0, accent: 'mint' },
      { x: 0, y: 0, z: 1, accent: 'amber' },
      { x: 1, y: 1, z: 1, accent: 'violet' },
      { x: 2, y: 1, z: 1, accent: 'cyan' },
      { x: 1, y: 2, z: 1, accent: 'mint' },
      { x: 0, y: 0, z: 2, accent: 'violet' },
      { x: 1, y: 0, z: 2, accent: 'amber' },
      { x: 1, y: 2, z: 2, accent: 'cyan' },
    ]);
    let initial = rotateVoxels(target, 'x', 1);
    initial = rotateVoxels(initial, 'z', -1);
    initial = rotateVoxels(initial, 'x', 1);
    return { id: 'sp3d-9-72', age: 9, stageNumber: 72, target, initial };
  }

  if (age === 9 && stageNumber === 77) {
    // Age 9, Stage 77: 15-Voxel Cubic Halo Pro (6-connected)
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'violet' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 2, y: 0, z: 0, accent: 'amber' },
      { x: 0, y: 1, z: 0, accent: 'mint' },
      { x: 2, y: 1, z: 0, accent: 'violet' },
      { x: 0, y: 2, z: 0, accent: 'amber' },
      { x: 1, y: 2, z: 0, accent: 'cyan' },
      { x: 0, y: 1, z: 1, accent: 'cyan' },
      { x: 1, y: 1, z: 1, accent: 'mint' },
      { x: 2, y: 1, z: 1, accent: 'violet' },
      { x: 2, y: 2, z: 1, accent: 'amber' },
      { x: 0, y: 1, z: 2, accent: 'mint' },
      { x: 0, y: 2, z: 2, accent: 'amber' },
      { x: 1, y: 1, z: 2, accent: 'violet' },
      { x: 2, y: 2, z: 2, accent: 'mint' },
    ]);
    let initial = rotateVoxels(target, 'y', 1);
    initial = rotateVoxels(initial, 'x', -1);
    initial = rotateVoxels(initial, 'z', -1);
    return { id: 'sp3d-9-77', age: 9, stageNumber: 77, target, initial };
  }

  if (age === 9 && stageNumber === 82) {
    // Age 9, Stage 82: 15-Voxel Crystal Diadem Pro (4-wide span, 6-connected)
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'cyan' },
      { x: 1, y: 0, z: 0, accent: 'amber' },
      { x: 2, y: 0, z: 0, accent: 'mint' },
      { x: 3, y: 0, z: 0, accent: 'violet' },
      { x: 0, y: 1, z: 0, accent: 'mint' },
      { x: 3, y: 1, z: 0, accent: 'amber' },
      { x: 0, y: 1, z: 1, accent: 'amber' },
      { x: 1, y: 1, z: 1, accent: 'cyan' },
      { x: 2, y: 1, z: 1, accent: 'violet' },
      { x: 2, y: 2, z: 1, accent: 'amber' },
      { x: 3, y: 1, z: 1, accent: 'cyan' },
      { x: 0, y: 1, z: 2, accent: 'mint' },
      { x: 2, y: 2, z: 2, accent: 'mint' },
      { x: 3, y: 1, z: 2, accent: 'violet' },
      { x: 3, y: 0, z: 2, accent: 'cyan' },
    ]);
    let initial = rotateVoxels(target, 'z', 1);
    initial = rotateVoxels(initial, 'x', 1);
    initial = rotateVoxels(initial, 'y', -1);
    return { id: 'sp3d-9-82', age: 9, stageNumber: 82, target, initial };
  }

  if (age === 9 && stageNumber === 87) {
    // Age 9, Stage 87: 16-Voxel Hyper Octa Pro (6-connected)
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'amber' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 2, y: 0, z: 0, accent: 'violet' },
      { x: 3, y: 0, z: 0, accent: 'mint' },
      { x: 1, y: 1, z: 0, accent: 'amber' },
      { x: 1, y: 2, z: 0, accent: 'mint' },
      { x: 2, y: 2, z: 0, accent: 'cyan' },
      { x: 0, y: 1, z: 1, accent: 'violet' },
      { x: 1, y: 1, z: 1, accent: 'mint' },
      { x: 2, y: 1, z: 1, accent: 'amber' },
      { x: 3, y: 1, z: 1, accent: 'cyan' },
      { x: 3, y: 2, z: 1, accent: 'violet' },
      { x: 0, y: 1, z: 2, accent: 'cyan' },
      { x: 0, y: 0, z: 2, accent: 'violet' },
      { x: 2, y: 1, z: 2, accent: 'mint' },
      { x: 3, y: 1, z: 2, accent: 'amber' },
    ]);
    let initial = rotateVoxels(target, 'x', -1);
    initial = rotateVoxels(initial, 'y', 1);
    initial = rotateVoxels(initial, 'z', 1);
    return { id: 'sp3d-9-87', age: 9, stageNumber: 87, target, initial };
  }

  if (age === 9 && stageNumber === 92) {
    // Age 9, Stage 92: 17-Voxel Poly Monolith Pro (6-connected)
    const target: Voxel[] = normalizeVoxels([
      { x: 0, y: 0, z: 0, accent: 'violet' },
      { x: 1, y: 0, z: 0, accent: 'cyan' },
      { x: 2, y: 0, z: 0, accent: 'mint' },
      { x: 3, y: 0, z: 0, accent: 'amber' },
      { x: 0, y: 1, z: 0, accent: 'amber' },
      { x: 0, y: 2, z: 0, accent: 'cyan' },
      { x: 2, y: 1, z: 0, accent: 'violet' },
      { x: 3, y: 1, z: 0, accent: 'cyan' },
      { x: 3, y: 2, z: 0, accent: 'mint' },
      { x: 1, y: 1, z: 1, accent: 'cyan' },
      { x: 2, y: 1, z: 1, accent: 'amber' },
      { x: 2, y: 2, z: 1, accent: 'violet' },
      { x: 3, y: 1, z: 1, accent: 'mint' },
      { x: 1, y: 1, z: 2, accent: 'amber' },
      { x: 1, y: 2, z: 2, accent: 'mint' },
      { x: 2, y: 1, z: 2, accent: 'cyan' },
      { x: 3, y: 1, z: 2, accent: 'violet' },
    ]);
    let initial = rotateVoxels(target, 'y', -1);
    initial = rotateVoxels(initial, 'z', -1);
    initial = rotateVoxels(initial, 'y', -1);
    return { id: 'sp3d-9-92', age: 9, stageNumber: 92, target, initial };
  }

  // Age 9, Stage 97: 18-Voxel Zenith Tesseract Sovereign Finale (6-connected)
  const target: Voxel[] = normalizeVoxels([
    { x: 0, y: 0, z: 0, accent: 'cyan' },
    { x: 1, y: 0, z: 0, accent: 'mint' },
    { x: 2, y: 0, z: 0, accent: 'amber' },
    { x: 3, y: 0, z: 0, accent: 'violet' },
    { x: 0, y: 1, z: 0, accent: 'violet' },
    { x: 0, y: 2, z: 0, accent: 'amber' },
    { x: 1, y: 2, z: 0, accent: 'mint' },
    { x: 3, y: 1, z: 0, accent: 'cyan' },
    { x: 0, y: 0, z: 1, accent: 'mint' },
    { x: 1, y: 0, z: 1, accent: 'violet' },
    { x: 1, y: 1, z: 1, accent: 'amber' },
    { x: 2, y: 1, z: 1, accent: 'cyan' },
    { x: 2, y: 2, z: 1, accent: 'violet' },
    { x: 3, y: 2, z: 1, accent: 'mint' },
    { x: 0, y: 0, z: 2, accent: 'cyan' },
    { x: 1, y: 0, z: 2, accent: 'violet' },
    { x: 2, y: 1, z: 2, accent: 'amber' },
    { x: 3, y: 2, z: 2, accent: 'amber' },
  ]);
  let initial = rotateVoxels(target, 'x', 1);
  initial = rotateVoxels(initial, 'y', 1);
  initial = rotateVoxels(initial, 'x', 1);
  return { id: 'sp3d-9-97', age: 9, stageNumber: 97, target, initial };
}
