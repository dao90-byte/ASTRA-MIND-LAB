import { AgeGroup } from '../types';
import type { CellData, Direction, ModuleKind, SystemStageSpec } from '../systemThinking';

export type ExtraSystemStageNumber = 39 | 44 | 49 | 54 | 59 | 64;

function emptyGrid(rows: number, cols: number): CellData[][] {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({ kind: 'empty' as ModuleKind, rot: 0 as Direction }))
  );
}

export function getExtraSystemStage(
  age: AgeGroup,
  stageNumber: ExtraSystemStageNumber
): SystemStageSpec {
  if (age === 7 && stageNumber === 39) {
    // Age 7, Stage 39: 6x6 Photon Lattice (Mirror + Bridge + Converter + Splitter -> 3 Targets)
    const grid = emptyGrid(6, 6);
    grid[0][1] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[5][4] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[2][5] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[2][0] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[0][4] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[3][0] = { kind: 'rock', rot: 0, locked: true };
    grid[5][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][5] = { kind: 'rock', rot: 0, locked: true };
    grid[3][5] = { kind: 'rock', rot: 0, locked: true };
    grid[5][5] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-7-39',
      age: 7,
      stageNumber: 39,
      rows: 6,
      cols: 6,
      grid,
      inventory: { mirror: 1, bridge: 1, splitter: 1, converter: 1, elbow: 1, straight: 7 },
    };
  }

  if (age === 7 && stageNumber === 44) {
    // Age 7, Stage 44: 6x6 Mirror Matrix (Mirror + Portal A + Bridge + Converter -> 3 Targets)
    const grid = emptyGrid(6, 6);
    grid[0][2] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[5][2] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[2][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[3][0] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[2][0] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[3][5] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[5][3] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[0][5] = { kind: 'rock', rot: 0, locked: true };
    grid[1][5] = { kind: 'rock', rot: 0, locked: true };
    grid[2][5] = { kind: 'rock', rot: 0, locked: true };
    grid[4][0] = { kind: 'rock', rot: 0, locked: true };
    grid[5][0] = { kind: 'rock', rot: 0, locked: true };
    grid[5][5] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-7-44',
      age: 7,
      stageNumber: 44,
      rows: 6,
      cols: 6,
      grid,
      inventory: { mirror: 1, bridge: 1, splitter: 1, converter: 1, straight: 6 },
    };
  }

  if (age === 7 && stageNumber === 49) {
    // Age 7, Stage 49: 6x6 Twin-Portal Chromatic Barrier (Portals A & B + 3 Converters -> 3 Targets)
    const grid = emptyGrid(6, 6);
    grid[0][0] = { kind: 'source', rot: 1, locked: true, color: 'cyan' };
    grid[0][5] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][0] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][5] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[1][1] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[3][1] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[1][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[3][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    for (let c = 0; c < 6; c++) grid[2][c] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][5] = { kind: 'rock', rot: 0, locked: true };
    grid[3][0] = { kind: 'rock', rot: 0, locked: true };
    grid[3][5] = { kind: 'rock', rot: 0, locked: true };
    grid[4][2] = { kind: 'rock', rot: 0, locked: true };
    grid[4][3] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-7-49',
      age: 7,
      stageNumber: 49,
      rows: 6,
      cols: 6,
      grid,
      inventory: { splitter: 2, converter: 3, elbow: 2, straight: 1 },
    };
  }

  if (age === 7 && stageNumber === 54) {
    // Age 7, Stage 54: 6x6 Omni-Prism Double-Mirror Symphony (4 Targets)
    const grid = emptyGrid(6, 6);
    grid[0][2] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[5][3] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[2][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[2][5] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][5] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][4] = { kind: 'rock', rot: 0, locked: true };
    grid[0][5] = { kind: 'rock', rot: 0, locked: true };
    grid[4][0] = { kind: 'rock', rot: 0, locked: true };
    grid[5][0] = { kind: 'rock', rot: 0, locked: true };
    grid[5][1] = { kind: 'rock', rot: 0, locked: true };
    grid[4][5] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-7-54',
      age: 7,
      stageNumber: 54,
      rows: 6,
      cols: 6,
      grid,
      inventory: { mirror: 2, splitter: 2, converter: 2, elbow: 3, straight: 4 },
    };
  }

  if (age === 7 && stageNumber === 59) {
    // Age 7, Stage 59: 6x6 Quantum Arc (Dual-Sided Mirror + Twin Portals A & B -> 4 Targets)
    const grid = emptyGrid(6, 6);
    grid[0][1] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[5][1] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[2][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][3] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[2][0] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[4][5] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[0][5] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[2][5] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[3][5] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][2] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][3] = { kind: 'rock', rot: 0, locked: true };
    grid[2][3] = { kind: 'rock', rot: 0, locked: true };
    grid[3][3] = { kind: 'rock', rot: 0, locked: true };
    grid[5][5] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-7-59',
      age: 7,
      stageNumber: 59,
      rows: 6,
      cols: 6,
      grid,
      inventory: { mirror: 1, splitter: 2, converter: 2, elbow: 3, straight: 3 },
    };
  }

  if (age === 7 && stageNumber === 64) {
    // Age 7, Stage 64: 6x6 Apex Lens Cathedral (Bridge + Mirror + Portal A + 2 Splitters + 2 Converters -> 4 Targets)
    const grid = emptyGrid(6, 6);
    grid[0][2] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[2][0] = { kind: 'source', rot: 1, locked: true, color: 'amber' };
    grid[5][3] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][3] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][5] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[3][5] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][5] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][3] = { kind: 'rock', rot: 0, locked: true };
    grid[1][5] = { kind: 'rock', rot: 0, locked: true };
    grid[2][5] = { kind: 'rock', rot: 0, locked: true };
    grid[4][5] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-7-64',
      age: 7,
      stageNumber: 64,
      rows: 6,
      cols: 6,
      grid,
      inventory: { bridge: 1, mirror: 1, splitter: 2, converter: 2, elbow: 4, straight: 5 },
    };
  }

  if (age === 9 && stageNumber === 39) {
    // Age 9, Stage 39: 6x6 Bridge + XOR + AND Tri-Target Synthesis
    const grid = emptyGrid(6, 6);
    grid[0][2] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[2][0] = { kind: 'source', rot: 1, locked: true, color: 'amber' };
    grid[1][4] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[1][5] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[4][4] = { kind: 'and_gate', rot: 0, locked: true };
    grid[4][5] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[5][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][4] = { kind: 'rock', rot: 0, locked: true };
    grid[0][5] = { kind: 'rock', rot: 0, locked: true };
    grid[2][5] = { kind: 'rock', rot: 0, locked: true };
    grid[3][5] = { kind: 'rock', rot: 0, locked: true };
    grid[5][5] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-9-39',
      age: 9,
      stageNumber: 39,
      rows: 6,
      cols: 6,
      grid,
      inventory: { bridge: 1, splitter: 2, elbow: 5, straight: 7 },
    };
  }

  if (age === 9 && stageNumber === 44) {
    // Age 9, Stage 44: 7x7 Dual-XOR + Central AND Gatehouse
    const grid = emptyGrid(7, 7);
    grid[0][2] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[3][0] = { kind: 'source', rot: 1, locked: true, color: 'amber' };
    grid[1][5] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[1][6] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[3][5] = { kind: 'and_gate', rot: 0, locked: true };
    grid[3][6] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][5] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[5][6] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[5][0] = { kind: 'rock', rot: 0, locked: true };
    grid[6][0] = { kind: 'rock', rot: 0, locked: true };
    grid[0][6] = { kind: 'rock', rot: 0, locked: true };
    grid[2][6] = { kind: 'rock', rot: 0, locked: true };
    grid[4][6] = { kind: 'rock', rot: 0, locked: true };
    grid[6][6] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-9-44',
      age: 9,
      stageNumber: 44,
      rows: 7,
      cols: 7,
      grid,
      inventory: { bridge: 1, splitter: 2, elbow: 9, straight: 9 },
    };
  }

  if (age === 9 && stageNumber === 49) {
    // Age 9, Stage 49: 7x7 Twin-Portal Double-AND Wall Matrix
    const grid = emptyGrid(7, 7);
    grid[0][1] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[6][1] = { kind: 'source', rot: 0, locked: true, color: 'cyan' };
    grid[2][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][3] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[4][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[6][3] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[1][5] = { kind: 'and_gate', rot: 0, locked: true };
    grid[1][6] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[5][5] = { kind: 'and_gate', rot: 0, locked: true };
    grid[5][6] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    for (let r = 1; r <= 5; r++) grid[r][3] = { kind: 'rock', rot: 0, locked: true };
    grid[3][4] = { kind: 'rock', rot: 0, locked: true };
    grid[3][5] = { kind: 'rock', rot: 0, locked: true };
    grid[3][6] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-9-49',
      age: 9,
      stageNumber: 49,
      rows: 7,
      cols: 7,
      grid,
      inventory: { splitter: 2, converter: 1, elbow: 8, straight: 3 },
    };
  }

  if (age === 9 && stageNumber === 54) {
    // Age 9, Stage 54: 7x7 Omni-Prism Mirror-Bridge-Portal Tri-Target Logic
    const grid = emptyGrid(7, 7);
    grid[0][1] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[6][1] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[3][0] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[6][6] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[1][5] = { kind: 'and_gate', rot: 0, locked: true };
    grid[1][6] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][5] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[5][6] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[0][3] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[2][0] = { kind: 'rock', rot: 0, locked: true };
    grid[4][0] = { kind: 'rock', rot: 0, locked: true };
    grid[5][0] = { kind: 'rock', rot: 0, locked: true };
    grid[4][5] = { kind: 'rock', rot: 0, locked: true };
    grid[3][6] = { kind: 'rock', rot: 0, locked: true };
    grid[4][6] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-9-54',
      age: 9,
      stageNumber: 54,
      rows: 7,
      cols: 7,
      grid,
      inventory: { mirror: 1, bridge: 1, splitter: 2, converter: 2, elbow: 5, straight: 9 },
    };
  }

  if (age === 9 && stageNumber === 59) {
    // Age 9, Stage 59: 7x7 Quantum Arc Dual-Portal Triple-Gate (2 AND + 1 XOR)
    const grid = emptyGrid(7, 7);
    grid[0][1] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[6][1] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[2][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][3] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[2][0] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[4][6] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[1][5] = { kind: 'and_gate', rot: 0, locked: true };
    grid[1][6] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[5][5] = { kind: 'and_gate', rot: 0, locked: true };
    grid[5][6] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][2] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[5][3] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[3][0] = { kind: 'rock', rot: 0, locked: true };
    grid[0][6] = { kind: 'rock', rot: 0, locked: true };
    grid[2][6] = { kind: 'rock', rot: 0, locked: true };
    grid[3][6] = { kind: 'rock', rot: 0, locked: true };
    grid[6][6] = { kind: 'rock', rot: 0, locked: true };
    grid[6][2] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-9-59',
      age: 9,
      stageNumber: 59,
      rows: 7,
      cols: 7,
      grid,
      inventory: { mirror: 1, splitter: 3, converter: 1, elbow: 7, straight: 8 },
    };
  }

  // Age 9, Stage 64: 7x7 Apex Lens Sovereign Architecture (Bridge + Mirror + Twin Portals + 2 AND + XOR -> 4 Targets)
  const grid = emptyGrid(7, 7);
  grid[0][1] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
  grid[6][1] = { kind: 'source', rot: 0, locked: true, color: 'cyan' };
  grid[2][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
  grid[0][3] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
  grid[2][0] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
  grid[4][6] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
  grid[1][5] = { kind: 'and_gate', rot: 0, locked: true };
  grid[1][6] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
  grid[5][5] = { kind: 'and_gate', rot: 0, locked: true };
  grid[5][6] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
  grid[5][2] = { kind: 'xor_gate', rot: 0, locked: true };
  grid[5][3] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
  grid[4][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
  grid[0][0] = { kind: 'rock', rot: 0, locked: true };
  grid[1][0] = { kind: 'rock', rot: 0, locked: true };
  grid[3][0] = { kind: 'rock', rot: 0, locked: true };
  grid[5][0] = { kind: 'rock', rot: 0, locked: true };
  grid[6][0] = { kind: 'rock', rot: 0, locked: true };
  grid[0][6] = { kind: 'rock', rot: 0, locked: true };
  grid[2][6] = { kind: 'rock', rot: 0, locked: true };
  grid[3][6] = { kind: 'rock', rot: 0, locked: true };
  grid[6][6] = { kind: 'rock', rot: 0, locked: true };
  grid[6][2] = { kind: 'rock', rot: 0, locked: true };
  return {
    id: 'sys-9-64',
    age: 9,
    stageNumber: 64,
    rows: 7,
    cols: 7,
    grid,
    inventory: { bridge: 1, mirror: 1, splitter: 4, converter: 2, elbow: 7, straight: 6 },
  };
}
