import { AgeGroup } from '../types';
import type { InhibitoryStageSpec, InhibitoryTileKind } from '../inhibitoryControl';

export type CelestialInhibitoryStageNumber = 100 | 105 | 110 | 115 | 120 | 125;

function makeFloor(rows: number, cols: number): InhibitoryTileKind[][] {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => 'floor' as InhibitoryTileKind)
  );
}

export function getCelestialInhibitoryStage(
  age: AgeGroup,
  stageNumber: CelestialInhibitoryStageNumber
): InhibitoryStageSpec {
  // =========================================================================
  // AGE 7 CELESTIAL STAGES (100, 105, 110, 115, 120, 125)
  // =========================================================================
  if (age === 7 && stageNumber === 100) {
    // Age 7, Stage 100: 7x7 Chrono Aegis — Coupled Switches + Fragile + Twin Phase Gates + 2 Sentinels
    const tiles = makeFloor(7, 7);
    for (let c = 0; c < 7; c++) tiles[3][c] = 'void';
    tiles[3][3] = 'fragile';
    tiles[0][4] = 'void';
    tiles[1][4] = 'void';
    tiles[6][5] = 'switch'; // toggles GateA(2,4) & GateB(0,5)
    tiles[6][1] = 'switch'; // toggles GateA(2,4)
    tiles[2][4] = 'gate';   // initially open
    tiles[1][5] = 'phase_gate';
    tiles[0][5] = 'gate';   // initially closed
    tiles[0][6] = 'goal';
    tiles[1][6] = 'void';
    return {
      id: 'inh-7-100',
      age: 7,
      stageNumber: 100,
      rows: 7,
      cols: 7,
      start: { r: 6, c: 0 },
      goal: { r: 0, c: 6 },
      maxMoves: 24,
      allowWait: true,
      tiles,
      initialGatesOpen: { '2,4': true, '0,5': false },
      switches: [
        { r: 6, c: 5, targets: [{ r: 2, c: 4 }, { r: 0, c: 5 }] },
        { r: 6, c: 1, targets: [{ r: 2, c: 4 }] },
      ],
      phaseGates: [{ r: 1, c: 5, period: 2, openMod: 1 }],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 4, c: 2 }, { r: 4, c: 3 }, { r: 4, c: 4 }, { r: 4, c: 3 }],
        },
        {
          id: 's2',
          orbit: [{ r: 2, c: 6 }, { r: 2, c: 5 }, { r: 2, c: 6 }, { r: 2, c: 5 }],
        },
      ],
    };
  }

  if (age === 7 && stageNumber === 105) {
    // Age 7, Stage 105: 7x7 Warden Crest — Twin Warps + Ice Slide + Phase Gate + 2 Sentinels
    const tiles = makeFloor(7, 7);
    for (let c = 0; c < 7; c++) {
      tiles[2][c] = 'void';
      tiles[4][c] = 'void';
    }
    tiles[6][4] = 'switch'; // opens GateA(3,5)
    tiles[5][0] = 'warp';   // -> (3,0)
    tiles[3][1] = 'ice';
    tiles[3][2] = 'ice';
    tiles[3][3] = 'ice';
    tiles[3][4] = 'phase_gate';
    tiles[3][5] = 'gate';
    tiles[3][6] = 'warp';   // -> (0,0)
    tiles[0][1] = 'ice';
    tiles[0][2] = 'ice';
    tiles[0][3] = 'ice';
    tiles[0][5] = 'fragile';
    tiles[1][5] = 'void';
    tiles[0][6] = 'goal';
    return {
      id: 'inh-7-105',
      age: 7,
      stageNumber: 105,
      rows: 7,
      cols: 7,
      start: { r: 6, c: 0 },
      goal: { r: 0, c: 6 },
      maxMoves: 22,
      allowWait: true,
      tiles,
      initialGatesOpen: { '3,5': false },
      switches: [{ r: 6, c: 4, targets: [{ r: 3, c: 5 }] }],
      phaseGates: [{ r: 3, c: 4, period: 2, openMod: 1 }],
      warpLinks: [
        { from: { r: 5, c: 0 }, to: { r: 3, c: 0 } },
        { from: { r: 3, c: 6 }, to: { r: 0, c: 0 } },
      ],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 5, c: 2 }, { r: 5, c: 3 }, { r: 5, c: 4 }, { r: 5, c: 3 }],
        },
        {
          id: 's2',
          orbit: [{ r: 1, c: 3 }, { r: 1, c: 4 }, { r: 0, c: 4 }, { r: 1, c: 4 }],
        },
      ],
    };
  }

  if (age === 7 && stageNumber === 110) {
    // Age 7, Stage 110: 8x8 Frost Bastion — First 8x8 Age 7 Tactical Arena
    const tiles = makeFloor(8, 8);
    for (let c = 0; c < 8; c++) {
      tiles[2][c] = 'void';
      tiles[5][c] = 'void';
    }
    tiles[7][5] = 'switch'; // opens GateA(3,5)
    tiles[6][0] = 'warp';   // -> (4,0)
    tiles[4][1] = 'ice';
    tiles[4][2] = 'ice';
    tiles[4][3] = 'ice';
    tiles[4][4] = 'fragile';
    tiles[3][5] = 'gate';
    tiles[3][7] = 'warp';   // -> (0,0)
    tiles[0][1] = 'ice';
    tiles[0][2] = 'ice';
    tiles[0][3] = 'ice';
    tiles[0][5] = 'phase_gate';
    tiles[1][5] = 'void';
    tiles[0][7] = 'goal';
    return {
      id: 'inh-7-110',
      age: 7,
      stageNumber: 110,
      rows: 8,
      cols: 8,
      start: { r: 7, c: 0 },
      goal: { r: 0, c: 7 },
      maxMoves: 25,
      allowWait: true,
      tiles,
      initialGatesOpen: { '3,5': false },
      switches: [{ r: 7, c: 5, targets: [{ r: 3, c: 5 }] }],
      phaseGates: [{ r: 0, c: 5, period: 2, openMod: 0 }],
      warpLinks: [
        { from: { r: 6, c: 0 }, to: { r: 4, c: 0 } },
        { from: { r: 3, c: 7 }, to: { r: 0, c: 0 } },
      ],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 6, c: 3 }, { r: 6, c: 4 }, { r: 6, c: 5 }, { r: 6, c: 4 }],
        },
        {
          id: 's2',
          orbit: [{ r: 3, c: 2 }, { r: 3, c: 3 }, { r: 3, c: 4 }, { r: 3, c: 3 }],
        },
        {
          id: 's3',
          orbit: [{ r: 1, c: 6 }, { r: 0, c: 6 }, { r: 1, c: 6 }, { r: 1, c: 7 }],
        },
      ],
    };
  }

  if (age === 7 && stageNumber === 115) {
    // Age 7, Stage 115: 8x8 Phase Bastion — Dual Coupled Switches + Fragile + Twin Phase Gates + 3 Sentinels
    const tiles = makeFloor(8, 8);
    for (let c = 0; c < 8; c++) tiles[4][c] = 'void';
    tiles[4][4] = 'fragile';
    tiles[0][5] = 'void';
    tiles[1][5] = 'void';
    tiles[2][5] = 'void';
    tiles[7][6] = 'switch'; // toggles GateA(3,5) & GateB(0,6)
    tiles[7][2] = 'switch'; // toggles GateA(3,5)
    tiles[3][5] = 'gate';   // open
    tiles[2][6] = 'phase_gate';
    tiles[1][6] = 'phase_gate';
    tiles[0][6] = 'gate';   // closed
    tiles[0][7] = 'goal';
    tiles[1][7] = 'void';
    return {
      id: 'inh-7-115',
      age: 7,
      stageNumber: 115,
      rows: 8,
      cols: 8,
      start: { r: 7, c: 0 },
      goal: { r: 0, c: 7 },
      maxMoves: 28,
      allowWait: true,
      tiles,
      initialGatesOpen: { '3,5': true, '0,6': false },
      switches: [
        { r: 7, c: 6, targets: [{ r: 3, c: 5 }, { r: 0, c: 6 }] },
        { r: 7, c: 2, targets: [{ r: 3, c: 5 }] },
      ],
      phaseGates: [
        { r: 2, c: 6, period: 2, openMod: 0 },
        { r: 1, c: 6, period: 2, openMod: 1 },
      ],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 6, c: 3 }, { r: 6, c: 4 }, { r: 6, c: 5 }, { r: 6, c: 4 }],
        },
        {
          id: 's2',
          orbit: [{ r: 5, c: 4 }, { r: 5, c: 5 }, { r: 5, c: 4 }, { r: 5, c: 3 }],
        },
        {
          id: 's3',
          orbit: [{ r: 3, c: 7 }, { r: 3, c: 6 }, { r: 3, c: 7 }, { r: 2, c: 7 }],
        },
      ],
    };
  }

  if (age === 7 && stageNumber === 120) {
    // Age 7, Stage 120: 8x8 Eclipse Bastion — Twin Warps + Dual Switches + Ice + Phase Gate + 3 Sentinels
    const tiles = makeFloor(8, 8);
    for (let c = 0; c < 8; c++) {
      tiles[2][c] = 'void';
      tiles[5][c] = 'void';
    }
    tiles[7][5] = 'switch'; // opens GateA(3,6) & GateB(0,6)
    tiles[6][1] = 'switch'; // toggles GateA(3,6)
    tiles[6][0] = 'warp';   // -> (4,0)
    tiles[4][1] = 'ice';
    tiles[4][2] = 'ice';
    tiles[4][3] = 'ice';
    tiles[3][4] = 'phase_gate';
    tiles[3][5] = 'fragile';
    tiles[3][6] = 'gate';   // starts open
    tiles[3][7] = 'warp';   // -> (0,0)
    tiles[0][1] = 'ice';
    tiles[0][2] = 'ice';
    tiles[0][3] = 'ice';
    tiles[0][5] = 'phase_gate';
    tiles[1][5] = 'void';
    tiles[0][6] = 'gate';   // starts closed
    tiles[1][6] = 'void';
    tiles[0][7] = 'goal';
    return {
      id: 'inh-7-120',
      age: 7,
      stageNumber: 120,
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
        { r: 6, c: 1, targets: [{ r: 3, c: 6 }] },
      ],
      phaseGates: [
        { r: 3, c: 4, period: 2, openMod: 0 },
        { r: 0, c: 5, period: 2, openMod: 1 },
      ],
      warpLinks: [
        { from: { r: 6, c: 0 }, to: { r: 4, c: 0 } },
        { from: { r: 3, c: 7 }, to: { r: 0, c: 0 } },
      ],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 6, c: 3 }, { r: 6, c: 4 }, { r: 7, c: 4 }, { r: 6, c: 4 }],
        },
        {
          id: 's2',
          orbit: [{ r: 4, c: 5 }, { r: 4, c: 6 }, { r: 4, c: 5 }, { r: 4, c: 4 }],
        },
        {
          id: 's3',
          orbit: [{ r: 1, c: 3 }, { r: 1, c: 4 }, { r: 0, c: 4 }, { r: 1, c: 4 }],
        },
      ],
    };
  }

  if (age === 7 && stageNumber === 125) {
    // Age 7, Stage 125: 8x8 Omega Sentinel — Age 7 Final Inhibitory Gauntlet
    const tiles = makeFloor(8, 8);
    for (let c = 0; c < 8; c++) {
      tiles[2][c] = 'void';
      tiles[5][c] = 'void';
    }
    tiles[7][6] = 'switch'; // toggles GateA(3,6) & GateB(0,6)
    tiles[6][1] = 'switch'; // toggles GateA(3,6)
    tiles[6][0] = 'warp';   // -> (4,0)
    tiles[4][1] = 'ice';
    tiles[4][2] = 'ice';
    tiles[4][3] = 'ice';
    tiles[4][4] = 'fragile';
    tiles[3][5] = 'phase_gate';
    tiles[3][6] = 'gate';   // starts open
    tiles[3][7] = 'warp';   // -> (0,0)
    tiles[0][1] = 'ice';
    tiles[0][2] = 'ice';
    tiles[0][3] = 'ice';
    tiles[0][5] = 'phase_gate';
    tiles[1][5] = 'void';
    tiles[0][6] = 'gate';   // starts closed
    tiles[1][6] = 'void';
    tiles[0][7] = 'goal';
    return {
      id: 'inh-7-125',
      age: 7,
      stageNumber: 125,
      rows: 8,
      cols: 8,
      start: { r: 7, c: 0 },
      goal: { r: 0, c: 7 },
      maxMoves: 30,
      allowWait: true,
      tiles,
      initialGatesOpen: { '3,6': true, '0,6': false },
      switches: [
        { r: 7, c: 6, targets: [{ r: 3, c: 6 }, { r: 0, c: 6 }] },
        { r: 6, c: 1, targets: [{ r: 3, c: 6 }] },
      ],
      phaseGates: [
        { r: 3, c: 5, period: 3, openMod: 0 },
        { r: 0, c: 5, period: 2, openMod: 1 },
      ],
      warpLinks: [
        { from: { r: 6, c: 0 }, to: { r: 4, c: 0 } },
        { from: { r: 3, c: 7 }, to: { r: 0, c: 0 } },
      ],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 6, c: 3 }, { r: 6, c: 4 }, { r: 6, c: 5 }, { r: 6, c: 4 }],
        },
        {
          id: 's2',
          orbit: [{ r: 3, c: 2 }, { r: 3, c: 3 }, { r: 3, c: 4 }, { r: 3, c: 3 }],
        },
        {
          id: 's3',
          orbit: [{ r: 1, c: 3 }, { r: 1, c: 4 }, { r: 0, c: 4 }, { r: 1, c: 4 }],
        },
      ],
    };
  }

  // =========================================================================
  // AGE 9 CELESTIAL STAGES (100, 105, 110, 115, 120, 125 — ALL 8x8!)
  // =========================================================================
  if (age === 9 && stageNumber === 100) {
    // Age 9, Stage 100: 8x8 Chrono Aegis — Coupled Switches + 2 Phase Gates + 3 Sentinels
    const tiles = makeFloor(8, 8);
    for (let c = 0; c < 8; c++) tiles[4][c] = 'void';
    tiles[4][3] = 'fragile';
    tiles[0][5] = 'void';
    tiles[1][5] = 'void';
    tiles[2][5] = 'void';
    tiles[7][6] = 'switch'; // toggles GateA(3,5) & GateB(0,6)
    tiles[7][2] = 'switch'; // toggles GateA(3,5)
    tiles[3][5] = 'gate';   // open
    tiles[2][6] = 'phase_gate';
    tiles[1][6] = 'phase_gate';
    tiles[0][6] = 'gate';   // closed
    tiles[0][7] = 'goal';
    tiles[1][7] = 'void';
    return {
      id: 'inh-9-100',
      age: 9,
      stageNumber: 100,
      rows: 8,
      cols: 8,
      start: { r: 7, c: 0 },
      goal: { r: 0, c: 7 },
      maxMoves: 28,
      allowWait: true,
      tiles,
      initialGatesOpen: { '3,5': true, '0,6': false },
      switches: [
        { r: 7, c: 6, targets: [{ r: 3, c: 5 }, { r: 0, c: 6 }] },
        { r: 7, c: 2, targets: [{ r: 3, c: 5 }] },
      ],
      phaseGates: [
        { r: 2, c: 6, period: 3, openMod: 0 },
        { r: 1, c: 6, period: 2, openMod: 1 },
      ],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 6, c: 3 }, { r: 6, c: 4 }, { r: 6, c: 5 }, { r: 6, c: 4 }],
        },
        {
          id: 's2',
          orbit: [{ r: 5, c: 3 }, { r: 5, c: 4 }, { r: 5, c: 3 }, { r: 5, c: 2 }],
        },
        {
          id: 's3',
          orbit: [{ r: 3, c: 7 }, { r: 3, c: 6 }, { r: 3, c: 7 }, { r: 2, c: 7 }],
        },
      ],
    };
  }

  if (age === 9 && stageNumber === 105) {
    // Age 9, Stage 105: 8x8 Warden Crest — Twin Warps + Dual Ice Corridors + 2 Phase Gates + 3 Sentinels
    const tiles = makeFloor(8, 8);
    for (let c = 0; c < 8; c++) {
      tiles[2][c] = 'void';
      tiles[5][c] = 'void';
    }
    tiles[7][5] = 'switch'; // opens GateA(3,6) & GateB(0,6)
    tiles[6][1] = 'switch'; // toggles GateA(3,6)
    tiles[6][0] = 'warp';   // -> (4,0)
    tiles[4][1] = 'ice';
    tiles[4][2] = 'ice';
    tiles[4][3] = 'ice';
    tiles[4][4] = 'fragile';
    tiles[3][5] = 'phase_gate';
    tiles[3][6] = 'gate';   // open
    tiles[3][7] = 'warp';   // -> (0,0)
    tiles[0][1] = 'ice';
    tiles[0][2] = 'ice';
    tiles[0][3] = 'ice';
    tiles[0][5] = 'phase_gate';
    tiles[1][5] = 'void';
    tiles[0][6] = 'gate';   // closed
    tiles[1][6] = 'void';
    tiles[0][7] = 'goal';
    return {
      id: 'inh-9-105',
      age: 9,
      stageNumber: 105,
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
        { r: 6, c: 1, targets: [{ r: 3, c: 6 }] },
      ],
      phaseGates: [
        { r: 3, c: 5, period: 2, openMod: 0 },
        { r: 0, c: 5, period: 3, openMod: 1 },
      ],
      warpLinks: [
        { from: { r: 6, c: 0 }, to: { r: 4, c: 0 } },
        { from: { r: 3, c: 7 }, to: { r: 0, c: 0 } },
      ],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 6, c: 3 }, { r: 6, c: 4 }, { r: 7, c: 4 }, { r: 6, c: 4 }],
        },
        {
          id: 's2',
          orbit: [{ r: 3, c: 2 }, { r: 3, c: 3 }, { r: 3, c: 4 }, { r: 3, c: 3 }],
        },
        {
          id: 's3',
          orbit: [{ r: 1, c: 3 }, { r: 1, c: 4 }, { r: 0, c: 4 }, { r: 1, c: 4 }],
        },
      ],
    };
  }

  if (age === 9 && stageNumber === 110) {
    // Age 9, Stage 110: 8x8 Frost Bastion — Triple-Layer Ice + Warp + 3 Sentinels + 2 Phase Gates
    const tiles = makeFloor(8, 8);
    for (let c = 0; c < 8; c++) {
      tiles[2][c] = 'void';
      tiles[5][c] = 'void';
    }
    tiles[7][6] = 'switch'; // opens GateA(3,5) & GateB(0,6)
    tiles[7][2] = 'switch'; // toggles GateA(3,5)
    tiles[6][0] = 'warp';   // -> (4,0)
    tiles[4][1] = 'ice';
    tiles[4][2] = 'ice';
    tiles[4][3] = 'ice';
    tiles[3][4] = 'phase_gate';
    tiles[3][5] = 'gate';   // starts open
    tiles[3][6] = 'fragile';
    tiles[3][7] = 'warp';   // -> (0,0)
    tiles[0][1] = 'ice';
    tiles[0][2] = 'ice';
    tiles[0][3] = 'ice';
    tiles[0][5] = 'phase_gate';
    tiles[1][5] = 'void';
    tiles[0][6] = 'gate';   // starts closed
    tiles[1][6] = 'void';
    tiles[0][7] = 'goal';
    return {
      id: 'inh-9-110',
      age: 9,
      stageNumber: 110,
      rows: 8,
      cols: 8,
      start: { r: 7, c: 0 },
      goal: { r: 0, c: 7 },
      maxMoves: 30,
      allowWait: true,
      tiles,
      initialGatesOpen: { '3,5': true, '0,6': false },
      switches: [
        { r: 7, c: 6, targets: [{ r: 3, c: 5 }, { r: 0, c: 6 }] },
        { r: 7, c: 2, targets: [{ r: 3, c: 5 }] },
      ],
      phaseGates: [
        { r: 3, c: 4, period: 3, openMod: 1 },
        { r: 0, c: 5, period: 3, openMod: 2 },
      ],
      warpLinks: [
        { from: { r: 6, c: 0 }, to: { r: 4, c: 0 } },
        { from: { r: 3, c: 7 }, to: { r: 0, c: 0 } },
      ],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 6, c: 3 }, { r: 6, c: 4 }, { r: 6, c: 5 }, { r: 6, c: 4 }],
        },
        {
          id: 's2',
          orbit: [{ r: 4, c: 5 }, { r: 4, c: 6 }, { r: 4, c: 5 }, { r: 4, c: 4 }],
        },
        {
          id: 's3',
          orbit: [{ r: 1, c: 3 }, { r: 1, c: 4 }, { r: 0, c: 4 }, { r: 1, c: 4 }],
        },
      ],
    };
  }

  if (age === 9 && stageNumber === 115) {
    // Age 9, Stage 115: 8x8 Phase Bastion — 3 Phase Gates + Twin Warps + Coupled Switches + 4 Sentinels
    const tiles = makeFloor(8, 8);
    for (let c = 0; c < 8; c++) {
      tiles[2][c] = 'void';
      tiles[5][c] = 'void';
    }
    tiles[7][6] = 'switch'; // toggles GateA(3,6) & GateB(0,6)
    tiles[6][1] = 'switch'; // toggles GateA(3,6)
    tiles[6][0] = 'warp';   // -> (4,0)
    tiles[4][1] = 'ice';
    tiles[4][2] = 'ice';
    tiles[4][3] = 'ice';
    tiles[3][4] = 'phase_gate';
    tiles[3][5] = 'phase_gate';
    tiles[3][6] = 'gate';   // starts open
    tiles[3][7] = 'warp';   // -> (0,0)
    tiles[0][1] = 'ice';
    tiles[0][2] = 'ice';
    tiles[0][3] = 'ice';
    tiles[0][5] = 'phase_gate';
    tiles[1][5] = 'void';
    tiles[0][6] = 'gate';   // starts closed
    tiles[1][6] = 'void';
    tiles[0][7] = 'goal';
    return {
      id: 'inh-9-115',
      age: 9,
      stageNumber: 115,
      rows: 8,
      cols: 8,
      start: { r: 7, c: 0 },
      goal: { r: 0, c: 7 },
      maxMoves: 30,
      allowWait: true,
      tiles,
      initialGatesOpen: { '3,6': true, '0,6': false },
      switches: [
        { r: 7, c: 6, targets: [{ r: 3, c: 6 }, { r: 0, c: 6 }] },
        { r: 6, c: 1, targets: [{ r: 3, c: 6 }] },
      ],
      phaseGates: [
        { r: 3, c: 4, period: 2, openMod: 0 },
        { r: 3, c: 5, period: 2, openMod: 1 },
        { r: 0, c: 5, period: 3, openMod: 0 },
      ],
      warpLinks: [
        { from: { r: 6, c: 0 }, to: { r: 4, c: 0 } },
        { from: { r: 3, c: 7 }, to: { r: 0, c: 0 } },
      ],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 6, c: 3 }, { r: 6, c: 4 }, { r: 7, c: 4 }, { r: 6, c: 4 }],
        },
        {
          id: 's2',
          orbit: [{ r: 7, c: 5 }, { r: 6, c: 5 }, { r: 6, c: 6 }, { r: 6, c: 5 }],
        },
        {
          id: 's3',
          orbit: [{ r: 4, c: 5 }, { r: 4, c: 6 }, { r: 4, c: 5 }, { r: 4, c: 4 }],
        },
        {
          id: 's4',
          orbit: [{ r: 1, c: 3 }, { r: 1, c: 4 }, { r: 0, c: 4 }, { r: 1, c: 4 }],
        },
      ],
    };
  }

  if (age === 9 && stageNumber === 120) {
    // Age 9, Stage 120: 8x8 Eclipse Bastion — Dual Fragile + 3 Phase Gates + Twin Warps + 4 Sentinels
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
    tiles[4][4] = 'fragile';
    tiles[3][4] = 'phase_gate';
    tiles[3][5] = 'phase_gate';
    tiles[3][6] = 'gate';   // starts open
    tiles[3][7] = 'warp';   // -> (0,0)
    tiles[0][1] = 'ice';
    tiles[0][2] = 'ice';
    tiles[0][3] = 'ice';
    tiles[0][4] = 'fragile';
    tiles[0][5] = 'phase_gate';
    tiles[1][5] = 'void';
    tiles[0][6] = 'gate';   // starts closed
    tiles[1][6] = 'void';
    tiles[0][7] = 'goal';
    return {
      id: 'inh-9-120',
      age: 9,
      stageNumber: 120,
      rows: 8,
      cols: 8,
      start: { r: 7, c: 0 },
      goal: { r: 0, c: 7 },
      maxMoves: 30,
      allowWait: true,
      tiles,
      initialGatesOpen: { '3,6': true, '0,6': false },
      switches: [
        { r: 7, c: 5, targets: [{ r: 3, c: 6 }, { r: 0, c: 6 }] },
        { r: 6, c: 1, targets: [{ r: 3, c: 6 }] },
      ],
      phaseGates: [
        { r: 3, c: 4, period: 3, openMod: 0 },
        { r: 3, c: 5, period: 3, openMod: 1 },
        { r: 0, c: 5, period: 3, openMod: 2 },
      ],
      warpLinks: [
        { from: { r: 6, c: 0 }, to: { r: 4, c: 0 } },
        { from: { r: 3, c: 7 }, to: { r: 0, c: 0 } },
      ],
      sentinels: [
        {
          id: 's1',
          orbit: [{ r: 6, c: 3 }, { r: 6, c: 4 }, { r: 7, c: 4 }, { r: 6, c: 4 }],
        },
        {
          id: 's2',
          orbit: [{ r: 3, c: 2 }, { r: 3, c: 3 }, { r: 3, c: 2 }, { r: 3, c: 1 }],
        },
        {
          id: 's3',
          orbit: [{ r: 4, c: 5 }, { r: 4, c: 6 }, { r: 4, c: 5 }, { r: 4, c: 4 }],
        },
        {
          id: 's4',
          orbit: [{ r: 1, c: 3 }, { r: 1, c: 4 }, { r: 1, c: 3 }, { r: 1, c: 2 }],
        },
      ],
    };
  }

  // Age 9, Stage 125: 8x8 Omega Sentinel Finale — 4 Sentinels + 3 Phase Gates + Twin Warps + Dual Ice + Coupled Switches
  const tiles = makeFloor(8, 8);
  for (let c = 0; c < 8; c++) {
    tiles[2][c] = 'void';
    tiles[5][c] = 'void';
  }
  tiles[7][6] = 'switch'; // toggles GateA(3,6) & GateB(0,6)
  tiles[6][1] = 'switch'; // toggles GateA(3,6)
  tiles[6][0] = 'warp';   // -> (4,0)
  tiles[4][1] = 'ice';
  tiles[4][2] = 'ice';
  tiles[4][3] = 'ice';
  tiles[4][4] = 'fragile';
  tiles[3][4] = 'phase_gate';
  tiles[3][5] = 'phase_gate';
  tiles[3][6] = 'gate';   // starts open
  tiles[3][7] = 'warp';   // -> (0,0)
  tiles[0][1] = 'ice';
  tiles[0][2] = 'ice';
  tiles[0][3] = 'ice';
  tiles[0][5] = 'phase_gate';
  tiles[1][5] = 'void';
  tiles[0][6] = 'gate';   // starts closed
  tiles[1][6] = 'void';
  tiles[0][7] = 'goal';
  return {
    id: 'inh-9-125',
    age: 9,
    stageNumber: 125,
    rows: 8,
    cols: 8,
    start: { r: 7, c: 0 },
    goal: { r: 0, c: 7 },
    maxMoves: 32,
    allowWait: true,
    tiles,
    initialGatesOpen: { '3,6': true, '0,6': false },
    switches: [
      { r: 7, c: 6, targets: [{ r: 3, c: 6 }, { r: 0, c: 6 }] },
      { r: 6, c: 1, targets: [{ r: 3, c: 6 }] },
    ],
    phaseGates: [
      { r: 3, c: 4, period: 3, openMod: 2 },
      { r: 3, c: 5, period: 3, openMod: 0 },
      { r: 0, c: 5, period: 3, openMod: 1 },
    ],
    warpLinks: [
      { from: { r: 6, c: 0 }, to: { r: 4, c: 0 } },
      { from: { r: 3, c: 7 }, to: { r: 0, c: 0 } },
    ],
    sentinels: [
      {
        id: 's1',
        orbit: [{ r: 6, c: 3 }, { r: 6, c: 4 }, { r: 7, c: 4 }, { r: 6, c: 4 }],
      },
      {
        id: 's2',
        orbit: [{ r: 7, c: 5 }, { r: 6, c: 5 }, { r: 6, c: 6 }, { r: 6, c: 5 }],
      },
      {
        id: 's3',
        orbit: [{ r: 4, c: 5 }, { r: 4, c: 6 }, { r: 4, c: 5 }, { r: 4, c: 4 }],
      },
      {
        id: 's4',
        orbit: [{ r: 1, c: 3 }, { r: 1, c: 4 }, { r: 0, c: 4 }, { r: 1, c: 4 }],
      },
    ],
  };
}
