import { AgeGroup } from '../types';
import type { CellData, Direction, ModuleKind, SystemStageSpec } from '../systemThinking';

export type CelestialSystemStageNumber = 99 | 104 | 109 | 114 | 119 | 124;

function emptyGrid(rows: number, cols: number): CellData[][] {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({ kind: 'empty' as ModuleKind, rot: 0 as Direction }))
  );
}

export function getCelestialSystemStage(
  age: AgeGroup,
  stageNumber: CelestialSystemStageNumber
): SystemStageSpec {
  // =========================================================================
  // AGE 7 CELESTIAL STAGES (99, 104, 109, 114, 119, 124)
  // =========================================================================
  if (age === 7 && stageNumber === 99) {
    // Age 7, Stage 99: 7x7 Prism Citadel — Mirror + Twin Portals + 2 Converters -> 4 Targets
    const grid = emptyGrid(7, 7);
    grid[0][2] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[6][4] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[3][3] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[3][1] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[6][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[0][6] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[2][6] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[6][0] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[4][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[2][0] = { kind: 'rock', rot: 0, locked: true };
    grid[3][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][6] = { kind: 'rock', rot: 0, locked: true };
    grid[3][6] = { kind: 'rock', rot: 0, locked: true };
    grid[4][6] = { kind: 'rock', rot: 0, locked: true };
    grid[6][6] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-7-99',
      age: 7,
      stageNumber: 99,
      rows: 7,
      cols: 7,
      grid,
      inventory: { mirror: 1, splitter: 2, converter: 2, elbow: 4, straight: 5 },
    };
  }

  if (age === 7 && stageNumber === 104) {
    // Age 7, Stage 104: 7x7 Beam Cathedral — Bridge + Mirror + Twin Portals -> 4 Targets
    const grid = emptyGrid(7, 7);
    grid[0][3] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[3][0] = { kind: 'source', rot: 1, locked: true, color: 'amber' };
    grid[6][3] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[3][6] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[4][0] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[1][6] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[2][6] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[4][2] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[6][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[0][6] = { kind: 'rock', rot: 0, locked: true };
    grid[4][6] = { kind: 'rock', rot: 0, locked: true };
    grid[6][6] = { kind: 'rock', rot: 0, locked: true };
    grid[5][0] = { kind: 'rock', rot: 0, locked: true };
    grid[2][0] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-7-104',
      age: 7,
      stageNumber: 104,
      rows: 7,
      cols: 7,
      grid,
      inventory: { bridge: 1, splitter: 2, converter: 2, elbow: 3, straight: 10 },
    };
  }

  if (age === 7 && stageNumber === 109) {
    // Age 7, Stage 109: 8x8 Flux Labyrinth — First 8x8 Age 7 System Cathedral (5 Targets)
    const grid = emptyGrid(8, 8);
    grid[0][2] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[7][5] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[3][3] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][5] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[4][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[7][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[0][7] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[2][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[7][0] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[5][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[2][0] = { kind: 'rock', rot: 0, locked: true };
    grid[3][0] = { kind: 'rock', rot: 0, locked: true };
    grid[4][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][7] = { kind: 'rock', rot: 0, locked: true };
    grid[3][7] = { kind: 'rock', rot: 0, locked: true };
    grid[4][7] = { kind: 'rock', rot: 0, locked: true };
    grid[7][7] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-7-109',
      age: 7,
      stageNumber: 109,
      rows: 8,
      cols: 8,
      grid,
      inventory: { splitter: 3, converter: 2, elbow: 5, straight: 9 },
    };
  }

  if (age === 7 && stageNumber === 114) {
    // Age 7, Stage 114: 8x8 Quantum Citadel — Mirror + Twin Portals + 3 Converters -> 5 Targets
    const grid = emptyGrid(8, 8);
    grid[0][2] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[7][4] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[3][3] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][5] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[3][1] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[6][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[0][7] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[2][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[4][7] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[6][0] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[4][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[2][0] = { kind: 'rock', rot: 0, locked: true };
    grid[7][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][7] = { kind: 'rock', rot: 0, locked: true };
    grid[3][7] = { kind: 'rock', rot: 0, locked: true };
    grid[5][7] = { kind: 'rock', rot: 0, locked: true };
    grid[7][7] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-7-114',
      age: 7,
      stageNumber: 114,
      rows: 8,
      cols: 8,
      grid,
      inventory: { mirror: 1, splitter: 3, converter: 3, elbow: 5, straight: 7 },
    };
  }

  if (age === 7 && stageNumber === 119) {
    // Age 7, Stage 119: 8x8 Omni Nexus — Bridge + Mirror + Twin Portals + 3 Converters -> 5 Targets
    const grid = emptyGrid(8, 8);
    grid[0][3] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[3][0] = { kind: 'source', rot: 1, locked: true, color: 'amber' };
    grid[7][3] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][5] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[3][7] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[6][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[1][7] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[2][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][7] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[7][0] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[2][0] = { kind: 'rock', rot: 0, locked: true };
    grid[4][0] = { kind: 'rock', rot: 0, locked: true };
    grid[0][7] = { kind: 'rock', rot: 0, locked: true };
    grid[4][7] = { kind: 'rock', rot: 0, locked: true };
    grid[7][7] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-7-119',
      age: 7,
      stageNumber: 119,
      rows: 8,
      cols: 8,
      grid,
      inventory: { bridge: 1, splitter: 3, converter: 3, elbow: 5, straight: 14 },
    };
  }

  if (age === 7 && stageNumber === 124) {
    // Age 7, Stage 124: 8x8 Eternal Core — Grand 6-Target Chromatic Symphony
    const grid = emptyGrid(8, 8);
    grid[0][2] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[7][4] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[3][3] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][5] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[3][1] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[7][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[0][7] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[2][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[4][7] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[6][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[7][0] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[2][0] = { kind: 'rock', rot: 0, locked: true };
    grid[3][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][7] = { kind: 'rock', rot: 0, locked: true };
    grid[3][7] = { kind: 'rock', rot: 0, locked: true };
    grid[5][7] = { kind: 'rock', rot: 0, locked: true };
    grid[7][7] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-7-124',
      age: 7,
      stageNumber: 124,
      rows: 8,
      cols: 8,
      grid,
      inventory: { mirror: 1, splitter: 4, converter: 4, elbow: 5, straight: 7 },
    };
  }

  // =========================================================================
  // AGE 9 CELESTIAL STAGES (99, 104, 109, 114, 119, 124 — ALL 8x8!)
  // =========================================================================
  if (age === 9 && stageNumber === 99) {
    // Age 9, Stage 99: 8x8 Prism Citadel — 2 AND + 1 XOR + Mirror + Twin Portals -> 4 Targets
    const grid = emptyGrid(8, 8);
    grid[0][1] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[7][1] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[3][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[3][0] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[7][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[1][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[1][7] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[3][6] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[3][7] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[6][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[6][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][0] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[2][0] = { kind: 'rock', rot: 0, locked: true };
    grid[4][0] = { kind: 'rock', rot: 0, locked: true };
    grid[7][0] = { kind: 'rock', rot: 0, locked: true };
    grid[0][7] = { kind: 'rock', rot: 0, locked: true };
    grid[2][7] = { kind: 'rock', rot: 0, locked: true };
    grid[4][7] = { kind: 'rock', rot: 0, locked: true };
    grid[5][7] = { kind: 'rock', rot: 0, locked: true };
    grid[7][7] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-9-99',
      age: 9,
      stageNumber: 99,
      rows: 8,
      cols: 8,
      grid,
      inventory: { mirror: 1, splitter: 4, elbow: 8, straight: 7 },
    };
  }

  if (age === 9 && stageNumber === 104) {
    // Age 9, Stage 104: 8x8 Beam Cathedral — 2 AND + 2 XOR + Bridge + Converter -> 4 Targets
    const grid = emptyGrid(8, 8);
    grid[0][2] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[3][0] = { kind: 'source', rot: 1, locked: true, color: 'amber' };
    grid[1][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[1][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[6][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[6][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[1][3] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[1][4] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[6][3] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[6][4] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][3] = { kind: 'rock', rot: 0, locked: true };
    grid[7][3] = { kind: 'rock', rot: 0, locked: true };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[7][0] = { kind: 'rock', rot: 0, locked: true };
    grid[0][7] = { kind: 'rock', rot: 0, locked: true };
    grid[2][7] = { kind: 'rock', rot: 0, locked: true };
    grid[5][7] = { kind: 'rock', rot: 0, locked: true };
    grid[7][7] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-9-104',
      age: 9,
      stageNumber: 104,
      rows: 8,
      cols: 8,
      grid,
      inventory: { bridge: 1, splitter: 4, converter: 2, elbow: 12, straight: 9 },
    };
  }

  if (age === 9 && stageNumber === 109) {
    // Age 9, Stage 109: 8x8 Flux Labyrinth — 2 AND + 2 XOR + Mirror + Twin Portals + 2 Converters -> 5 Targets
    const grid = emptyGrid(8, 8);
    grid[0][1] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[7][1] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[3][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[3][0] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[7][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[1][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[1][7] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[3][6] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[3][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[6][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[6][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[4][3] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[4][4] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[5][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[2][0] = { kind: 'rock', rot: 0, locked: true };
    grid[4][0] = { kind: 'rock', rot: 0, locked: true };
    grid[7][0] = { kind: 'rock', rot: 0, locked: true };
    grid[0][7] = { kind: 'rock', rot: 0, locked: true };
    grid[2][7] = { kind: 'rock', rot: 0, locked: true };
    grid[4][7] = { kind: 'rock', rot: 0, locked: true };
    grid[5][7] = { kind: 'rock', rot: 0, locked: true };
    grid[7][7] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-9-109',
      age: 9,
      stageNumber: 109,
      rows: 8,
      cols: 8,
      grid,
      inventory: { mirror: 1, splitter: 5, converter: 2, elbow: 9, straight: 6 },
    };
  }

  if (age === 9 && stageNumber === 114) {
    // Age 9, Stage 114: 8x8 Quantum Citadel — 2 AND + 2 XOR + Mirror + Twin Portals + 3 Converters -> 5 Targets
    const grid = emptyGrid(8, 8);
    grid[0][1] = { kind: 'source', rot: 2, locked: true, color: 'amber' };
    grid[7][1] = { kind: 'source', rot: 0, locked: true, color: 'cyan' };
    grid[3][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[3][0] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[7][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[1][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[1][7] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[3][6] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[3][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[6][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[6][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[4][3] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[4][4] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[5][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[2][0] = { kind: 'rock', rot: 0, locked: true };
    grid[4][0] = { kind: 'rock', rot: 0, locked: true };
    grid[7][0] = { kind: 'rock', rot: 0, locked: true };
    grid[0][7] = { kind: 'rock', rot: 0, locked: true };
    grid[2][7] = { kind: 'rock', rot: 0, locked: true };
    grid[4][7] = { kind: 'rock', rot: 0, locked: true };
    grid[5][7] = { kind: 'rock', rot: 0, locked: true };
    grid[7][7] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-9-114',
      age: 9,
      stageNumber: 114,
      rows: 8,
      cols: 8,
      grid,
      inventory: { mirror: 1, splitter: 5, converter: 2, elbow: 9, straight: 5 },
    };
  }

  if (age === 9 && stageNumber === 119) {
    // Age 9, Stage 119: 8x8 Omni Nexus — 3 AND + 1 XOR + Mirror + Twin Portals + 2 Converters -> 5 Targets
    const grid = emptyGrid(8, 8);
    grid[0][1] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[7][1] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[3][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[3][0] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[7][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[1][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[1][7] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[3][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[3][7] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[6][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[6][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[4][3] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[4][4] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[2][0] = { kind: 'rock', rot: 0, locked: true };
    grid[4][0] = { kind: 'rock', rot: 0, locked: true };
    grid[7][0] = { kind: 'rock', rot: 0, locked: true };
    grid[0][7] = { kind: 'rock', rot: 0, locked: true };
    grid[2][7] = { kind: 'rock', rot: 0, locked: true };
    grid[4][7] = { kind: 'rock', rot: 0, locked: true };
    grid[5][7] = { kind: 'rock', rot: 0, locked: true };
    grid[7][7] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-9-119',
      age: 9,
      stageNumber: 119,
      rows: 8,
      cols: 8,
      grid,
      inventory: { mirror: 1, splitter: 6, converter: 3, elbow: 10, straight: 6 },
    };
  }

  // Age 9, Stage 124: 8x8 Eternal Core Finale — 3 AND + 2 XOR + Mirror + Twin Portals + 3 Converters -> 5 Targets
  const grid = emptyGrid(8, 8);
  grid[0][1] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
  grid[7][1] = { kind: 'source', rot: 0, locked: true, color: 'cyan' };
  grid[3][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
  grid[0][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
  grid[3][0] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
  grid[7][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
  grid[1][6] = { kind: 'and_gate', rot: 0, locked: true };
  grid[1][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
  grid[3][6] = { kind: 'and_gate', rot: 0, locked: true };
  grid[3][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
  grid[6][6] = { kind: 'and_gate', rot: 0, locked: true };
  grid[6][7] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
  grid[4][3] = { kind: 'xor_gate', rot: 0, locked: true };
  grid[4][4] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
  grid[5][2] = { kind: 'xor_gate', rot: 0, locked: true };
  grid[5][3] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
  grid[0][0] = { kind: 'rock', rot: 0, locked: true };
  grid[1][0] = { kind: 'rock', rot: 0, locked: true };
  grid[2][0] = { kind: 'rock', rot: 0, locked: true };
  grid[4][0] = { kind: 'rock', rot: 0, locked: true };
  grid[7][0] = { kind: 'rock', rot: 0, locked: true };
  grid[0][7] = { kind: 'rock', rot: 0, locked: true };
  grid[2][7] = { kind: 'rock', rot: 0, locked: true };
  grid[4][7] = { kind: 'rock', rot: 0, locked: true };
  grid[5][7] = { kind: 'rock', rot: 0, locked: true };
  grid[7][7] = { kind: 'rock', rot: 0, locked: true };
  return {
    id: 'sys-9-124',
    age: 9,
    stageNumber: 124,
    rows: 8,
    cols: 8,
    grid,
    inventory: { mirror: 1, splitter: 6, converter: 3, elbow: 11, straight: 6 },
  };
}
