import { AgeGroup } from '../types';
import type { InhibitoryStageSpec, InhibitoryTileKind } from '../inhibitoryControl';

export type ExtraInhibitoryStageNumber = 40 | 45 | 50 | 55 | 60 | 65;

function makeFloor(rows: number, cols: number): InhibitoryTileKind[][] {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => 'floor' as InhibitoryTileKind)
  );
}

export function getExtraInhibitoryStage(
  age: AgeGroup,
  stageNumber: ExtraInhibitoryStageNumber
): InhibitoryStageSpec {
  if (age === 7 && stageNumber === 40) {
    // Age 7, Stage 40: 6x6 Aegis Hex — Warp + Ice Slide + Fragile Bridge + Sentinel
    const tiles = makeFloor(6, 6);
    for (let c = 0; c < 6; c++) tiles[3][c] = 'void';
    tiles[4][4] = 'void';
    tiles[4][5] = 'void';
    tiles[5][4] = 'void';
    tiles[5][5] = 'void';
    tiles[0][3] = 'void';
    tiles[1][3] = 'void';
    tiles[5][3] = 'switch'; // opens Gate (1,5)
    tiles[4][0] = 'warp';   // -> (2,0)
    tiles[2][1] = 'ice';
    tiles[2][2] = 'ice';
    tiles[2][4] = 'fragile';
    tiles[1][5] = 'gate';
    tiles[0][5] = 'goal';
    return {
      id: 'inh-7-40',
      age: 7,
      stageNumber: 40,
      rows: 6,
      cols: 6,
      start: { r: 5, c: 0 },
      goal: { r: 0, c: 5 },
      maxMoves: 16,
      allowWait: true,
      tiles,
      initialGatesOpen: { '1,5': false },
      switches: [{ r: 5, c: 3, targets: [{ r: 1, c: 5 }] }],
      warpLinks: [{ from: { r: 4, c: 0 }, to: { r: 2, c: 0 } }],
      phaseGates: [],
      sentinels: [
        {
          id: 's1',
          orbit: [
            { r: 1, c: 4 },
            { r: 2, c: 4 },
            { r: 2, c: 5 },
            { r: 2, c: 4 },
          ],
        },
      ],
    };
  }

  if (age === 7 && stageNumber === 45) {
    // Age 7, Stage 45: 6x6 Chrono Key — Coupled Switch Trap + Phase Gate + Sentinel
    const tiles = makeFloor(6, 6);
    tiles[0][3] = 'void';
    tiles[1][3] = 'void';
    tiles[2][3] = 'void';
    tiles[4][3] = 'void';
    tiles[5][3] = 'void';
    tiles[0][4] = 'void';
    tiles[1][5] = 'void';
    tiles[5][2] = 'switch'; // toggles GateA (3,3) + GateB (1,4)
    tiles[4][0] = 'switch'; // toggles GateA (3,3)
    tiles[3][3] = 'gate';   // GateA (open)
    tiles[1][4] = 'gate';   // GateB (closed)
    tiles[2][4] = 'phase_gate';
    tiles[0][5] = 'goal';
    tiles[0][4] = 'floor'; // allow (1,4)->(0,4)->(0,5)
    return {
      id: 'inh-7-45',
      age: 7,
      stageNumber: 45,
      rows: 6,
      cols: 6,
      start: { r: 5, c: 0 },
      goal: { r: 0, c: 5 },
      maxMoves: 16,
      allowWait: true,
      tiles,
      initialGatesOpen: { '3,3': true, '1,4': false },
      switches: [
        { r: 5, c: 2, targets: [{ r: 3, c: 3 }, { r: 1, c: 4 }] },
        { r: 4, c: 0, targets: [{ r: 3, c: 3 }] },
      ],
      phaseGates: [{ r: 2, c: 4, period: 2, openMod: 0 }],
      sentinels: [
        {
          id: 's1',
          orbit: [
            { r: 3, c: 4 },
            { r: 3, c: 5 },
            { r: 2, c: 5 },
            { r: 3, c: 5 },
          ],
        },
      ],
    };
  }

  if (age === 7 && stageNumber === 50) {
    // Age 7, Stage 50: 6x6 Phase Warden — Twin Warps + Dual Switches + Ice Runway
    const tiles = makeFloor(6, 6);
    for (let c = 0; c < 6; c++) tiles[1][c] = 'void';
    for (let r = 2; r <= 5; r++) {
      tiles[r][4] = 'void';
      tiles[r][5] = 'void';
    }
    tiles[4][3] = 'void';
    tiles[5][3] = 'void';
    tiles[3][3] = 'void';
    tiles[5][2] = 'switch'; // opens GateA (2,2)
    tiles[4][0] = 'warp';   // -> (2,0)
    tiles[3][1] = 'switch'; // opens GateB (0,4)
    tiles[2][2] = 'gate';
    tiles[2][3] = 'warp';   // -> (0,0)
    tiles[0][1] = 'ice';
    tiles[0][2] = 'ice';
    tiles[0][4] = 'gate';
    tiles[0][5] = 'goal';
    return {
      id: 'inh-7-50',
      age: 7,
      stageNumber: 50,
      rows: 6,
      cols: 6,
      start: { r: 5, c: 0 },
      goal: { r: 0, c: 5 },
      maxMoves: 18,
      allowWait: true,
      tiles,
      initialGatesOpen: { '2,2': false, '0,4': false },
      switches: [
        { r: 5, c: 2, targets: [{ r: 2, c: 2 }] },
        { r: 3, c: 1, targets: [{ r: 0, c: 4 }] },
      ],
      warpLinks: [
        { from: { r: 4, c: 0 }, to: { r: 2, c: 0 } },
        { from: { r: 2, c: 3 }, to: { r: 0, c: 0 } },
      ],
      phaseGates: [],
      sentinels: [
        {
          id: 's1',
          orbit: [
            { r: 0, c: 2 },
            { r: 0, c: 3 },
            { r: 0, c: 4 },
            { r: 0, c: 3 },
          ],
        },
      ],
    };
  }

  if (age === 7 && stageNumber === 55) {
    // Age 7, Stage 55: 6x6 Ice Citadel — Twin Ice Corridors + Fragile + Twin Sentinels
    const tiles = makeFloor(6, 6);
    tiles[5][0] = 'void';
    tiles[4][0] = 'void';
    tiles[3][0] = 'void';
    tiles[4][2] = 'void';
    tiles[3][2] = 'void';
    tiles[2][4] = 'void';
    tiles[3][4] = 'void';
    tiles[4][4] = 'void';
    tiles[5][4] = 'void';
    tiles[4][1] = 'ice';
    tiles[3][1] = 'ice';
    tiles[1][2] = 'ice';
    tiles[1][3] = 'ice';
    tiles[2][1] = 'fragile';
    tiles[1][5] = 'phase_gate';
    tiles[0][5] = 'goal';
    return {
      id: 'inh-7-55',
      age: 7,
      stageNumber: 55,
      rows: 6,
      cols: 6,
      start: { r: 5, c: 1 },
      goal: { r: 0, c: 5 },
      maxMoves: 13,
      allowWait: true,
      tiles,
      initialGatesOpen: {},
      switches: [],
      phaseGates: [{ r: 1, c: 5, period: 2, openMod: 0 }],
      sentinels: [
        {
          id: 's1',
          orbit: [
            { r: 2, c: 2 },
            { r: 2, c: 3 },
            { r: 1, c: 3 },
            { r: 2, c: 3 },
          ],
        },
        {
          id: 's2',
          orbit: [
            { r: 0, c: 4 },
            { r: 1, c: 4 },
            { r: 0, c: 4 },
            { r: 0, c: 3 },
          ],
        },
      ],
    };
  }

  if (age === 7 && stageNumber === 60) {
    // Age 7, Stage 60: 7x7 Titan Seal — Coupled Switches + Fragile + Ice + Twin Sentinels
    const tiles = makeFloor(7, 7);
    for (let r = 0; r < 7; r++) {
      if (r !== 3) tiles[r][3] = 'void';
    }
    tiles[0][5] = 'void';
    tiles[1][6] = 'void';
    tiles[4][4] = 'void';
    tiles[5][4] = 'void';
    tiles[6][4] = 'void';
    tiles[6][2] = 'switch'; // toggles GateA (3,3) & GateB (0,6)? No, (1,5)
    tiles[5][0] = 'switch'; // toggles GateA (3,3)
    tiles[3][3] = 'gate';   // GateA (open)
    tiles[3][4] = 'fragile';
    tiles[2][4] = 'ice';
    tiles[1][4] = 'ice';
    tiles[0][4] = 'floor';
    tiles[0][5] = 'gate';   // GateB (closed)
    tiles[0][6] = 'goal';
    return {
      id: 'inh-7-60',
      age: 7,
      stageNumber: 60,
      rows: 7,
      cols: 7,
      start: { r: 6, c: 0 },
      goal: { r: 0, c: 6 },
      maxMoves: 20,
      allowWait: true,
      tiles,
      initialGatesOpen: { '3,3': true, '0,5': false },
      switches: [
        { r: 6, c: 2, targets: [{ r: 3, c: 3 }, { r: 0, c: 5 }] },
        { r: 5, c: 0, targets: [{ r: 3, c: 3 }] },
      ],
      phaseGates: [],
      sentinels: [
        {
          id: 's1',
          orbit: [
            { r: 5, c: 1 },
            { r: 5, c: 2 },
            { r: 4, c: 2 },
            { r: 4, c: 1 },
          ],
        },
        {
          id: 's2',
          orbit: [
            { r: 3, c: 5 },
            { r: 2, c: 5 },
            { r: 1, c: 5 },
            { r: 2, c: 5 },
          ],
        },
      ],
    };
  }

  if (age === 7 && stageNumber === 65) {
    // Age 7, Stage 65: 7x7 Eclipse Warden — Twin Warps + Coupled Switches + Ice + Phase Gate + Twin Sentinels
    const tiles = makeFloor(7, 7);
    for (let c = 0; c < 7; c++) tiles[2][c] = 'void';
    for (let r = 3; r < 7; r++) tiles[r][3] = 'void';
    tiles[1][5] = 'void';
    tiles[6][2] = 'switch'; // opens GateA (4,5)
    tiles[5][0] = 'warp';   // -> (5,4)
    tiles[6][6] = 'switch'; // opens GateB (0,5)
    tiles[4][5] = 'gate';
    tiles[3][5] = 'warp';   // -> (0,0)
    tiles[0][1] = 'ice';
    tiles[0][2] = 'ice';
    tiles[0][3] = 'ice';
    tiles[0][4] = 'phase_gate';
    tiles[0][5] = 'gate';
    tiles[0][6] = 'goal';
    return {
      id: 'inh-7-65',
      age: 7,
      stageNumber: 65,
      rows: 7,
      cols: 7,
      start: { r: 6, c: 0 },
      goal: { r: 0, c: 6 },
      maxMoves: 20,
      allowWait: true,
      tiles,
      initialGatesOpen: { '4,5': false, '0,5': false },
      switches: [
        { r: 6, c: 2, targets: [{ r: 4, c: 5 }] },
        { r: 6, c: 6, targets: [{ r: 0, c: 5 }] },
      ],
      warpLinks: [
        { from: { r: 5, c: 0 }, to: { r: 5, c: 4 } },
        { from: { r: 3, c: 5 }, to: { r: 0, c: 0 } },
      ],
      phaseGates: [{ r: 0, c: 4, period: 2, openMod: 0 }],
      sentinels: [
        {
          id: 's1',
          orbit: [
            { r: 5, c: 5 },
            { r: 5, c: 6 },
            { r: 4, c: 6 },
            { r: 5, c: 6 },
          ],
        },
        {
          id: 's2',
          orbit: [
            { r: 1, c: 3 },
            { r: 0, c: 3 },
            { r: 1, c: 3 },
            { r: 1, c: 4 },
          ],
        },
      ],
    };
  }

  if (age === 9 && stageNumber === 40) {
    // Age 9, Stage 40: 6x6 Aegis Hex — Coupled Switch + Warp + Ice + Phase Gate + Twin Sentinels
    const tiles = makeFloor(6, 6);
    for (let c = 0; c < 6; c++) tiles[3][c] = 'void';
    tiles[4][4] = 'void';
    tiles[4][5] = 'void';
    tiles[5][4] = 'void';
    tiles[5][5] = 'void';
    tiles[0][3] = 'void';
    tiles[1][3] = 'void';
    tiles[5][3] = 'switch'; // toggles GateA (2,3) & GateB (0,4)
    tiles[5][1] = 'switch'; // toggles GateA (2,3)
    tiles[4][0] = 'warp';   // -> (2,0)
    tiles[2][1] = 'ice';
    tiles[2][2] = 'ice';
    tiles[2][3] = 'gate';   // GateA (open)
    tiles[1][4] = 'phase_gate';
    tiles[0][4] = 'gate';   // GateB (closed)
    tiles[0][5] = 'goal';
    tiles[1][5] = 'void';
    return {
      id: 'inh-9-40',
      age: 9,
      stageNumber: 40,
      rows: 6,
      cols: 6,
      start: { r: 5, c: 0 },
      goal: { r: 0, c: 5 },
      maxMoves: 18,
      allowWait: true,
      tiles,
      initialGatesOpen: { '2,3': true, '0,4': false },
      switches: [
        { r: 5, c: 3, targets: [{ r: 2, c: 3 }, { r: 0, c: 4 }] },
        { r: 5, c: 1, targets: [{ r: 2, c: 3 }] },
      ],
      warpLinks: [{ from: { r: 4, c: 0 }, to: { r: 2, c: 0 } }],
      phaseGates: [{ r: 1, c: 4, period: 2, openMod: 1 }],
      sentinels: [
        {
          id: 's1',
          orbit: [
            { r: 4, c: 2 },
            { r: 5, c: 2 },
            { r: 4, c: 2 },
            { r: 4, c: 3 },
          ],
        },
        {
          id: 's2',
          orbit: [
            { r: 2, c: 5 },
            { r: 2, c: 4 },
            { r: 2, c: 5 },
            { r: 2, c: 4 },
          ],
        },
      ],
    };
  }

  if (age === 9 && stageNumber === 45) {
    // Age 9, Stage 45: 6x6 Chrono Key — Triple-Gate Coupled Locks + Fragile + Twin Sentinels
    const tiles = makeFloor(6, 6);
    for (let r = 0; r < 6; r++) {
      if (r !== 2) tiles[r][3] = 'void';
    }
    tiles[0][4] = 'void';
    tiles[3][5] = 'void';
    tiles[5][2] = 'switch'; // toggles GateA(2,3) & GateB(1,5)
    tiles[3][0] = 'switch'; // toggles GateA(2,3) & GateC(1,4)
    tiles[2][3] = 'gate';   // GateA (open)
    tiles[1][4] = 'gate';   // GateC (false)
    tiles[1][5] = 'gate';   // GateB (false)
    tiles[2][4] = 'fragile';
    tiles[0][5] = 'goal';
    return {
      id: 'inh-9-45',
      age: 9,
      stageNumber: 45,
      rows: 6,
      cols: 6,
      start: { r: 5, c: 0 },
      goal: { r: 0, c: 5 },
      maxMoves: 17,
      allowWait: true,
      tiles,
      initialGatesOpen: { '2,3': true, '1,4': false, '1,5': false },
      switches: [
        { r: 5, c: 2, targets: [{ r: 2, c: 3 }, { r: 1, c: 5 }] },
        { r: 3, c: 0, targets: [{ r: 2, c: 3 }, { r: 1, c: 4 }] },
      ],
      phaseGates: [],
      sentinels: [
        {
          id: 's1',
          orbit: [
            { r: 4, c: 1 },
            { r: 4, c: 2 },
            { r: 3, c: 2 },
            { r: 3, c: 1 },
          ],
        },
        {
          id: 's2',
          orbit: [
            { r: 2, c: 4 },
            { r: 2, c: 5 },
            { r: 2, c: 4 },
            { r: 3, c: 4 },
          ],
        },
      ],
    };
  }

  if (age === 9 && stageNumber === 50) {
    // Age 9, Stage 50: 7x7 Phase Warden — 3-Island Twin-Warp + Ice + Phase Gate + Twin Sentinels
    const tiles = makeFloor(7, 7);
    for (let c = 0; c < 7; c++) tiles[2][c] = 'void';
    for (let r = 3; r < 7; r++) tiles[r][3] = 'void';
    tiles[1][5] = 'void';
    tiles[6][2] = 'switch'; // opens GateA (4,4)
    tiles[4][0] = 'warp';   // -> (6,4)
    tiles[5][6] = 'switch'; // opens GateB (0,5)
    tiles[4][4] = 'gate';
    tiles[3][4] = 'warp';   // -> (1,0)
    tiles[1][1] = 'ice';
    tiles[1][2] = 'ice';
    tiles[0][3] = 'phase_gate';
    tiles[0][5] = 'gate';
    tiles[0][6] = 'goal';
    return {
      id: 'inh-9-50',
      age: 9,
      stageNumber: 50,
      rows: 7,
      cols: 7,
      start: { r: 6, c: 0 },
      goal: { r: 0, c: 6 },
      maxMoves: 22,
      allowWait: true,
      tiles,
      initialGatesOpen: { '4,4': false, '0,5': false },
      switches: [
        { r: 6, c: 2, targets: [{ r: 4, c: 4 }] },
        { r: 5, c: 6, targets: [{ r: 0, c: 5 }] },
      ],
      warpLinks: [
        { from: { r: 4, c: 0 }, to: { r: 6, c: 4 } },
        { from: { r: 3, c: 4 }, to: { r: 1, c: 0 } },
      ],
      phaseGates: [{ r: 0, c: 3, period: 2, openMod: 1 }],
      sentinels: [
        {
          id: 's1',
          orbit: [
            { r: 5, c: 1 },
            { r: 5, c: 2 },
            { r: 4, c: 2 },
            { r: 4, c: 1 },
          ],
        },
        {
          id: 's2',
          orbit: [
            { r: 5, c: 5 },
            { r: 4, c: 5 },
            { r: 4, c: 6 },
            { r: 4, c: 5 },
          ],
        },
      ],
    };
  }

  if (age === 9 && stageNumber === 55) {
    // Age 9, Stage 55: 7x7 Ice Citadel — Dual Ice Slides + Fragile + Twin Phase Gates + 3 Sentinels
    const tiles = makeFloor(7, 7);
    tiles[6][0] = 'void';
    tiles[5][0] = 'void';
    tiles[4][0] = 'void';
    tiles[3][0] = 'void';
    tiles[5][2] = 'void';
    tiles[4][2] = 'void';
    tiles[3][2] = 'void';
    tiles[2][5] = 'void';
    tiles[3][5] = 'void';
    tiles[4][5] = 'void';
    tiles[5][5] = 'void';
    tiles[6][5] = 'void';
    tiles[5][1] = 'ice';
    tiles[4][1] = 'ice';
    tiles[3][1] = 'ice';
    tiles[2][1] = 'fragile';
    tiles[1][2] = 'ice';
    tiles[1][3] = 'ice';
    tiles[1][4] = 'ice';
    tiles[1][6] = 'phase_gate';
    tiles[0][5] = 'phase_gate';
    tiles[0][6] = 'goal';
    return {
      id: 'inh-9-55',
      age: 9,
      stageNumber: 55,
      rows: 7,
      cols: 7,
      start: { r: 6, c: 1 },
      goal: { r: 0, c: 6 },
      maxMoves: 15,
      allowWait: true,
      tiles,
      initialGatesOpen: {},
      switches: [],
      phaseGates: [
        { r: 1, c: 6, period: 2, openMod: 0 },
        { r: 0, c: 5, period: 2, openMod: 1 },
      ],
      sentinels: [
        {
          id: 's1',
          orbit: [
            { r: 2, c: 2 },
            { r: 2, c: 3 },
            { r: 2, c: 4 },
            { r: 2, c: 3 },
          ],
        },
        {
          id: 's2',
          orbit: [
            { r: 0, c: 3 },
            { r: 0, c: 4 },
            { r: 1, c: 4 },
            { r: 0, c: 4 },
          ],
        },
        {
          id: 's3',
          orbit: [
            { r: 1, c: 5 },
            { r: 0, c: 5 },
            { r: 1, c: 5 },
            { r: 1, c: 6 },
          ],
        },
      ],
    };
  }

  if (age === 9 && stageNumber === 60) {
    // Age 9, Stage 60: 7x7 Titan Seal — Coupled Switches + Fragile + Ice + Phase Gate + 3 Sentinels
    const tiles = makeFloor(7, 7);
    for (let r = 0; r < 7; r++) {
      if (r !== 3) tiles[r][3] = 'void';
    }
    tiles[1][6] = 'void';
    tiles[4][4] = 'void';
    tiles[5][4] = 'void';
    tiles[6][4] = 'void';
    tiles[6][2] = 'switch'; // toggles GateA(3,3) + GateB(0,5)
    tiles[4][0] = 'switch'; // toggles GateA(3,3)
    tiles[3][3] = 'gate';   // GateA (open)
    tiles[3][4] = 'fragile';
    tiles[2][4] = 'ice';
    tiles[1][4] = 'phase_gate';
    tiles[0][5] = 'gate';   // GateB (closed)
    tiles[0][6] = 'goal';
    return {
      id: 'inh-9-60',
      age: 9,
      stageNumber: 60,
      rows: 7,
      cols: 7,
      start: { r: 6, c: 0 },
      goal: { r: 0, c: 6 },
      maxMoves: 20,
      allowWait: true,
      tiles,
      initialGatesOpen: { '3,3': true, '0,5': false },
      switches: [
        { r: 6, c: 2, targets: [{ r: 3, c: 3 }, { r: 0, c: 5 }] },
        { r: 4, c: 0, targets: [{ r: 3, c: 3 }] },
      ],
      phaseGates: [{ r: 1, c: 4, period: 2, openMod: 0 }],
      sentinels: [
        {
          id: 's1',
          orbit: [
            { r: 5, c: 1 },
            { r: 5, c: 2 },
            { r: 4, c: 2 },
            { r: 4, c: 1 },
          ],
        },
        {
          id: 's2',
          orbit: [
            { r: 3, c: 5 },
            { r: 2, c: 5 },
            { r: 3, c: 5 },
            { r: 3, c: 6 },
          ],
        },
        {
          id: 's3',
          orbit: [
            { r: 1, c: 5 },
            { r: 1, c: 4 },
            { r: 1, c: 5 },
            { r: 2, c: 5 },
          ],
        },
      ],
    };
  }

  // Age 9, Stage 65: 7x7 Eclipse Warden Apex — Twin Warps + Coupled Switches + Fragile + Ice + Phase Gate + 3 Sentinels
  const tiles = makeFloor(7, 7);
  for (let c = 0; c < 7; c++) tiles[2][c] = 'void';
  for (let r = 3; r < 7; r++) tiles[r][3] = 'void';
  tiles[1][5] = 'void';
  tiles[6][2] = 'switch'; // toggles GateA(4,5) + GateB(0,5)
  tiles[5][2] = 'switch'; // toggles GateA(4,5) -> wait keep both needed? Let's make (6,2) toggle GateA(open)&GateC(closed), (4,0) toggle GateA!
  tiles[5][2] = 'floor';
  tiles[4][0] = 'switch'; // toggles GateA(4,5)
  tiles[5][0] = 'warp';   // -> (6,4)
  tiles[5][6] = 'fragile';
  tiles[4][5] = 'gate';   // GateA (initially open)
  tiles[3][5] = 'warp';   // -> (0,0)
  tiles[0][1] = 'ice';
  tiles[0][2] = 'ice';
  tiles[0][3] = 'ice';
  tiles[0][4] = 'phase_gate';
  tiles[0][5] = 'gate';   // GateB (initially closed)
  tiles[0][6] = 'goal';
  return {
    id: 'inh-9-65',
    age: 9,
    stageNumber: 65,
    rows: 7,
    cols: 7,
    start: { r: 6, c: 0 },
    goal: { r: 0, c: 6 },
    maxMoves: 22,
    allowWait: true,
    tiles,
    initialGatesOpen: { '4,5': true, '0,5': false },
    switches: [
      { r: 6, c: 2, targets: [{ r: 4, c: 5 }, { r: 0, c: 5 }] },
      { r: 4, c: 0, targets: [{ r: 4, c: 5 }] },
    ],
    warpLinks: [
      { from: { r: 5, c: 0 }, to: { r: 6, c: 4 } },
      { from: { r: 3, c: 5 }, to: { r: 0, c: 0 } },
    ],
    phaseGates: [{ r: 0, c: 4, period: 2, openMod: 0 }],
    sentinels: [
      {
        id: 's1',
        orbit: [
          { r: 5, c: 1 },
          { r: 5, c: 2 },
          { r: 4, c: 2 },
          { r: 4, c: 1 },
        ],
      },
      {
        id: 's2',
        orbit: [
          { r: 5, c: 5 },
          { r: 6, c: 5 },
          { r: 6, c: 6 },
          { r: 6, c: 5 },
        ],
      },
      {
        id: 's3',
        orbit: [
          { r: 1, c: 3 },
          { r: 0, c: 3 },
          { r: 1, c: 3 },
          { r: 1, c: 4 },
        ],
      },
    ],
  };
}
