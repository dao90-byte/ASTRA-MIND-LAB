import { AgeGroup } from '../types';
import type { CellData, Direction, ModuleKind, SystemStageSpec } from '../systemThinking';

export type AscensionSystemStageNumber = 69 | 74 | 79 | 84 | 89 | 94;

function emptyGrid(rows: number, cols: number): CellData[][] {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({ kind: 'empty' as ModuleKind, rot: 0 as Direction }))
  );
}

export function getAscensionSystemStage(
  age: AgeGroup,
  stageNumber: AscensionSystemStageNumber
): SystemStageSpec {
  if (age === 7 && stageNumber === 69) {
    // Age 7, Stage 69: 6x6 Prism Sigil — Mirror + Twin Portals + 2 Converters -> 4 Targets
    const grid = emptyGrid(6, 6);
    grid[0][1] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[5][4] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[2][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][3] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[3][3] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[5][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[0][5] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[2][5] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][0] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[3][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[2][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][5] = { kind: 'rock', rot: 0, locked: true };
    grid[3][5] = { kind: 'rock', rot: 0, locked: true };
    grid[5][5] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-7-69',
      age: 7,
      stageNumber: 69,
      rows: 6,
      cols: 6,
      grid,
      inventory: { mirror: 1, splitter: 2, converter: 2, elbow: 3, straight: 2 },
    };
  }

  if (age === 7 && stageNumber === 74) {
    // Age 7, Stage 74: 7x7 Beam Forge — First 7x7 Age 7 System Cathedral (4 Targets)
    const grid = emptyGrid(7, 7);
    grid[0][2] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[6][4] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[3][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][5] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[3][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[0][6] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[6][0] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[2][0] = { kind: 'rock', rot: 0, locked: true };
    grid[4][0] = { kind: 'rock', rot: 0, locked: true };
    grid[5][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][6] = { kind: 'rock', rot: 0, locked: true };
    grid[2][6] = { kind: 'rock', rot: 0, locked: true };
    grid[4][6] = { kind: 'rock', rot: 0, locked: true };
    grid[6][6] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-7-74',
      age: 7,
      stageNumber: 74,
      rows: 7,
      cols: 7,
      grid,
      inventory: { splitter: 2, converter: 1, elbow: 4, straight: 6 },
    };
  }

  if (age === 7 && stageNumber === 79) {
    // Age 7, Stage 79: 7x7 Flux Matrix — Bridge + Twin Portals + Dual Converters -> 4 Targets
    const grid = emptyGrid(7, 7);
    grid[0][3] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[3][0] = { kind: 'source', rot: 1, locked: true, color: 'amber' };
    grid[6][3] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[3][6] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[5][0] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[0][6] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[2][6] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[6][0] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[4][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[2][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][6] = { kind: 'rock', rot: 0, locked: true };
    grid[4][6] = { kind: 'rock', rot: 0, locked: true };
    grid[6][6] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-7-79',
      age: 7,
      stageNumber: 79,
      rows: 7,
      cols: 7,
      grid,
      inventory: { bridge: 1, splitter: 2, converter: 2, elbow: 5, straight: 9 },
    };
  }

  if (age === 7 && stageNumber === 84) {
    // Age 7, Stage 84: 7x7 Quantum Prism — Dual-Sided Mirror + Dual Splitters + Dual Converters -> 4 Targets
    const grid = emptyGrid(7, 7);
    grid[0][2] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[6][2] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[2][0] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[0][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[2][6] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[6][6] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[4][0] = { kind: 'rock', rot: 0, locked: true };
    grid[6][0] = { kind: 'rock', rot: 0, locked: true };
    grid[0][6] = { kind: 'rock', rot: 0, locked: true };
    grid[1][6] = { kind: 'rock', rot: 0, locked: true };
    grid[4][6] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-7-84',
      age: 7,
      stageNumber: 84,
      rows: 7,
      cols: 7,
      grid,
      inventory: { mirror: 1, splitter: 2, converter: 2, elbow: 2, straight: 9 },
    };
  }

  if (age === 7 && stageNumber === 89) {
    // Age 7, Stage 89: 7x7 Tri-Nexus — Dual-Sided Mirror + Twin Portals + Dual Converters -> 4 Targets
    const grid = emptyGrid(7, 7);
    grid[0][1] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[6][1] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[2][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][3] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[2][0] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[4][6] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[0][6] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[2][6] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[4][3] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[6][3] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[3][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][3] = { kind: 'rock', rot: 0, locked: true };
    grid[2][3] = { kind: 'rock', rot: 0, locked: true };
    grid[6][6] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-7-89',
      age: 7,
      stageNumber: 89,
      rows: 7,
      cols: 7,
      grid,
      inventory: { mirror: 1, splitter: 2, converter: 2, elbow: 2, straight: 8 },
    };
  }

  if (age === 7 && stageNumber === 94) {
    // Age 7, Stage 94: 7x7 Solaris Core — Age 7 System Finale (5 Targets!)
    const grid = emptyGrid(7, 7);
    grid[0][2] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[6][2] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[3][3] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[3][1] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[6][6] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[0][6] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[2][6] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[6][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[4][6] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[6][3] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][6] = { kind: 'rock', rot: 0, locked: true };
    grid[3][6] = { kind: 'rock', rot: 0, locked: true };
    grid[5][6] = { kind: 'rock', rot: 0, locked: true };
    grid[1][4] = { kind: 'rock', rot: 0, locked: true };
    grid[2][4] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-7-94',
      age: 7,
      stageNumber: 94,
      rows: 7,
      cols: 7,
      grid,
      inventory: { mirror: 1, splitter: 3, converter: 2, elbow: 3, straight: 9 },
    };
  }

  if (age === 9 && stageNumber === 69) {
    // Age 9, Stage 69: 7x7 Prism Sigil — 2 AND + 1 XOR Tri-Target Logic Network
    const grid = emptyGrid(7, 7);
    grid[0][1] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[6][1] = { kind: 'source', rot: 1, locked: true, color: 'amber' };
    grid[1][5] = { kind: 'and_gate', rot: 0, locked: true };
    grid[1][6] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[5][5] = { kind: 'and_gate', rot: 0, locked: true };
    grid[5][6] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][2] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[5][3] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[4][2] = { kind: 'rock', rot: 0, locked: true };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[6][0] = { kind: 'rock', rot: 0, locked: true };
    grid[0][6] = { kind: 'rock', rot: 0, locked: true };
    grid[2][6] = { kind: 'rock', rot: 0, locked: true };
    grid[4][6] = { kind: 'rock', rot: 0, locked: true };
    grid[6][6] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-9-69',
      age: 9,
      stageNumber: 69,
      rows: 7,
      cols: 7,
      grid,
      inventory: { splitter: 3, elbow: 8, straight: 7 },
    };
  }

  if (age === 9 && stageNumber === 74) {
    // Age 9, Stage 74: 8x8 Beam Forge — First 8x8 System Citadel (2 AND + 2 XOR + Bridge -> 4 Targets)
    const grid = emptyGrid(8, 8);
    grid[0][2] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[3][0] = { kind: 'source', rot: 1, locked: true, color: 'amber' };
    grid[1][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[1][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[6][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[6][7] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[1][3] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[1][4] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[6][3] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[6][4] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[0][3] = { kind: 'rock', rot: 0, locked: true };
    grid[7][3] = { kind: 'rock', rot: 0, locked: true };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[7][0] = { kind: 'rock', rot: 0, locked: true };
    grid[0][7] = { kind: 'rock', rot: 0, locked: true };
    grid[2][7] = { kind: 'rock', rot: 0, locked: true };
    grid[5][7] = { kind: 'rock', rot: 0, locked: true };
    grid[7][7] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-9-74',
      age: 9,
      stageNumber: 74,
      rows: 8,
      cols: 8,
      grid,
      inventory: { bridge: 1, splitter: 4, elbow: 12, straight: 10 },
    };
  }

  if (age === 9 && stageNumber === 79) {
    // Age 9, Stage 79: 8x8 Flux Matrix — Twin-Portal Barrier + 2 AND + 1 XOR -> 3 Targets
    const grid = emptyGrid(8, 8);
    grid[0][1] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[7][1] = { kind: 'source', rot: 0, locked: true, color: 'cyan' };
    grid[3][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[4][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[7][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[1][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[1][7] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[6][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[6][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[3][5] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[3][6] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    for (let r = 0; r < 8; r++) grid[r][3] = { kind: 'rock', rot: 0, locked: true };
    grid[4][5] = { kind: 'rock', rot: 0, locked: true };
    grid[0][7] = { kind: 'rock', rot: 0, locked: true };
    grid[7][7] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-9-79',
      age: 9,
      stageNumber: 79,
      rows: 8,
      cols: 8,
      grid,
      inventory: { splitter: 3, converter: 1, elbow: 7, straight: 5 },
    };
  }

  if (age === 9 && stageNumber === 84) {
    // Age 9, Stage 84: 8x8 Quantum Prism — Mirror + Twin Portals + 2 AND + 1 XOR -> 4 Targets
    const grid = emptyGrid(8, 8);
    grid[0][1] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[7][1] = { kind: 'source', rot: 0, locked: true, color: 'amber' };
    grid[3][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[3][0] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[5][7] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[1][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[1][7] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[6][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[6][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[4][4] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[4][5] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[6][0] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][4] = { kind: 'rock', rot: 0, locked: true };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[2][0] = { kind: 'rock', rot: 0, locked: true };
    grid[4][0] = { kind: 'rock', rot: 0, locked: true };
    grid[7][0] = { kind: 'rock', rot: 0, locked: true };
    grid[0][7] = { kind: 'rock', rot: 0, locked: true };
    grid[7][7] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-9-84',
      age: 9,
      stageNumber: 84,
      rows: 8,
      cols: 8,
      grid,
      inventory: { mirror: 1, splitter: 4, elbow: 8, straight: 6 },
    };
  }

  if (age === 9 && stageNumber === 89) {
    // Age 9, Stage 89: 8x8 Tri-Nexus — Mirror + Twin Portals + 2 Converters + 2 AND + 2 XOR -> 4 Targets
    const grid = emptyGrid(8, 8);
    grid[0][1] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
    grid[7][1] = { kind: 'source', rot: 0, locked: true, color: 'cyan' };
    grid[3][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[0][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
    grid[3][0] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[5][7] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
    grid[1][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[1][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[6][6] = { kind: 'and_gate', rot: 0, locked: true };
    grid[6][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[4][3] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[4][4] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
    grid[5][2] = { kind: 'xor_gate', rot: 0, locked: true };
    grid[5][3] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
    grid[5][4] = { kind: 'rock', rot: 0, locked: true };
    grid[4][2] = { kind: 'rock', rot: 0, locked: true };
    grid[0][0] = { kind: 'rock', rot: 0, locked: true };
    grid[1][0] = { kind: 'rock', rot: 0, locked: true };
    grid[2][0] = { kind: 'rock', rot: 0, locked: true };
    grid[4][0] = { kind: 'rock', rot: 0, locked: true };
    grid[7][0] = { kind: 'rock', rot: 0, locked: true };
    grid[0][7] = { kind: 'rock', rot: 0, locked: true };
    grid[7][7] = { kind: 'rock', rot: 0, locked: true };
    return {
      id: 'sys-9-89',
      age: 9,
      stageNumber: 89,
      rows: 8,
      cols: 8,
      grid,
      inventory: { mirror: 1, splitter: 4, converter: 2, elbow: 9, straight: 5 },
    };
  }

  // Age 9, Stage 94: 8x8 Solaris Core Grand Architecture (Mirror + Twin Portals + 2 AND + 1 XOR + 2 Converters -> 5 Targets!)
  const grid = emptyGrid(8, 8);
  grid[0][1] = { kind: 'source', rot: 2, locked: true, color: 'cyan' };
  grid[7][1] = { kind: 'source', rot: 0, locked: true, color: 'cyan' };
  grid[3][2] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
  grid[0][4] = { kind: 'portal', rot: 0, locked: true, portalId: 'A' };
  grid[3][0] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
  grid[5][7] = { kind: 'portal', rot: 0, locked: true, portalId: 'B' };
  grid[1][6] = { kind: 'and_gate', rot: 0, locked: true };
  grid[1][7] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
  grid[6][6] = { kind: 'and_gate', rot: 0, locked: true };
  grid[6][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
  grid[4][3] = { kind: 'xor_gate', rot: 0, locked: true };
  grid[4][4] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
  grid[3][7] = { kind: 'target', rot: 0, locked: true, color: 'amber' };
  grid[5][0] = { kind: 'target', rot: 0, locked: true, color: 'cyan' };
  grid[5][3] = { kind: 'rock', rot: 0, locked: true };
  grid[0][0] = { kind: 'rock', rot: 0, locked: true };
  grid[1][0] = { kind: 'rock', rot: 0, locked: true };
  grid[2][0] = { kind: 'rock', rot: 0, locked: true };
  grid[4][0] = { kind: 'rock', rot: 0, locked: true };
  grid[7][0] = { kind: 'rock', rot: 0, locked: true };
  grid[0][7] = { kind: 'rock', rot: 0, locked: true };
  grid[2][7] = { kind: 'rock', rot: 0, locked: true };
  grid[4][7] = { kind: 'rock', rot: 0, locked: true };
  grid[7][7] = { kind: 'rock', rot: 0, locked: true };
  return {
    id: 'sys-9-94',
    age: 9,
    stageNumber: 94,
    rows: 8,
    cols: 8,
    grid,
    inventory: { mirror: 1, splitter: 5, converter: 2, elbow: 7, straight: 6 },
  };
}
