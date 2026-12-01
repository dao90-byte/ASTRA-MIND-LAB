import { AgeGroup } from '../types';
import type { InhibitoryStageSpec, InhibitoryTileKind } from '../inhibitoryControl';

export type AscensionInhibitoryStageNumber = 70 | 75 | 80 | 85 | 90 | 95;

function makeFloor(rows: number, cols: number): InhibitoryTileKind[][] {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => 'floor' as InhibitoryTileKind)
  );
}

export function getAscensionInhibitoryStage(
  age: AgeGroup,
  stageNumber: AscensionInhibitoryStageNumber
): InhibitoryStageSpec {
  if (age === 7 && stageNumber === 70) {
    // Age 7, Stage 70: 6x6 Chrono Shield — Coupled Switches + Fragile + Phase Gate + Twin Sentinels
    const tiles = makeFloor(6, 6);
    for (let c = 0; c < 6; c++) tiles[3][c] = 'void';
    tiles[3][2] = 'fragile';
    tiles[0][3] = 'void';
    tiles[1][3] = 'void';
    tiles[5][4] = 'switch'; // toggles GateA(2,3) & GateB(0,4)
    tiles[5][1] = 'switch'; // toggles GateA(2,3)
    tiles[2][3] = 'gate';   // GateA (open)
    tiles[1][4] = 'phase_gate';
    tiles[0][4] = 'gate';   // GateB (closed)
    tiles[0][5] = 'goal';
    tiles[1][5] = 'void';
    return {
      id: 'inh-7-70',
      age: 7,
      stageNumber: 70,
      rows: 6,
      cols: 6,
      start: { r: 5, c: 0 },
      goal: { r: 0, c: 5 },
      maxMoves: 20,
      allowWait: true,
      tiles,
      initialGatesOpen: { '2,3': true, '0,4': false },
      switches: [
        { r: 5, c: 4, targets: [{ r: 2, c: 3 }, { r: 0, c: 4 }] },
        { r: 5, c: 1, targets: [{ r: 2, c: 3 }] },
      ],
      phaseGates: [{ r: 1, c: 4, period: 2, openMod: 1 }],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 4, c: 2 }, { r: 4, c: 3 }, { r: 4, c: 2 }, { r: 4, c: 1 }],
        },
        {
          id: 's2',
          orbit: [{ r: 2, c: 5 }, { r: 2, c: 4 }, { r: 2, c: 5 }, { r: 2, c: 4 }],
        },
      ],
    };
  }

  if (age === 7 && stageNumber === 75) {
    // Age 7, Stage 75: 7x7 Warden Hex — First 7x7 Age 7 Twin-Warp + Ice Slide + Dual Sentinels
    const tiles = makeFloor(7, 7);
    for (let c = 0; c < 7; c++) {
      tiles[2][c] = 'void';
      tiles[4][c] = 'void';
    }
    tiles[6][3] = 'switch'; // opens GateA(3,4)
    tiles[5][0] = 'warp';   // -> (3,0)
    tiles[3][1] = 'ice';
    tiles[3][2] = 'ice';
    tiles[3][4] = 'gate';   // GateA
    tiles[3][6] = 'warp';   // -> (1,0)
    tiles[1][1] = 'ice';
    tiles[1][2] = 'ice';
    tiles[1][3] = 'ice';
    tiles[0][5] = 'phase_gate';
    tiles[0][6] = 'goal';
    tiles[1][6] = 'void';
    return {
      id: 'inh-7-75',
      age: 7,
      stageNumber: 75,
      rows: 7,
      cols: 7,
      start: { r: 6, c: 0 },
      goal: { r: 0, c: 6 },
      maxMoves: 18,
      allowWait: true,
      tiles,
      initialGatesOpen: { '3,4': false },
      switches: [{ r: 6, c: 3, targets: [{ r: 3, c: 4 }] }],
      warpLinks: [
        { from: { r: 5, c: 0 }, to: { r: 3, c: 0 } },
        { from: { r: 3, c: 6 }, to: { r: 1, c: 0 } },
      ],
      phaseGates: [{ r: 0, c: 5, period: 2, openMod: 1 }],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 5, c: 2 }, { r: 6, c: 2 }, { r: 5, c: 2 }, { r: 5, c: 3 }],
        },
        {
          id: 's2',
          orbit: [{ r: 1, c: 5 }, { r: 1, c: 4 }, { r: 1, c: 5 }, { r: 0, c: 4 }],
        },
      ],
    };
  }

  if (age === 7 && stageNumber === 80) {
    // Age 7, Stage 80: 7x7 Frost Gate — Twin Ice Corridors + Fragile Bridge + Twin Sentinels
    const tiles = makeFloor(7, 7);
    for (let c = 0; c < 7; c++) tiles[3][c] = 'void';
    tiles[3][5] = 'fragile';
    tiles[6][1] = 'ice';
    tiles[6][2] = 'ice';
    tiles[6][3] = 'ice';
    tiles[5][5] = 'switch'; // opens Gate(0,5)
    tiles[2][4] = 'ice';
    tiles[2][3] = 'ice';
    tiles[2][2] = 'ice';
    tiles[1][1] = 'fragile';
    tiles[0][2] = 'ice';
    tiles[0][3] = 'ice';
    tiles[0][5] = 'gate';
    tiles[0][6] = 'goal';
    tiles[1][5] = 'void';
    tiles[1][6] = 'void';
    return {
      id: 'inh-7-80',
      age: 7,
      stageNumber: 80,
      rows: 7,
      cols: 7,
      start: { r: 6, c: 0 },
      goal: { r: 0, c: 6 },
      maxMoves: 18,
      allowWait: true,
      tiles,
      initialGatesOpen: { '0,5': false },
      switches: [{ r: 5, c: 5, targets: [{ r: 0, c: 5 }] }],
      phaseGates: [],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 4, c: 5 }, { r: 4, c: 6 }, { r: 4, c: 5 }, { r: 4, c: 4 }],
        },
        {
          id: 's2',
          orbit: [{ r: 0, c: 4 }, { r: 1, c: 4 }, { r: 0, c: 4 }, { r: 0, c: 3 }],
        },
      ],
    };
  }

  if (age === 7 && stageNumber === 85) {
    // Age 7, Stage 85: 7x7 Phase Crown — Twin Phase Gates + Coupled Switch + Warp + 2 Sentinels
    const tiles = makeFloor(7, 7);
    for (let c = 0; c < 7; c++) tiles[3][c] = 'void';
    tiles[0][4] = 'void';
    tiles[1][4] = 'void';
    tiles[6][4] = 'switch'; // toggles GateA(2,4) & GateB(0,5)
    tiles[6][2] = 'switch'; // toggles GateA(2,4)
    tiles[5][0] = 'warp';   // -> (2,0)
    tiles[2][2] = 'phase_gate';
    tiles[2][4] = 'gate';   // GateA (open)
    tiles[1][5] = 'phase_gate';
    tiles[0][5] = 'gate';   // GateB (closed)
    tiles[0][6] = 'goal';
    tiles[1][6] = 'void';
    return {
      id: 'inh-7-85',
      age: 7,
      stageNumber: 85,
      rows: 7,
      cols: 7,
      start: { r: 6, c: 0 },
      goal: { r: 0, c: 6 },
      maxMoves: 22,
      allowWait: true,
      tiles,
      initialGatesOpen: { '2,4': true, '0,5': false },
      switches: [
        { r: 6, c: 4, targets: [{ r: 2, c: 4 }, { r: 0, c: 5 }] },
        { r: 6, c: 2, targets: [{ r: 2, c: 4 }] },
      ],
      warpLinks: [{ from: { r: 5, c: 0 }, to: { r: 2, c: 0 } }],
      phaseGates: [
        { r: 2, c: 2, period: 2, openMod: 0 },
        { r: 1, c: 5, period: 2, openMod: 1 },
      ],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 5, c: 3 }, { r: 6, c: 3 }, { r: 5, c: 3 }, { r: 4, c: 3 }],
        },
        {
          id: 's2',
          orbit: [{ r: 2, c: 6 }, { r: 2, c: 5 }, { r: 2, c: 6 }, { r: 2, c: 5 }],
        },
      ],
    };
  }

  if (age === 7 && stageNumber === 90) {
    // Age 7, Stage 90: 7x7 Eclipse Citadel — Twin Warps + Fragile + Ice + 3 Sentinels
    const tiles = makeFloor(7, 7);
    for (let c = 0; c < 7; c++) {
      tiles[2][c] = 'void';
      tiles[4][c] = 'void';
    }
    tiles[6][4] = 'switch'; // opens GateA(3,5) & GateB(0,5)
    tiles[5][0] = 'warp';   // -> (3,0)
    tiles[3][1] = 'ice';
    tiles[3][2] = 'ice';
    tiles[3][4] = 'fragile';
    tiles[3][5] = 'gate';   // GateA
    tiles[3][6] = 'warp';   // -> (0,0)
    tiles[0][1] = 'ice';
    tiles[0][2] = 'ice';
    tiles[0][4] = 'phase_gate';
    tiles[0][5] = 'gate';   // GateB
    tiles[0][6] = 'goal';
    tiles[1][5] = 'void';
    tiles[1][6] = 'void';
    return {
      id: 'inh-7-90',
      age: 7,
      stageNumber: 90,
      rows: 7,
      cols: 7,
      start: { r: 6, c: 0 },
      goal: { r: 0, c: 6 },
      maxMoves: 20,
      allowWait: true,
      tiles,
      initialGatesOpen: { '3,5': false, '0,5': false },
      switches: [{ r: 6, c: 4, targets: [{ r: 3, c: 5 }, { r: 0, c: 5 }] }],
      warpLinks: [
        { from: { r: 5, c: 0 }, to: { r: 3, c: 0 } },
        { from: { r: 3, c: 6 }, to: { r: 0, c: 0 } },
      ],
      phaseGates: [{ r: 0, c: 4, period: 2, openMod: 0 }],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 5, c: 2 }, { r: 6, c: 2 }, { r: 5, c: 2 }, { r: 5, c: 3 }],
        },
        {
          id: 's2',
          orbit: [{ r: 3, c: 3 }, { r: 3, c: 4 }, { r: 3, c: 3 }, { r: 3, c: 2 }],
        },
        {
          id: 's3',
          orbit: [{ r: 1, c: 3 }, { r: 0, c: 3 }, { r: 1, c: 3 }, { r: 1, c: 4 }],
        },
      ],
    };
  }

  if (age === 7 && stageNumber === 95) {
    // Age 7, Stage 95: 7x7 Apex Sentinel Finale — Coupled Switches + Twin Warps + Ice + Phase Gate + 3 Sentinels
    const tiles = makeFloor(7, 7);
    for (let c = 0; c < 7; c++) {
      tiles[2][c] = 'void';
      tiles[4][c] = 'void';
    }
    tiles[6][3] = 'switch'; // toggles GateA(3,4) & GateB(0,5)
    tiles[5][1] = 'switch'; // toggles GateA(3,4)
    tiles[5][0] = 'warp';   // -> (3,0)
    tiles[3][1] = 'ice';
    tiles[3][2] = 'ice';
    tiles[3][4] = 'gate';   // GateA (open)
    tiles[3][5] = 'fragile';
    tiles[3][6] = 'warp';   // -> (0,0)
    tiles[0][1] = 'ice';
    tiles[0][2] = 'ice';
    tiles[0][4] = 'phase_gate';
    tiles[0][5] = 'gate';   // GateB (closed)
    tiles[0][6] = 'goal';
    tiles[1][5] = 'void';
    tiles[1][6] = 'void';
    return {
      id: 'inh-7-95',
      age: 7,
      stageNumber: 95,
      rows: 7,
      cols: 7,
      start: { r: 6, c: 0 },
      goal: { r: 0, c: 6 },
      maxMoves: 22,
      allowWait: true,
      tiles,
      initialGatesOpen: { '3,4': true, '0,5': false },
      switches: [
        { r: 6, c: 3, targets: [{ r: 3, c: 4 }, { r: 0, c: 5 }] },
        { r: 5, c: 1, targets: [{ r: 3, c: 4 }] },
      ],
      warpLinks: [
        { from: { r: 5, c: 0 }, to: { r: 3, c: 0 } },
        { from: { r: 3, c: 6 }, to: { r: 0, c: 0 } },
      ],
      phaseGates: [{ r: 0, c: 4, period: 2, openMod: 1 }],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 5, c: 2 }, { r: 6, c: 2 }, { r: 5, c: 2 }, { r: 5, c: 3 }],
        },
        {
          id: 's2',
          orbit: [{ r: 3, c: 3 }, { r: 3, c: 2 }, { r: 3, c: 3 }, { r: 3, c: 4 }],
        },
        {
          id: 's3',
          orbit: [{ r: 1, c: 3 }, { r: 0, c: 3 }, { r: 1, c: 3 }, { r: 1, c: 2 }],
        },
      ],
    };
  }

  if (age === 9 && stageNumber === 70) {
    // Age 9, Stage 70: 7x7 Chrono Shield Pro — Coupled Switches + Twin Warps + Phase Gate + 3 Sentinels
    const tiles = makeFloor(7, 7);
    for (let c = 0; c < 7; c++) {
      tiles[2][c] = 'void';
      tiles[4][c] = 'void';
    }
    tiles[6][4] = 'switch'; // toggles GateA(3,5) & GateB(0,5)
    tiles[6][1] = 'switch'; // toggles GateA(3,5)
    tiles[5][0] = 'warp';   // -> (3,0)
    tiles[3][2] = 'fragile';
    tiles[3][3] = 'phase_gate';
    tiles[3][5] = 'gate';   // GateA (open)
    tiles[3][6] = 'warp';   // -> (0,0)
    tiles[0][1] = 'ice';
    tiles[0][2] = 'ice';
    tiles[0][4] = 'phase_gate';
    tiles[0][5] = 'gate';   // GateB (closed)
    tiles[0][6] = 'goal';
    tiles[1][5] = 'void';
    tiles[1][6] = 'void';
    return {
      id: 'inh-9-70',
      age: 9,
      stageNumber: 70,
      rows: 7,
      cols: 7,
      start: { r: 6, c: 0 },
      goal: { r: 0, c: 6 },
      maxMoves: 24,
      allowWait: true,
      tiles,
      initialGatesOpen: { '3,5': true, '0,5': false },
      switches: [
        { r: 6, c: 4, targets: [{ r: 3, c: 5 }, { r: 0, c: 5 }] },
        { r: 6, c: 1, targets: [{ r: 3, c: 5 }] },
      ],
      warpLinks: [
        { from: { r: 5, c: 0 }, to: { r: 3, c: 0 } },
        { from: { r: 3, c: 6 }, to: { r: 0, c: 0 } },
      ],
      phaseGates: [
        { r: 3, c: 3, period: 2, openMod: 0 },
        { r: 0, c: 4, period: 2, openMod: 1 },
      ],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 5, c: 2 }, { r: 6, c: 2 }, { r: 5, c: 2 }, { r: 5, c: 3 }],
        },
        {
          id: 's2',
          orbit: [{ r: 5, c: 4 }, { r: 6, c: 4 }, { r: 5, c: 4 }, { r: 5, c: 5 }],
        },
        {
          id: 's3',
          orbit: [{ r: 1, c: 3 }, { r: 0, c: 3 }, { r: 1, c: 3 }, { r: 1, c: 4 }],
        },
      ],
    };
  }

  if (age === 9 && stageNumber === 75) {
    // Age 9, Stage 75: 8x8 Warden Hex — First 8x8 Inhibitory Board (Twin Warps + Ice + 3 Sentinels)
    const tiles = makeFloor(8, 8);
    for (let c = 0; c < 8; c++) {
      tiles[2][c] = 'void';
      tiles[5][c] = 'void';
    }
    tiles[7][4] = 'switch'; // opens GateA(3,5) & GateB(0,6)
    tiles[7][1] = 'switch'; // toggles GateA(3,5)
    tiles[6][0] = 'warp';   // -> (4,0)
    tiles[4][1] = 'ice';
    tiles[4][2] = 'ice';
    tiles[4][3] = 'ice';
    tiles[3][5] = 'gate';   // GateA (open)
    tiles[3][7] = 'warp';   // -> (1,0)
    tiles[1][1] = 'ice';
    tiles[1][2] = 'ice';
    tiles[1][3] = 'ice';
    tiles[1][4] = 'ice';
    tiles[0][5] = 'phase_gate';
    tiles[0][6] = 'gate';   // GateB (closed)
    tiles[0][7] = 'goal';
    tiles[1][6] = 'void';
    tiles[1][7] = 'void';
    return {
      id: 'inh-9-75',
      age: 9,
      stageNumber: 75,
      rows: 8,
      cols: 8,
      start: { r: 7, c: 0 },
      goal: { r: 0, c: 7 },
      maxMoves: 24,
      allowWait: true,
      tiles,
      initialGatesOpen: { '3,5': true, '0,6': false },
      switches: [
        { r: 7, c: 4, targets: [{ r: 3, c: 5 }, { r: 0, c: 6 }] },
        { r: 7, c: 1, targets: [{ r: 3, c: 5 }] },
      ],
      warpLinks: [
        { from: { r: 6, c: 0 }, to: { r: 4, c: 0 } },
        { from: { r: 3, c: 7 }, to: { r: 1, c: 0 } },
      ],
      phaseGates: [{ r: 0, c: 5, period: 2, openMod: 0 }],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 6, c: 2 }, { r: 7, c: 2 }, { r: 6, c: 2 }, { r: 6, c: 3 }],
        },
        {
          id: 's2',
          orbit: [{ r: 3, c: 4 }, { r: 4, c: 4 }, { r: 3, c: 4 }, { r: 3, c: 3 }],
        },
        {
          id: 's3',
          orbit: [{ r: 1, c: 5 }, { r: 0, c: 4 }, { r: 1, c: 5 }, { r: 1, c: 4 }],
        },
      ],
    };
  }

  if (age === 9 && stageNumber === 80) {
    // Age 9, Stage 80: 8x8 Frost Gate Pro — Multi-Ice Labyrinth + Fragile + Dual Phase Gates + 3 Sentinels
    const tiles = makeFloor(8, 8);
    for (let c = 0; c < 8; c++) tiles[4][c] = 'void';
    tiles[4][6] = 'fragile';
    tiles[7][1] = 'ice';
    tiles[7][2] = 'ice';
    tiles[7][3] = 'ice';
    tiles[7][4] = 'ice';
    tiles[6][6] = 'switch'; // opens Gate(0,6)
    tiles[3][5] = 'ice';
    tiles[3][4] = 'ice';
    tiles[3][3] = 'ice';
    tiles[3][2] = 'ice';
    tiles[2][1] = 'phase_gate';
    tiles[1][1] = 'fragile';
    tiles[0][2] = 'ice';
    tiles[0][3] = 'ice';
    tiles[0][4] = 'ice';
    tiles[0][5] = 'phase_gate';
    tiles[0][6] = 'gate';
    tiles[0][7] = 'goal';
    tiles[1][6] = 'void';
    tiles[1][7] = 'void';
    return {
      id: 'inh-9-80',
      age: 9,
      stageNumber: 80,
      rows: 8,
      cols: 8,
      start: { r: 7, c: 0 },
      goal: { r: 0, c: 7 },
      maxMoves: 22,
      allowWait: true,
      tiles,
      initialGatesOpen: { '0,6': false },
      switches: [{ r: 6, c: 6, targets: [{ r: 0, c: 6 }] }],
      phaseGates: [
        { r: 2, c: 1, period: 2, openMod: 0 },
        { r: 0, c: 5, period: 2, openMod: 1 },
      ],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 5, c: 6 }, { r: 5, c: 7 }, { r: 5, c: 6 }, { r: 5, c: 5 }],
        },
        {
          id: 's2',
          orbit: [{ r: 3, c: 1 }, { r: 3, c: 0 }, { r: 3, c: 1 }, { r: 2, c: 0 }],
        },
        {
          id: 's3',
          orbit: [{ r: 1, c: 5 }, { r: 1, c: 4 }, { r: 1, c: 5 }, { r: 2, c: 5 }],
        },
      ],
    };
  }

  if (age === 9 && stageNumber === 85) {
    // Age 9, Stage 85: 8x8 Phase Crown Pro — Triple-Switch Coupled Locks + Warp + 3 Sentinels
    const tiles = makeFloor(8, 8);
    for (let c = 0; c < 8; c++) tiles[4][c] = 'void';
    tiles[0][5] = 'void';
    tiles[1][5] = 'void';
    tiles[2][5] = 'void';
    tiles[7][5] = 'switch'; // toggles GateA(3,5) & GateB(0,6)
    tiles[7][2] = 'switch'; // toggles GateA(3,5)
    tiles[6][0] = 'warp';   // -> (3,0)
    tiles[3][1] = 'ice';
    tiles[3][2] = 'ice';
    tiles[3][4] = 'phase_gate';
    tiles[3][5] = 'gate';   // GateA (open)
    tiles[2][6] = 'fragile';
    tiles[1][6] = 'phase_gate';
    tiles[0][6] = 'gate';   // GateB (closed)
    tiles[0][7] = 'goal';
    tiles[1][7] = 'void';
    return {
      id: 'inh-9-85',
      age: 9,
      stageNumber: 85,
      rows: 8,
      cols: 8,
      start: { r: 7, c: 0 },
      goal: { r: 0, c: 7 },
      maxMoves: 24,
      allowWait: true,
      tiles,
      initialGatesOpen: { '3,5': true, '0,6': false },
      switches: [
        { r: 7, c: 5, targets: [{ r: 3, c: 5 }, { r: 0, c: 6 }] },
        { r: 7, c: 2, targets: [{ r: 3, c: 5 }] },
      ],
      warpLinks: [{ from: { r: 6, c: 0 }, to: { r: 3, c: 0 } }],
      phaseGates: [
        { r: 3, c: 4, period: 2, openMod: 0 },
        { r: 1, c: 6, period: 2, openMod: 1 },
      ],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 6, c: 3 }, { r: 7, c: 3 }, { r: 6, c: 3 }, { r: 6, c: 4 }],
        },
        {
          id: 's2',
          orbit: [{ r: 3, c: 7 }, { r: 3, c: 6 }, { r: 3, c: 7 }, { r: 2, c: 7 }],
        },
        {
          id: 's3',
          orbit: [{ r: 5, c: 1 }, { r: 6, c: 1 }, { r: 5, c: 1 }, { r: 5, c: 2 }],
        },
      ],
    };
  }

  if (age === 9 && stageNumber === 90) {
    // Age 9, Stage 90: 8x8 Eclipse Citadel Pro — Twin Warps + Coupled Switches + Ice + 4 Sentinels!
    const tiles = makeFloor(8, 8);
    for (let c = 0; c < 8; c++) {
      tiles[2][c] = 'void';
      tiles[5][c] = 'void';
    }
    tiles[7][5] = 'switch'; // toggles GateA(3,6) & GateB(0,6)
    tiles[7][2] = 'switch'; // toggles GateA(3,6)
    tiles[6][0] = 'warp';   // -> (4,0)
    tiles[4][1] = 'ice';
    tiles[4][2] = 'ice';
    tiles[4][3] = 'ice';
    tiles[3][5] = 'fragile';
    tiles[3][6] = 'gate';   // GateA (open)
    tiles[3][7] = 'warp';   // -> (0,0)
    tiles[0][1] = 'ice';
    tiles[0][2] = 'ice';
    tiles[0][3] = 'ice';
    tiles[0][5] = 'phase_gate';
    tiles[0][6] = 'gate';   // GateB (closed)
    tiles[0][7] = 'goal';
    tiles[1][6] = 'void';
    tiles[1][7] = 'void';
    return {
      id: 'inh-9-90',
      age: 9,
      stageNumber: 90,
      rows: 8,
      cols: 8,
      start: { r: 7, c: 0 },
      goal: { r: 0, c: 7 },
      maxMoves: 28,
      allowWait: true,
      tiles,
      initialGatesOpen: { '3,6': true, '0,6': false },
      switches: [
        { r: 7, c: 5, targets: [{ r: 3, c: 6 }, { r: 0, c: 6 }] },
        { r: 7, c: 2, targets: [{ r: 3, c: 6 }] },
      ],
      warpLinks: [
        { from: { r: 6, c: 0 }, to: { r: 4, c: 0 } },
        { from: { r: 3, c: 7 }, to: { r: 0, c: 0 } },
      ],
      phaseGates: [{ r: 0, c: 5, period: 2, openMod: 0 }],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 6, c: 3 }, { r: 7, c: 3 }, { r: 6, c: 3 }, { r: 6, c: 4 }],
        },
        {
          id: 's2',
          orbit: [{ r: 4, c: 5 }, { r: 4, c: 4 }, { r: 4, c: 5 }, { r: 4, c: 6 }],
        },
        {
          id: 's3',
          orbit: [{ r: 3, c: 4 }, { r: 3, c: 3 }, { r: 3, c: 4 }, { r: 3, c: 5 }],
        },
        {
          id: 's4',
          orbit: [{ r: 1, c: 4 }, { r: 0, c: 4 }, { r: 1, c: 4 }, { r: 1, c: 5 }],
        },
      ],
    };
  }

  // Age 9, Stage 95: 8x8 Apex Sentinel Sovereign Finale — Coupled Switches + Twin Warps + Dual Phase Gates + Ice + Fragile + 4 Sentinels
  const tiles = makeFloor(8, 8);
  for (let c = 0; c < 8; c++) {
    tiles[2][c] = 'void';
    tiles[5][c] = 'void';
  }
  tiles[7][5] = 'switch'; // toggles GateA(3,6) & GateB(0,6)
  tiles[6][1] = 'switch'; // toggles GateA(3,6)
  tiles[6][0] = 'warp';   // -> (4,0)
  tiles[4][1] = 'ice';
  tiles[4][2] = 'ice';
  tiles[4][3] = 'ice';
  tiles[3][4] = 'phase_gate';
  tiles[3][5] = 'fragile';
  tiles[3][6] = 'gate';   // GateA (open)
  tiles[3][7] = 'warp';   // -> (0,0)
  tiles[0][1] = 'ice';
  tiles[0][2] = 'ice';
  tiles[0][3] = 'ice';
  tiles[0][5] = 'phase_gate';
  tiles[0][6] = 'gate';   // GateB (closed)
  tiles[0][7] = 'goal';
  tiles[1][6] = 'void';
  tiles[1][7] = 'void';
  return {
    id: 'inh-9-95',
    age: 9,
    stageNumber: 95,
    rows: 8,
    cols: 8,
    start: { r: 7, c: 0 },
    goal: { r: 0, c: 7 },
    maxMoves: 26,
    allowWait: true,
    tiles,
    initialGatesOpen: { '3,6': true, '0,6': false },
    switches: [
      { r: 7, c: 5, targets: [{ r: 3, c: 6 }, { r: 0, c: 6 }] },
      { r: 6, c: 1, targets: [{ r: 3, c: 6 }] },
    ],
    warpLinks: [
      { from: { r: 6, c: 0 }, to: { r: 4, c: 0 } },
      { from: { r: 3, c: 7 }, to: { r: 0, c: 0 } },
    ],
    phaseGates: [
      { r: 3, c: 4, period: 2, openMod: 0 },
      { r: 0, c: 5, period: 2, openMod: 1 },
    ],
    sentinels: [
      {
        id: 's1',
        orbit: [{ r: 6, c: 3 }, { r: 7, c: 3 }, { r: 6, c: 3 }, { r: 6, c: 4 }],
      },
      {
        id: 's2',
        orbit: [{ r: 4, c: 5 }, { r: 4, c: 6 }, { r: 4, c: 5 }, { r: 4, c: 4 }],
      },
      {
        id: 's3',
        orbit: [{ r: 1, c: 3 }, { r: 0, c: 4 }, { r: 1, c: 3 }, { r: 1, c: 4 }],
      },
      {
        id: 's4',
        orbit: [{ r: 3, c: 2 }, { r: 3, c: 3 }, { r: 3, c: 2 }, { r: 3, c: 1 }],
      },
    ],
  };
}
