import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TOTAL_STAGES,
  STAGE_DESCRIPTORS,
  createInitialProgress,
  completeStageInProgress,
  isStageUnlocked,
  hasEarnedMedal,
  saveProgress,
  loadProgress,
} from './progression';
import { CellData, SystemInventory, getSystemStage, simulateSystemGrid } from './systemThinking';
import {
  InhibitoryState,
  getInhibitoryStage,
  createInitialInhibitoryState,
  keyOf,
  stepInhibitory,
  undoInhibitory,
} from './inhibitoryControl';
import {
  getMemoryMazeStage,
  isAdjacentCoord,
  stepMemoryMaze,
  getSpatial3DStage,
  rotateVoxels,
  voxelsMatch,
} from './memorySpatial';
import {
  getSandboxStage,
  simulateFullSandboxRun,
  PlacedTool,
  SandboxToolbox,
} from './emergentSandbox';
import { StageNumber } from './types';

function assertInventoryRespected(grid: CellData[][], inventory: SystemInventory) {
  const used: Record<string, number> = {};
  for (const row of grid) {
    for (const cell of row) {
      if (!cell.locked && cell.kind !== 'empty') {
        used[cell.kind] = (used[cell.kind] ?? 0) + 1;
      }
    }
  }
  for (const [kind, count] of Object.entries(used)) {
    const avail = inventory[kind as keyof SystemInventory] ?? 0;
    assert.ok(count <= avail, `Used ${count} of ${kind}, exceeds inventory ${avail}`);
  }
}

function assertToolboxRespected(tools: PlacedTool[], toolbox: SandboxToolbox) {
  const used: Record<string, number> = {};
  for (const t of tools) {
    used[t.kind] = (used[t.kind] ?? 0) + 1;
  }
  for (const [kind, count] of Object.entries(used)) {
    const avail = toolbox[kind as keyof SandboxToolbox] ?? 0;
    assert.ok(count <= avail, `Used ${count} of ${kind}, exceeds toolbox ${avail}`);
  }
}

test('Progression unlocks strictly sequentially 1..128 and awards independent medals per age track', () => {
  let p = createInitialProgress();
  assert.equal(TOTAL_STAGES, 128);
  assert.equal(isStageUnlocked(p, 7, 1), true);
  assert.equal(isStageUnlocked(p, 7, 2), false);
  assert.equal(isStageUnlocked(p, 9, 2), false);

  for (let s = 1; s < TOTAL_STAGES; s++) {
    p = completeStageInProgress(p, 7, s as StageNumber);
    assert.equal(hasEarnedMedal(p, 7, s as StageNumber), true);
    assert.equal(isStageUnlocked(p, 7, (s + 1) as StageNumber), true);
    assert.equal(isStageUnlocked(p, 9, 2), false);
  }
  p = completeStageInProgress(p, 7, 128);
  assert.equal(p[7].earnedMedals.length, 128);
  assert.equal(p[9].earnedMedals.length, 0);
});

test('Progress persistence saves/restores medals, selectedAge, and auto-unlocks new stages after expansions', () => {
  const store = new Map<string, string>();
  const prevWindow = (globalThis as any).window;
  (globalThis as any).window = {
    localStorage: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
      removeItem: (k: string) => {
        store.delete(k);
      },
    },
  };
  try {
    // 1. Round-trip save & load with selectedAge = 9
    let p = createInitialProgress();
    p = completeStageInProgress(p, 9, 1);
    p = completeStageInProgress(p, 9, 2);
    p.selectedAge = 9;
    p.muted = true;
    saveProgress(p);

    const loaded = loadProgress();
    assert.equal(loaded.selectedAge, 9);
    assert.equal(loaded.muted, true);
    assert.equal(loaded[9].highestUnlocked, 3);
    assert.deepEqual(loaded[9].earnedMedals, [1, 2]);

    // 2. Simulate legacy save where player finished Stage 98 before Stages 99..128 existed
    const legacy = {
      7: { highestUnlocked: 98, earnedMedals: Array.from({ length: 98 }, (_, i) => i + 1) },
      9: { highestUnlocked: 1, earnedMedals: [] },
      muted: false,
    };
    store.set('astral_mind_lab_progress_v1', JSON.stringify(legacy));
    const upgraded = loadProgress();
    assert.equal(upgraded[7].highestUnlocked, 99, 'Finishing previous cap 98 must auto-unlock Stage 99');
    assert.equal(upgraded[7].earnedMedals.length, 98);
  } finally {
    if (prevWindow === undefined) {
      delete (globalThis as any).window;
    } else {
      (globalThis as any).window = prevWindow;
    }
  }
});

test('System Thinking Age 7 Stage 1 solves within inventory and fails incomplete', () => {
  const spec = getSystemStage(7, 1);
  assert.equal(simulateSystemGrid(spec.grid).won, false);

  const g = spec.grid.map((row) => row.map((c) => ({ ...c })));
  g[2][1] = { kind: 'elbow', rot: 3 }; // W-N
  g[1][1] = { kind: 'elbow', rot: 1 }; // E-S
  g[1][2] = { kind: 'straight', rot: 1 }; // E-W
  g[1][3] = { kind: 'elbow', rot: 2 }; // S-W
  g[2][3] = { kind: 'straight', rot: 0 }; // N-S
  g[3][3] = { kind: 'elbow', rot: 0 }; // N-E
  g[3][4] = { kind: 'elbow', rot: 2 }; // S-W

  assertInventoryRespected(g, spec.inventory);
  const res = simulateSystemGrid(g);
  assert.equal(res.won, true);
});

test('System Thinking Age 7 Stage 5 solves dual cyan+amber targets via splitter & converter within inventory', () => {
  const spec = getSystemStage(7, 5);
  const g = spec.grid.map((row) => row.map((c) => ({ ...c })));
  g[1][2] = { kind: 'splitter', rot: 0 };
  g[1][1] = { kind: 'straight', rot: 1 };
  g[1][0] = { kind: 'elbow', rot: 1 }; // E-S
  g[2][0] = { kind: 'straight', rot: 0 };
  g[3][0] = { kind: 'straight', rot: 0 };
  g[1][3] = { kind: 'straight', rot: 1 };
  g[1][4] = { kind: 'elbow', rot: 2 }; // S-W
  g[2][4] = { kind: 'converter', rot: 0 };
  g[3][4] = { kind: 'straight', rot: 0 };

  assertInventoryRespected(g, spec.inventory);
  const res = simulateSystemGrid(g);
  assert.equal(res.won, true);

  // Removing converter causes wrong color at Amber target
  g[2][4] = { kind: 'straight', rot: 0 };
  const wrongColorRes = simulateSystemGrid(g);
  assert.equal(wrongColorRes.won, false);
});

test('System Thinking Age 7 Stage 9 (Quantum Wormhole) and Stage 14 (Dual-Sided 45° Prism Mirror) solve within inventory', () => {
  // Stage 9: Quantum Wormhole across impenetrable rock wall
  const spec9 = getSystemStage(7, 9);
  assert.equal(simulateSystemGrid(spec9.grid).won, false);
  const g9 = spec9.grid.map((row) => row.map((c) => ({ ...c })));
  g9[0][1] = { kind: 'straight', rot: 1 };
  g9[0][2] = { kind: 'splitter', rot: 2 }; // E, S, W -> E to (0,3), S into Portal A (1,2)
  g9[0][3] = { kind: 'straight', rot: 1 }; // reaches Cyan Target (0,4)
  // Exits Portal A (3,1) going S into (4,1)
  g9[4][1] = { kind: 'elbow', rot: 0 }; // N-E
  g9[4][2] = { kind: 'converter', rot: 1 }; // E-W cyan -> amber
  g9[4][3] = { kind: 'straight', rot: 1 }; // reaches Amber Target (4,4)
  assertInventoryRespected(g9, spec9.inventory);
  assert.equal(simulateSystemGrid(g9).won, true);

  // Stage 14: Single Dual-Sided 45° Crystal Mirror at (2,2) reflects both opposing beams simultaneously
  const spec14 = getSystemStage(7, 14);
  assert.equal(simulateSystemGrid(spec14.grid).won, false);
  const g14 = spec14.grid.map((row) => row.map((c) => ({ ...c })));
  g14[1][2] = { kind: 'straight', rot: 0 }; // N-S cyan into (2,2)
  g14[3][2] = { kind: 'straight', rot: 0 }; // N-S amber into (2,2)
  g14[2][2] = { kind: 'mirror', rot: 0 }; // '/' reflects N->W (cyan) and S->E (amber)
  g14[2][1] = { kind: 'straight', rot: 1 }; // E-W into Cyan Target (2,0)
  g14[2][3] = { kind: 'straight', rot: 1 }; // E-W into Amber Target (2,4)
  assertInventoryRespected(g14, spec14.inventory);
  assert.equal(simulateSystemGrid(g14).won, true);
});

test('System Thinking Age 9 Stage 1 & Stage 5 & Stage 9 (Dual Mirror + Twin Portals) & Stage 14 (XOR + AND Synthesis) solve within inventory', () => {
  const spec1 = getSystemStage(9, 1);
  const g1 = spec1.grid.map((row) => row.map((c) => ({ ...c })));
  g1[2][1] = { kind: 'splitter', rot: 3 };
  g1[1][1] = { kind: 'elbow', rot: 1 };
  g1[1][2] = { kind: 'straight', rot: 1 };
  g1[1][3] = { kind: 'straight', rot: 1 };
  g1[1][4] = { kind: 'elbow', rot: 2 };
  g1[3][1] = { kind: 'elbow', rot: 0 };
  g1[3][2] = { kind: 'straight', rot: 1 };
  g1[3][3] = { kind: 'straight', rot: 1 };
  g1[3][4] = { kind: 'elbow', rot: 3 };
  assertInventoryRespected(g1, spec1.inventory);
  assert.equal(simulateSystemGrid(g1).won, true);

  const spec5 = getSystemStage(9, 5);
  const g5 = spec5.grid.map((row) => row.map((c) => ({ ...c })));
  g5[1][1] = { kind: 'straight', rot: 1 };
  g5[1][2] = { kind: 'bridge', rot: 0 };
  g5[1][3] = { kind: 'straight', rot: 1 };
  g5[1][4] = { kind: 'elbow', rot: 2 };
  g5[2][4] = { kind: 'straight', rot: 0 };
  g5[2][2] = { kind: 'straight', rot: 0 };
  g5[3][2] = { kind: 'straight', rot: 0 };
  g5[4][2] = { kind: 'elbow', rot: 0 };
  g5[4][3] = { kind: 'converter', rot: 1 };
  g5[4][4] = { kind: 'elbow', rot: 3 };
  assertInventoryRespected(g5, spec5.inventory);
  assert.equal(simulateSystemGrid(g5).won, true);

  // Age 9 Stage 9: Dual-Sided Prism Mirror at (2,1) + Twin Wormholes A & B + AND Gate
  const spec9 = getSystemStage(9, 9);
  const g9 = spec9.grid.map((row) => row.map((c) => ({ ...c })));
  g9[1][1] = { kind: 'converter', rot: 0 }; // N-S converts top cyan -> amber
  g9[4][1] = { kind: 'converter', rot: 0 }; // N-S converts bottom cyan -> amber
  g9[3][1] = { kind: 'straight', rot: 0 }; // N-S
  g9[2][1] = { kind: 'mirror', rot: 1 }; // '\' reflects N->E into Portal A (2,2) and S->W into Portal B (2,0)
  // Portal A exits (0,3) going E into (0,4)
  g9[0][4] = { kind: 'elbow', rot: 2 }; // S-W into AND gate N port at (1,4)
  // Portal B exits (3,5) going W into (3,4)
  g9[3][4] = { kind: 'elbow', rot: 0 }; // N-E into (2,4)
  g9[2][4] = { kind: 'straight', rot: 0 }; // N-S into AND gate S port at (1,4)
  assertInventoryRespected(g9, spec9.inventory);
  const solved9 = simulateSystemGrid(g9);
  assert.equal(solved9.andGatesState[0].fired, true);
  assert.equal(solved9.won, true);

  // Age 9 Stage 14: Exclusive Resonance (XOR Gate) + AND Gate Dual-Logic Synthesis
  const spec14 = getSystemStage(9, 14);
  const g14 = spec14.grid.map((row) => row.map((c) => ({ ...c })));
  g14[1][1] = { kind: 'splitter', rot: 2 }; // E, S, W
  g14[1][2] = { kind: 'straight', rot: 1 };
  g14[1][3] = { kind: 'straight', rot: 1 };
  g14[1][4] = { kind: 'elbow', rot: 2 }; // S-W into XOR gate N port at (2,4)
  g14[2][1] = { kind: 'straight', rot: 0 };
  g14[3][1] = { kind: 'elbow', rot: 0 }; // N-E
  g14[3][2] = { kind: 'converter', rot: 1 }; // E-W converts cyan -> amber
  g14[3][3] = { kind: 'straight', rot: 1 };
  g14[3][4] = { kind: 'elbow', rot: 2 }; // S-W into AND gate N port at (4,4)
  g14[5][2] = { kind: 'straight', rot: 1 };
  g14[5][3] = { kind: 'straight', rot: 1 };
  g14[5][4] = { kind: 'elbow', rot: 3 }; // W-N into AND gate S port at (4,4)
  assertInventoryRespected(g14, spec14.inventory);
  const solved14 = simulateSystemGrid(g14);
  assert.equal(solved14.won, true);

  // Age 7 Stage 19: Quantum Mirror-Bridge-Portal Crossover
  const spec719 = getSystemStage(7, 19);
  assert.equal(simulateSystemGrid(spec719.grid).won, false);
  const g719 = spec719.grid.map((row) => row.map((c) => ({ ...c })));
  g719[1][1] = { kind: 'straight', rot: 0 };
  g719[2][1] = { kind: 'bridge', rot: 0 };
  g719[3][1] = { kind: 'straight', rot: 0 };
  g719[2][4] = { kind: 'elbow', rot: 3 }; // N-W (Cyan exits Portal A at (1,4) going S)
  g719[2][3] = { kind: 'straight', rot: 1 };
  g719[2][2] = { kind: 'mirror', rot: 0 }; // '/' reflects E->S(cyan) and W->N(amber)
  g719[1][2] = { kind: 'straight', rot: 0 };
  g719[0][2] = { kind: 'elbow', rot: 1 }; // E-S
  g719[0][3] = { kind: 'straight', rot: 1 };
  assertInventoryRespected(g719, spec719.inventory);
  assert.equal(simulateSystemGrid(g719).won, true);

  // Age 7 Stage 24: Triple-Target Harmonic Prism
  const spec724 = getSystemStage(7, 24);
  assert.equal(simulateSystemGrid(spec724.grid).won, false);
  const g724 = spec724.grid.map((row) => row.map((c) => ({ ...c })));
  g724[1][2] = { kind: 'straight', rot: 0 };
  g724[2][2] = { kind: 'splitter', rot: 0 }; // open N,E,W -> W & E
  g724[2][1] = { kind: 'straight', rot: 1 };
  g724[2][0] = { kind: 'elbow', rot: 1 }; // E-S
  g724[3][0] = { kind: 'straight', rot: 0 };
  g724[2][3] = { kind: 'splitter', rot: 2 }; // open E,S,W -> S & E
  g724[3][3] = { kind: 'elbow', rot: 0 }; // N-E
  g724[3][4] = { kind: 'elbow', rot: 2 }; // S-W
  g724[2][4] = { kind: 'elbow', rot: 3 }; // W-N
  g724[1][4] = { kind: 'converter', rot: 0 }; // N-S cyan -> amber
  assertInventoryRespected(g724, spec724.inventory);
  assert.equal(simulateSystemGrid(g724).won, true);

  // Age 9 Stage 19: Chromatic Logic Cascade
  const spec919 = getSystemStage(9, 19);
  assert.equal(simulateSystemGrid(spec919.grid).won, false);
  const g919 = spec919.grid.map((row) => row.map((c) => ({ ...c })));
  g919[1][2] = { kind: 'straight', rot: 0 };
  g919[2][2] = { kind: 'bridge', rot: 0 };
  g919[3][2] = { kind: 'straight', rot: 0 };
  g919[4][2] = { kind: 'straight', rot: 0 };
  g919[1][4] = { kind: 'converter', rot: 0 }; // N-S cyan -> amber into XOR gate N port
  g919[2][1] = { kind: 'straight', rot: 1 };
  g919[2][3] = { kind: 'elbow', rot: 2 }; // S-W
  g919[3][3] = { kind: 'splitter', rot: 1 }; // open N,E,S
  g919[3][4] = { kind: 'elbow', rot: 2 }; // S-W into AND gate N port
  g919[4][3] = { kind: 'converter', rot: 0 }; // amber -> cyan
  g919[5][3] = { kind: 'elbow', rot: 0 }; // N-E
  g919[5][4] = { kind: 'elbow', rot: 3 }; // W-N into AND gate S port
  assertInventoryRespected(g919, spec919.inventory);
  assert.equal(simulateSystemGrid(g919).won, true);

  // Age 9 Stage 24: Twin-Portal Mirror Symphony
  const spec924 = getSystemStage(9, 24);
  assert.equal(simulateSystemGrid(spec924.grid).won, false);
  const g924 = spec924.grid.map((row) => row.map((c) => ({ ...c })));
  g924[1][1] = { kind: 'straight', rot: 0 };
  g924[2][1] = { kind: 'mirror', rot: 1 }; // '\' reflects N->E(Portal A) and S->W(Portal B)
  g924[0][4] = { kind: 'elbow', rot: 2 }; // S-W (Portal A exits (0,3) E -> S into XOR gate (1,4))
  g924[3][1] = { kind: 'straight', rot: 0 };
  g924[4][1] = { kind: 'straight', rot: 0 };
  g924[3][4] = { kind: 'elbow', rot: 1 }; // E-S (Portal B exits (3,5) going W -> S)
  g924[4][4] = { kind: 'splitter', rot: 3 }; // open N,S,W -> S(amber target) & W
  g924[4][3] = { kind: 'converter', rot: 1 }; // E-W amber -> cyan into target(4,2)
  assertInventoryRespected(g924, spec924.inventory);
  assert.equal(simulateSystemGrid(g924).won, true);

  // Age 7 Stage 29: Twin-Mirror & Converter Diamond Cross (3 Targets)
  const spec729 = getSystemStage(7, 29);
  assert.equal(simulateSystemGrid(spec729.grid).won, false);
  const g729 = spec729.grid.map((row) => row.map((c) => ({ ...c })));
  g729[1][1] = { kind: 'straight', rot: 0 };
  g729[2][1] = { kind: 'mirror', rot: 1 }; // '\' reflects N->E (cyan) and S->W (amber)
  g729[2][2] = { kind: 'straight', rot: 1 };
  g729[2][3] = { kind: 'bridge', rot: 0 };
  g729[3][3] = { kind: 'splitter', rot: 3 }; // open N, S, W
  g729[1][3] = { kind: 'converter', rot: 0 }; // N-S amber -> cyan
  g729[3][2] = { kind: 'straight', rot: 1 };
  g729[3][1] = { kind: 'elbow', rot: 0 }; // N-E
  assertInventoryRespected(g729, spec729.inventory);
  assert.equal(simulateSystemGrid(g729).won, true);

  // Age 7 Stage 34: Twin-Portal Chromatic Matrix across Obsidian Barrier
  const spec734 = getSystemStage(7, 34);
  assert.equal(simulateSystemGrid(spec734.grid).won, false);
  const g734 = spec734.grid.map((row) => row.map((c) => ({ ...c })));
  g734[0][1] = { kind: 'splitter', rot: 2 }; // open E, S, W
  g734[0][2] = { kind: 'converter', rot: 1 }; // E-W cyan -> amber
  g734[0][3] = { kind: 'splitter', rot: 2 }; // open E, S, W
  g734[4][2] = { kind: 'elbow', rot: 3 }; // W-N (Portal A exits (3,2) S -> W)
  g734[4][1] = { kind: 'straight', rot: 1 };
  g734[4][3] = { kind: 'elbow', rot: 0 }; // N-E (Portal B exits (3,3) S -> E)
  assertInventoryRespected(g734, spec734.inventory);
  assert.equal(simulateSystemGrid(g734).won, true);

  // Age 9 Stage 29: Dual-AND Chromatic Bridge Inversion
  const spec929 = getSystemStage(9, 29);
  assert.equal(simulateSystemGrid(spec929.grid).won, false);
  const g929 = spec929.grid.map((row) => row.map((c) => ({ ...c })));
  // Cyan rising up col 2 -> bridge (3,2) -> splitter (2,2) -> AND gate (1,4)
  g929[4][2] = { kind: 'straight', rot: 0 };
  g929[3][2] = { kind: 'bridge', rot: 0 };
  g929[2][2] = { kind: 'splitter', rot: 1 }; // open N, E, S
  g929[2][3] = { kind: 'straight', rot: 1 };
  g929[2][4] = { kind: 'elbow', rot: 3 }; // W-N
  g929[1][2] = { kind: 'straight', rot: 0 };
  g929[0][2] = { kind: 'elbow', rot: 1 }; // E-S
  g929[0][3] = { kind: 'straight', rot: 1 };
  g929[0][4] = { kind: 'elbow', rot: 2 }; // S-W
  // Amber dropping col 1 -> bridge (3,2) -> splitter (3,3) -> AND gate (4,4)
  g929[1][1] = { kind: 'straight', rot: 0 };
  g929[2][1] = { kind: 'straight', rot: 0 };
  g929[3][1] = { kind: 'elbow', rot: 0 }; // N-E
  g929[3][3] = { kind: 'splitter', rot: 2 }; // open E, S, W
  g929[3][4] = { kind: 'elbow', rot: 2 }; // S-W
  g929[4][3] = { kind: 'straight', rot: 0 };
  g929[5][3] = { kind: 'elbow', rot: 0 }; // N-E
  g929[5][4] = { kind: 'elbow', rot: 3 }; // W-N
  assertInventoryRespected(g929, spec929.inventory);
  assert.equal(simulateSystemGrid(g929).won, true);

  // Age 9 Stage 34: Quantum Core Tri-Logic Finale
  const spec934 = getSystemStage(9, 34);
  assert.equal(simulateSystemGrid(spec934.grid).won, false);
  const g934 = spec934.grid.map((row) => row.map((c) => ({ ...c })));
  g934[1][1] = { kind: 'straight', rot: 0 };
  g934[2][1] = { kind: 'mirror', rot: 1 }; // '\' N->E(Portal A) & S->W(Portal B)
  g934[3][1] = { kind: 'straight', rot: 0 };
  g934[4][1] = { kind: 'converter', rot: 0 }; // N-S cyan -> amber
  g934[0][4] = { kind: 'elbow', rot: 2 }; // S-W into XOR gate (1,4)
  g934[3][4] = { kind: 'splitter', rot: 2 }; // open E, S, W -> S(AND N) & W
  g934[3][3] = { kind: 'elbow', rot: 1 }; // E-S
  g934[4][3] = { kind: 'straight', rot: 0 };
  g934[5][3] = { kind: 'elbow', rot: 0 }; // N-E
  g934[5][4] = { kind: 'elbow', rot: 3 }; // W-N into AND gate (4,4)
  assertInventoryRespected(g934, spec934.inventory);
  assert.equal(simulateSystemGrid(g934).won, true);
});

test('System Thinking Stages 39, 44, 49, 54, 59, 64 solve cleanly within inventory across Age 7 and Age 9', () => {
  // Age 7 Stage 39
  const s739 = getSystemStage(7, 39);
  assert.equal(simulateSystemGrid(s739.grid).won, false);
  const g739 = s739.grid.map((r) => r.map((c) => ({ ...c })));
  g739[1][1] = { kind: 'straight', rot: 0 };
  g739[2][1] = { kind: 'mirror', rot: 1 };
  g739[2][2] = { kind: 'straight', rot: 1 };
  g739[2][3] = { kind: 'straight', rot: 1 };
  g739[2][4] = { kind: 'bridge', rot: 0 };
  g739[4][4] = { kind: 'straight', rot: 0 };
  g739[3][4] = { kind: 'splitter', rot: 3 };
  g739[1][4] = { kind: 'converter', rot: 0 };
  g739[3][3] = { kind: 'straight', rot: 1 };
  g739[3][2] = { kind: 'straight', rot: 1 };
  g739[3][1] = { kind: 'elbow', rot: 0 };
  assertInventoryRespected(g739, s739.inventory);
  assert.equal(simulateSystemGrid(g739).won, true);

  // Age 7 Stage 44
  const s744 = getSystemStage(7, 44);
  assert.equal(simulateSystemGrid(s744.grid).won, false);
  const g744 = s744.grid.map((r) => r.map((c) => ({ ...c })));
  g744[1][2] = { kind: 'straight', rot: 0 };
  g744[2][2] = { kind: 'mirror', rot: 1 };
  g744[2][3] = { kind: 'straight', rot: 1 };
  g744[3][1] = { kind: 'straight', rot: 1 };
  g744[3][2] = { kind: 'bridge', rot: 0 };
  g744[3][3] = { kind: 'splitter', rot: 2 };
  g744[3][4] = { kind: 'straight', rot: 1 };
  g744[4][3] = { kind: 'converter', rot: 0 };
  g744[4][2] = { kind: 'straight', rot: 0 };
  g744[2][1] = { kind: 'straight', rot: 1 };
  assertInventoryRespected(g744, s744.inventory);
  assert.equal(simulateSystemGrid(g744).won, true);

  // Age 7 Stage 49
  const s749 = getSystemStage(7, 49);
  assert.equal(simulateSystemGrid(s749.grid).won, false);
  const g749 = s749.grid.map((r) => r.map((c) => ({ ...c })));
  g749[0][1] = { kind: 'splitter', rot: 2 };
  g749[0][2] = { kind: 'converter', rot: 1 };
  g749[0][3] = { kind: 'straight', rot: 1 };
  g749[0][4] = { kind: 'splitter', rot: 2 };
  g749[4][1] = { kind: 'converter', rot: 0 };
  g749[5][1] = { kind: 'elbow', rot: 3 };
  g749[4][4] = { kind: 'converter', rot: 0 };
  g749[5][4] = { kind: 'elbow', rot: 0 };
  assertInventoryRespected(g749, s749.inventory);
  assert.equal(simulateSystemGrid(g749).won, true);

  // Age 7 Stage 54
  const s754 = getSystemStage(7, 54);
  assert.equal(simulateSystemGrid(s754.grid).won, false);
  const g754 = s754.grid.map((r) => r.map((c) => ({ ...c })));
  g754[1][2] = { kind: 'straight', rot: 0 };
  g754[2][2] = { kind: 'mirror', rot: 0 };
  g754[2][1] = { kind: 'splitter', rot: 0 };
  g754[1][1] = { kind: 'converter', rot: 0 };
  g754[0][1] = { kind: 'elbow', rot: 2 };
  g754[4][3] = { kind: 'straight', rot: 0 };
  g754[3][3] = { kind: 'straight', rot: 0 };
  g754[2][3] = { kind: 'mirror', rot: 0 };
  g754[2][4] = { kind: 'splitter', rot: 2 };
  g754[3][4] = { kind: 'converter', rot: 0 };
  g754[4][4] = { kind: 'straight', rot: 0 };
  g754[5][4] = { kind: 'elbow', rot: 0 };
  assertInventoryRespected(g754, s754.inventory);
  assert.equal(simulateSystemGrid(g754).won, true);

  // Age 7 Stage 59
  const s759 = getSystemStage(7, 59);
  assert.equal(simulateSystemGrid(s759.grid).won, false);
  const g759 = s759.grid.map((r) => r.map((c) => ({ ...c })));
  g759[1][1] = { kind: 'straight', rot: 0 };
  g759[2][1] = { kind: 'mirror', rot: 1 };
  g759[0][4] = { kind: 'splitter', rot: 2 };
  g759[1][4] = { kind: 'converter', rot: 0 };
  g759[2][4] = { kind: 'elbow', rot: 0 };
  g759[4][1] = { kind: 'straight', rot: 0 };
  g759[3][1] = { kind: 'straight', rot: 0 };
  g759[4][4] = { kind: 'splitter', rot: 0 };
  g759[3][4] = { kind: 'elbow', rot: 1 };
  g759[4][3] = { kind: 'converter', rot: 1 };
  g759[4][2] = { kind: 'elbow', rot: 1 };
  assertInventoryRespected(g759, s759.inventory);
  assert.equal(simulateSystemGrid(g759).won, true);

  // Age 7 Stage 64
  const s764 = getSystemStage(7, 64);
  assert.equal(simulateSystemGrid(s764.grid).won, false);
  const g764 = s764.grid.map((r) => r.map((c) => ({ ...c })));
  g764[1][2] = { kind: 'straight', rot: 0 };
  g764[2][2] = { kind: 'bridge', rot: 0 };
  g764[3][2] = { kind: 'straight', rot: 0 };
  g764[4][2] = { kind: 'straight', rot: 0 };
  g764[5][2] = { kind: 'splitter', rot: 0 };
  g764[5][1] = { kind: 'straight', rot: 1 };
  g764[0][4] = { kind: 'converter', rot: 1 };
  g764[2][1] = { kind: 'straight', rot: 1 };
  g764[2][3] = { kind: 'elbow', rot: 2 };
  g764[3][3] = { kind: 'elbow', rot: 0 };
  g764[3][4] = { kind: 'splitter', rot: 2 };
  g764[4][4] = { kind: 'converter', rot: 0 };
  g764[5][4] = { kind: 'elbow', rot: 0 };
  assertInventoryRespected(g764, s764.inventory);
  assert.equal(simulateSystemGrid(g764).won, true);

  // Age 9 Stage 39
  const s939 = getSystemStage(9, 39);
  assert.equal(simulateSystemGrid(s939.grid).won, false);
  const g939 = s939.grid.map((r) => r.map((c) => ({ ...c })));
  g939[1][2] = { kind: 'straight', rot: 0 };
  g939[2][2] = { kind: 'bridge', rot: 0 };
  g939[3][2] = { kind: 'splitter', rot: 1 };
  g939[3][3] = { kind: 'straight', rot: 1 };
  g939[3][4] = { kind: 'elbow', rot: 2 };
  g939[4][2] = { kind: 'straight', rot: 0 };
  g939[5][2] = { kind: 'splitter', rot: 0 };
  g939[5][1] = { kind: 'straight', rot: 1 };
  g939[5][3] = { kind: 'straight', rot: 1 };
  g939[5][4] = { kind: 'elbow', rot: 3 };
  g939[2][1] = { kind: 'straight', rot: 1 };
  g939[2][3] = { kind: 'straight', rot: 1 };
  g939[2][4] = { kind: 'elbow', rot: 3 };
  assertInventoryRespected(g939, s939.inventory);
  assert.equal(simulateSystemGrid(g939).won, true);

  // Age 9 Stage 44 (7x7)
  const s944 = getSystemStage(9, 44);
  assert.equal(simulateSystemGrid(s944.grid).won, false);
  const g944 = s944.grid.map((r) => r.map((c) => ({ ...c })));
  g944[1][2] = { kind: 'splitter', rot: 1 };
  g944[1][3] = { kind: 'elbow', rot: 3 };
  g944[0][3] = { kind: 'elbow', rot: 1 };
  g944[0][4] = { kind: 'straight', rot: 1 };
  g944[0][5] = { kind: 'elbow', rot: 2 };
  g944[2][2] = { kind: 'straight', rot: 0 };
  g944[3][2] = { kind: 'bridge', rot: 0 };
  g944[4][2] = { kind: 'straight', rot: 0 };
  g944[5][2] = { kind: 'straight', rot: 0 };
  g944[6][2] = { kind: 'elbow', rot: 0 };
  g944[6][3] = { kind: 'straight', rot: 1 };
  g944[6][4] = { kind: 'straight', rot: 1 };
  g944[6][5] = { kind: 'elbow', rot: 3 };
  g944[3][1] = { kind: 'straight', rot: 1 };
  g944[3][3] = { kind: 'splitter', rot: 3 };
  g944[2][3] = { kind: 'elbow', rot: 1 };
  g944[2][4] = { kind: 'straight', rot: 1 };
  g944[2][5] = { kind: 'elbow', rot: 2 };
  g944[4][3] = { kind: 'elbow', rot: 0 };
  g944[4][4] = { kind: 'straight', rot: 1 };
  g944[4][5] = { kind: 'elbow', rot: 3 };
  assertInventoryRespected(g944, s944.inventory);
  assert.equal(simulateSystemGrid(g944).won, true);

  // Age 9 Stage 49 (7x7)
  const s949 = getSystemStage(9, 49);
  assert.equal(simulateSystemGrid(s949.grid).won, false);
  const g949 = s949.grid.map((r) => r.map((c) => ({ ...c })));
  g949[1][1] = { kind: 'straight', rot: 0 };
  g949[2][1] = { kind: 'elbow', rot: 0 };
  g949[0][4] = { kind: 'splitter', rot: 2 };
  g949[0][5] = { kind: 'elbow', rot: 2 };
  g949[1][4] = { kind: 'straight', rot: 0 };
  g949[2][4] = { kind: 'elbow', rot: 0 };
  g949[2][5] = { kind: 'elbow', rot: 3 };
  g949[5][1] = { kind: 'converter', rot: 0 };
  g949[4][1] = { kind: 'elbow', rot: 1 };
  g949[6][4] = { kind: 'splitter', rot: 0 };
  g949[6][5] = { kind: 'elbow', rot: 3 };
  g949[5][4] = { kind: 'straight', rot: 0 };
  g949[4][4] = { kind: 'elbow', rot: 1 };
  g949[4][5] = { kind: 'elbow', rot: 2 };
  assertInventoryRespected(g949, s949.inventory);
  assert.equal(simulateSystemGrid(g949).won, true);

  // Age 9 Stage 54 (7x7)
  const s954 = getSystemStage(9, 54);
  assert.equal(simulateSystemGrid(s954.grid).won, false);
  const g954 = s954.grid.map((r) => r.map((c) => ({ ...c })));
  g954[1][1] = { kind: 'straight', rot: 0 };
  g954[2][1] = { kind: 'straight', rot: 0 };
  g954[3][1] = { kind: 'mirror', rot: 1 };
  g954[3][2] = { kind: 'straight', rot: 1 };
  g954[3][3] = { kind: 'splitter', rot: 0 };
  g954[2][3] = { kind: 'straight', rot: 0 };
  g954[1][3] = { kind: 'straight', rot: 0 };
  g954[3][4] = { kind: 'converter', rot: 1 };
  g954[3][5] = { kind: 'elbow', rot: 3 };
  g954[2][5] = { kind: 'splitter', rot: 3 };
  g954[2][4] = { kind: 'elbow', rot: 0 };
  g954[1][4] = { kind: 'straight', rot: 0 };
  g954[0][4] = { kind: 'elbow', rot: 1 };
  g954[0][5] = { kind: 'elbow', rot: 2 };
  g954[5][1] = { kind: 'straight', rot: 0 };
  g954[4][1] = { kind: 'straight', rot: 0 };
  g954[6][5] = { kind: 'elbow', rot: 0 };
  assertInventoryRespected(g954, s954.inventory);
  assert.equal(simulateSystemGrid(g954).won, true);

  // Age 9 Stage 59 (7x7)
  const s959 = getSystemStage(9, 59);
  assert.equal(simulateSystemGrid(s959.grid).won, false);
  const g959 = s959.grid.map((r) => r.map((c) => ({ ...c })));
  g959[1][1] = { kind: 'straight', rot: 0 };
  g959[2][1] = { kind: 'mirror', rot: 1 };
  g959[0][4] = { kind: 'splitter', rot: 2 };
  g959[0][5] = { kind: 'elbow', rot: 2 };
  g959[1][4] = { kind: 'straight', rot: 0 };
  g959[2][4] = { kind: 'splitter', rot: 1 };
  g959[2][5] = { kind: 'elbow', rot: 3 };
  g959[3][4] = { kind: 'elbow', rot: 3 };
  g959[3][3] = { kind: 'straight', rot: 1 };
  g959[3][2] = { kind: 'elbow', rot: 1 };
  g959[4][2] = { kind: 'straight', rot: 0 };
  g959[5][1] = { kind: 'straight', rot: 0 };
  g959[4][1] = { kind: 'straight', rot: 0 };
  g959[3][1] = { kind: 'straight', rot: 0 };
  g959[4][5] = { kind: 'splitter', rot: 2 };
  g959[4][4] = { kind: 'elbow', rot: 1 };
  g959[5][4] = { kind: 'straight', rot: 0 };
  g959[6][4] = { kind: 'elbow', rot: 0 };
  g959[6][5] = { kind: 'elbow', rot: 3 };
  assertInventoryRespected(g959, s959.inventory);
  assert.equal(simulateSystemGrid(g959).won, true);

  // Age 9 Stage 64 (7x7 Apex Architecture)
  const s964 = getSystemStage(9, 64);
  assert.equal(simulateSystemGrid(s964.grid).won, false);
  const g964 = s964.grid.map((r) => r.map((c) => ({ ...c })));
  g964[1][1] = { kind: 'straight', rot: 0 };
  g964[2][1] = { kind: 'mirror', rot: 1 };
  g964[0][4] = { kind: 'splitter', rot: 2 };
  g964[0][5] = { kind: 'elbow', rot: 2 };
  g964[1][4] = { kind: 'straight', rot: 0 };
  g964[2][4] = { kind: 'splitter', rot: 1 };
  g964[2][5] = { kind: 'elbow', rot: 3 };
  g964[3][4] = { kind: 'elbow', rot: 3 };
  g964[3][3] = { kind: 'straight', rot: 1 };
  g964[3][2] = { kind: 'elbow', rot: 1 };
  g964[4][2] = { kind: 'straight', rot: 0 };
  g964[5][1] = { kind: 'straight', rot: 0 };
  g964[4][1] = { kind: 'splitter', rot: 3 };
  g964[3][1] = { kind: 'converter', rot: 0 };
  g964[4][5] = { kind: 'splitter', rot: 2 };
  g964[4][4] = { kind: 'elbow', rot: 1 };
  g964[5][4] = { kind: 'straight', rot: 0 };
  g964[6][4] = { kind: 'elbow', rot: 0 };
  g964[6][5] = { kind: 'elbow', rot: 3 };
  assertInventoryRespected(g964, s964.inventory);
  assert.equal(simulateSystemGrid(g964).won, true);
});

test('System Thinking Ascension Stages 69, 74, 79, 84, 89, 94 solve cleanly within inventory across Age 7 and Age 9', () => {
  type Placement = [number, number, 'straight' | 'elbow' | 'splitter' | 'mirror' | 'bridge' | 'converter', 0 | 1 | 2 | 3];
  const S = 'straight' as const;
  const E = 'elbow' as const;
  const Sp = 'splitter' as const;
  const M = 'mirror' as const;
  const B = 'bridge' as const;
  const C = 'converter' as const;

  const solutions: Array<{ age: 7 | 9; stage: 69 | 74 | 79 | 84 | 89 | 94; placements: Placement[] }> = [
    {
      age: 7,
      stage: 69,
      placements: [
        [1, 1, S, 0], [2, 1, M, 1], [0, 4, Sp, 2], [1, 4, C, 0], [2, 4, E, 0],
        [4, 4, S, 0], [3, 4, E, 2], [5, 1, Sp, 0], [4, 1, C, 0], [3, 1, E, 2],
      ],
    },
    {
      age: 7,
      stage: 74,
      placements: [
        [1, 2, S, 0], [2, 2, S, 0], [3, 2, Sp, 0], [3, 1, Sp, 0], [2, 1, C, 0],
        [1, 1, S, 0], [0, 1, E, 2], [3, 3, S, 1], [5, 4, E, 2], [5, 3, S, 1],
        [5, 2, S, 1], [5, 1, E, 1], [6, 1, E, 3],
      ],
    },
    {
      age: 7,
      stage: 79,
      placements: [
        [1, 3, S, 0], [2, 3, S, 0], [3, 3, B, 0], [4, 3, S, 0], [5, 3, S, 0],
        [1, 4, S, 0], [2, 4, E, 0], [2, 5, Sp, 0], [1, 5, C, 0], [0, 5, E, 1],
        [3, 1, S, 1], [3, 2, S, 1], [3, 4, S, 1], [3, 5, S, 1], [5, 1, Sp, 2],
        [6, 1, E, 3], [5, 2, E, 3], [4, 2, E, 2], [4, 1, C, 1],
      ],
    },
    {
      age: 7,
      stage: 84,
      placements: [
        [1, 2, S, 0], [2, 2, M, 1], [5, 2, S, 0], [4, 2, S, 0], [3, 2, S, 0],
        [2, 1, Sp, 0], [1, 1, C, 0], [0, 1, E, 2], [2, 3, S, 1], [2, 4, S, 1],
        [2, 5, Sp, 2], [3, 5, C, 0], [4, 5, S, 0], [5, 5, S, 0], [6, 5, E, 0],
      ],
    },
    {
      age: 7,
      stage: 89,
      placements: [
        [1, 1, S, 0], [2, 1, M, 1], [5, 1, S, 0], [4, 1, S, 0], [3, 1, S, 0],
        [0, 4, S, 1], [0, 5, Sp, 2], [1, 5, C, 0], [2, 5, E, 0], [4, 5, S, 1],
        [4, 4, Sp, 2], [5, 4, C, 0], [6, 4, E, 3],
      ],
    },
    {
      age: 7,
      stage: 94,
      placements: [
        [1, 2, S, 0], [2, 2, Sp, 3], [2, 1, S, 1], [2, 0, E, 1], [3, 0, S, 0],
        [4, 0, S, 0], [5, 0, S, 0], [3, 2, M, 1], [5, 2, S, 0], [4, 2, S, 0],
        [0, 5, Sp, 2], [1, 5, C, 0], [2, 5, E, 0], [6, 5, Sp, 0], [5, 5, S, 0],
        [4, 5, E, 1], [6, 4, C, 1],
      ],
    },
    {
      age: 9,
      stage: 69,
      placements: [
        [1, 1, Sp, 1], [1, 2, E, 3], [0, 2, E, 1], [0, 3, S, 1], [0, 4, S, 1],
        [0, 5, E, 2], [2, 1, E, 0], [2, 2, S, 1], [2, 3, S, 1], [2, 4, S, 1],
        [2, 5, E, 3], [6, 2, Sp, 0], [6, 3, S, 1], [6, 4, Sp, 0], [6, 5, E, 3],
        [5, 4, S, 0], [4, 4, E, 1], [4, 5, E, 2],
      ],
    },
    {
      age: 9,
      stage: 74,
      placements: [
        [1, 2, S, 0], [2, 2, Sp, 1], [2, 3, E, 3], [3, 2, B, 0], [4, 2, E, 0],
        [4, 3, S, 1], [4, 4, S, 1], [4, 5, E, 2], [5, 5, Sp, 1], [5, 6, E, 2],
        [6, 5, S, 0], [7, 5, E, 0], [7, 6, E, 3], [3, 1, Sp, 2], [4, 1, S, 0],
        [5, 1, E, 0], [5, 2, S, 1], [5, 3, E, 2], [3, 3, S, 1], [3, 4, S, 1],
        [3, 5, E, 3], [2, 5, Sp, 1], [2, 6, E, 3], [1, 5, S, 0], [0, 5, E, 1],
        [0, 6, E, 2],
      ],
    },
    {
      age: 9,
      stage: 79,
      placements: [
        [1, 1, S, 0], [2, 1, S, 0], [3, 1, E, 0], [6, 1, C, 0], [5, 1, S, 0],
        [4, 1, E, 1], [0, 5, Sp, 2], [0, 6, E, 2], [1, 5, S, 0], [2, 5, Sp, 1],
        [2, 6, E, 3], [7, 5, Sp, 0], [7, 6, E, 3], [6, 5, S, 0], [5, 5, E, 1],
        [5, 6, E, 2],
      ],
    },
    {
      age: 9,
      stage: 84,
      placements: [
        [1, 1, S, 0], [2, 1, S, 0], [3, 1, M, 1], [6, 1, Sp, 3], [5, 1, S, 0],
        [4, 1, S, 0], [0, 5, Sp, 2], [0, 6, E, 2], [1, 5, S, 0], [2, 5, Sp, 1],
        [2, 6, E, 3], [3, 5, E, 3], [3, 4, E, 1], [5, 6, Sp, 2], [5, 5, E, 1],
        [6, 5, S, 0], [7, 5, E, 0], [7, 6, E, 3],
      ],
    },
    {
      age: 9,
      stage: 89,
      placements: [
        [1, 1, C, 0], [2, 1, S, 0], [3, 1, M, 1], [6, 1, Sp, 1], [6, 2, E, 3],
        [5, 1, C, 0], [4, 1, S, 0], [0, 5, Sp, 2], [0, 6, E, 2], [1, 5, S, 0],
        [2, 5, Sp, 1], [2, 6, E, 3], [3, 5, E, 3], [3, 4, S, 1], [3, 3, E, 1],
        [5, 6, Sp, 2], [5, 5, E, 1], [6, 5, S, 0], [7, 5, E, 0], [7, 6, E, 3],
      ],
    },
    {
      age: 9,
      stage: 94,
      placements: [
        [1, 1, S, 0], [2, 1, S, 0], [3, 1, M, 1], [6, 1, S, 0], [5, 1, Sp, 3],
        [4, 1, C, 0], [0, 5, Sp, 2], [0, 6, E, 2], [1, 5, S, 0], [2, 5, Sp, 1],
        [2, 6, E, 3], [3, 5, Sp, 0], [3, 6, C, 1], [3, 4, S, 1], [3, 3, E, 1],
        [5, 6, Sp, 2], [5, 5, E, 1], [6, 5, S, 0], [7, 5, E, 0], [7, 6, E, 3],
      ],
    },
  ];

  for (const { age, stage, placements } of solutions) {
    const spec = getSystemStage(age, stage);
    assert.equal(simulateSystemGrid(spec.grid).won, false, `System ${age}-${stage} must start unsolved`);
    const g = spec.grid.map((r) => r.map((c) => ({ ...c })));
    for (const [r, c, kind, rot] of placements) {
      assert.equal(g[r][c].locked ?? false, false, `System ${age}-${stage} cell (${r},${c}) must not be locked`);
      g[r][c] = { kind, rot };
    }
    assertInventoryRespected(g, spec.inventory);
    assert.equal(simulateSystemGrid(g).won, true, `System ${age}-${stage} must solve cleanly`);
  }
});

test('System Thinking Celestial Stages 99, 104, 109, 114, 119, 124 solve within inventory for Age 7 and Age 9', () => {
  type Placement = [number, number, CellData['kind'], CellData['rot']];
  const celestialSolutions: Array<{
    age: 7 | 9;
    stage: 99 | 104 | 109 | 114 | 119 | 124;
    placements: Placement[];
  }> = [
    {
      age: 7,
      stage: 99,
      placements: [
        [1, 2, 'straight', 0], [2, 2, 'straight', 0], [3, 2, 'mirror', 1],
        [0, 5, 'splitter', 2], [1, 5, 'converter', 0], [2, 5, 'elbow', 0],
        [5, 4, 'elbow', 2], [5, 3, 'straight', 1], [5, 2, 'elbow', 0], [4, 2, 'straight', 0],
        [6, 1, 'splitter', 0], [5, 1, 'converter', 0], [4, 1, 'elbow', 2],
      ],
    },
    {
      age: 7,
      stage: 104,
      placements: [
        [1, 3, 'straight', 0], [2, 3, 'straight', 0], [3, 3, 'bridge', 0], [4, 3, 'straight', 0], [5, 3, 'straight', 0],
        [3, 1, 'straight', 1], [3, 2, 'straight', 1], [3, 4, 'straight', 1], [3, 5, 'straight', 1],
        [1, 4, 'splitter', 1], [1, 5, 'straight', 1], [2, 4, 'elbow', 0], [2, 5, 'converter', 1],
        [4, 1, 'splitter', 2], [5, 1, 'converter', 0], [6, 1, 'elbow', 3],
      ],
    },
    {
      age: 7,
      stage: 109,
      placements: [
        [1, 2, 'straight', 0], [2, 2, 'straight', 0], [3, 2, 'elbow', 0],
        [0, 6, 'splitter', 2], [1, 6, 'converter', 0], [2, 6, 'elbow', 0],
        [6, 5, 'straight', 0], [5, 5, 'splitter', 1], [5, 6, 'straight', 1], [4, 5, 'elbow', 2],
        [7, 1, 'splitter', 0], [6, 1, 'converter', 0], [5, 1, 'elbow', 2],
      ],
    },
    {
      age: 7,
      stage: 114,
      placements: [
        [1, 2, 'straight', 0], [2, 2, 'straight', 0], [3, 2, 'mirror', 1],
        [0, 6, 'splitter', 2], [1, 6, 'converter', 0], [2, 6, 'splitter', 1], [3, 6, 'converter', 0], [4, 6, 'elbow', 0],
        [6, 4, 'straight', 0], [5, 4, 'elbow', 2], [5, 3, 'straight', 1], [5, 2, 'elbow', 0], [4, 2, 'straight', 0],
        [6, 1, 'splitter', 0], [5, 1, 'converter', 0], [4, 1, 'elbow', 2],
      ],
    },
    {
      age: 7,
      stage: 119,
      placements: [
        [1, 3, 'straight', 0], [2, 3, 'straight', 0], [3, 3, 'bridge', 0], [4, 3, 'straight', 0], [5, 3, 'straight', 0], [6, 3, 'straight', 0],
        [3, 1, 'straight', 1], [3, 2, 'splitter', 2], [3, 4, 'straight', 1], [3, 5, 'straight', 1], [3, 6, 'straight', 1],
        [1, 5, 'splitter', 1], [1, 6, 'straight', 1], [2, 5, 'elbow', 0], [2, 6, 'converter', 1],
        [4, 2, 'straight', 0], [5, 2, 'splitter', 3], [5, 1, 'converter', 1], [6, 2, 'straight', 0], [7, 2, 'elbow', 3], [7, 1, 'straight', 1],
        [6, 5, 'converter', 1], [6, 6, 'elbow', 3], [5, 6, 'elbow', 1],
      ],
    },
    {
      age: 7,
      stage: 124,
      placements: [
        [1, 2, 'straight', 0], [2, 2, 'straight', 0], [3, 2, 'mirror', 1],
        [0, 6, 'splitter', 2], [1, 6, 'converter', 0], [2, 6, 'splitter', 1], [3, 6, 'converter', 0], [4, 6, 'splitter', 1], [5, 6, 'converter', 0], [6, 6, 'elbow', 0],
        [6, 4, 'elbow', 2], [6, 3, 'straight', 1], [6, 2, 'elbow', 0], [5, 2, 'straight', 0], [4, 2, 'straight', 0],
        [7, 1, 'splitter', 0], [6, 1, 'converter', 0], [5, 1, 'elbow', 2],
      ],
    },
    {
      age: 9,
      stage: 99,
      placements: [
        [1, 1, 'straight', 0], [2, 1, 'straight', 0], [3, 1, 'mirror', 1],
        [0, 5, 'splitter', 2], [0, 6, 'elbow', 2], [1, 5, 'straight', 0], [2, 5, 'elbow', 0], [2, 6, 'splitter', 3],
        [6, 1, 'straight', 0], [5, 1, 'splitter', 3], [4, 1, 'straight', 0],
        [7, 3, 'elbow', 0], [6, 3, 'elbow', 1], [6, 4, 'straight', 1], [6, 5, 'splitter', 3],
        [5, 5, 'elbow', 1], [5, 6, 'elbow', 2], [7, 5, 'elbow', 0], [7, 6, 'elbow', 3],
      ],
    },
    {
      age: 9,
      stage: 104,
      placements: [
        [1, 2, 'straight', 0], [2, 2, 'splitter', 1], [2, 3, 'elbow', 3],
        [3, 2, 'bridge', 0], [4, 2, 'straight', 0], [5, 2, 'elbow', 0], [5, 3, 'elbow', 2],
        [3, 1, 'straight', 1], [3, 3, 'straight', 1], [3, 4, 'straight', 1], [3, 5, 'splitter', 3],
        [2, 5, 'splitter', 1], [2, 6, 'elbow', 3], [1, 5, 'straight', 0], [0, 5, 'elbow', 1], [0, 6, 'elbow', 2],
        [4, 5, 'straight', 0], [5, 5, 'splitter', 1], [5, 6, 'elbow', 2], [6, 5, 'straight', 0], [7, 5, 'elbow', 0], [7, 6, 'elbow', 3],
      ],
    },
    {
      age: 9,
      stage: 109,
      placements: [
        [1, 1, 'straight', 0], [2, 1, 'straight', 0], [3, 1, 'mirror', 1],
        [0, 5, 'splitter', 2], [0, 6, 'elbow', 2], [1, 5, 'straight', 0], [2, 5, 'elbow', 0], [2, 6, 'elbow', 3],
        [6, 1, 'converter', 0], [5, 1, 'splitter', 3], [4, 1, 'straight', 0],
        [7, 3, 'elbow', 0], [6, 3, 'splitter', 1], [5, 3, 'straight', 0],
        [6, 4, 'converter', 1], [6, 5, 'splitter', 3],
        [5, 5, 'splitter', 1], [5, 6, 'elbow', 2], [4, 5, 'elbow', 1], [4, 6, 'elbow', 3],
        [7, 5, 'elbow', 0], [7, 6, 'elbow', 3],
      ],
    },
    {
      age: 9,
      stage: 114,
      placements: [
        [1, 1, 'converter', 0], [2, 1, 'straight', 0], [3, 1, 'mirror', 1],
        [0, 5, 'splitter', 2], [0, 6, 'elbow', 2], [1, 5, 'straight', 0], [2, 5, 'elbow', 0], [2, 6, 'elbow', 3],
        [6, 1, 'straight', 0], [5, 1, 'splitter', 3], [4, 1, 'straight', 0],
        [7, 3, 'elbow', 0], [6, 3, 'splitter', 1], [5, 3, 'straight', 0],
        [6, 4, 'converter', 1], [6, 5, 'splitter', 3],
        [5, 5, 'splitter', 1], [5, 6, 'elbow', 2], [4, 5, 'elbow', 1], [4, 6, 'elbow', 3],
        [7, 5, 'elbow', 0], [7, 6, 'elbow', 3],
      ],
    },
    {
      age: 9,
      stage: 119,
      placements: [
        [1, 1, 'straight', 0], [2, 1, 'straight', 0], [3, 1, 'mirror', 1],
        [0, 5, 'splitter', 2], [0, 6, 'elbow', 2], [1, 5, 'straight', 0], [2, 5, 'splitter', 1], [2, 6, 'splitter', 3],
        [3, 5, 'straight', 0], [4, 5, 'elbow', 0], [4, 6, 'elbow', 3],
        [6, 1, 'converter', 0], [5, 1, 'splitter', 3], [4, 1, 'straight', 0],
        [7, 3, 'elbow', 0], [6, 3, 'splitter', 1], [5, 3, 'converter', 0],
        [6, 4, 'converter', 1], [6, 5, 'splitter', 3],
        [5, 5, 'elbow', 1], [5, 6, 'elbow', 2], [7, 5, 'elbow', 0], [7, 6, 'elbow', 3],
      ],
    },
    {
      age: 9,
      stage: 124,
      placements: [
        [1, 1, 'converter', 0], [2, 1, 'straight', 0], [3, 1, 'mirror', 1],
        [0, 5, 'splitter', 2], [0, 6, 'elbow', 2], [1, 5, 'straight', 0], [2, 5, 'splitter', 1], [2, 6, 'splitter', 3],
        [3, 5, 'splitter', 3], [3, 4, 'straight', 1], [3, 3, 'elbow', 1],
        [4, 5, 'elbow', 0], [4, 6, 'elbow', 3],
        [6, 1, 'splitter', 1], [6, 2, 'elbow', 3], [5, 1, 'straight', 0], [4, 1, 'straight', 0],
        [7, 3, 'elbow', 0], [6, 3, 'elbow', 1], [6, 4, 'straight', 1], [6, 5, 'splitter', 3],
        [5, 5, 'elbow', 1], [5, 6, 'elbow', 2], [7, 5, 'elbow', 0], [7, 6, 'elbow', 3],
      ],
    },
  ];

  for (const { age, stage, placements } of celestialSolutions) {
    const spec = getSystemStage(age, stage);
    assert.equal(simulateSystemGrid(spec.grid).won, false, `System ${age}-${stage} must start unsolved`);
    const g = spec.grid.map((r) => r.map((c) => ({ ...c })));
    for (const [r, c, kind, rot] of placements) {
      assert.equal(g[r][c].locked ?? false, false, `System ${age}-${stage} cell (${r},${c}) must not be locked`);
      g[r][c] = { kind, rot };
    }
    assertInventoryRespected(g, spec.inventory);
    assert.equal(simulateSystemGrid(g).won, true, `System ${age}-${stage} must solve cleanly`);
  }
});

test('Inhibitory Control Stages 2, 6, 10 (Warp), and 15 (Ice Slide) solve cleanly across Age 7 and Age 9', () => {
  // Age 7 Stage 2
  const spec72 = getInhibitoryStage(7, 2);
  let s72 = createInitialInhibitoryState(spec72);
  for (const act of ['right', 'up', 'up', 'up', 'left', 'right', 'right', 'down', 'right', 'right', 'up', 'up'] as const) {
    s72 = stepInhibitory(spec72, s72, act);
  }
  assert.equal(s72.status, 'won');

  // Age 7 Stage 6
  const spec76 = getInhibitoryStage(7, 6);
  let s76 = createInitialInhibitoryState(spec76);
  for (const act of ['right', 'right', 'up', 'wait', 'up', 'up', 'up', 'right', 'right'] as const) {
    s76 = stepInhibitory(spec76, s76, act);
  }
  assert.equal(s76.status, 'won');

  // Helper BFS solver for Inhibitory stages
  const solveInhibitoryBFS = (
    age: 7 | 9,
    stageNum:
      | 2 | 6 | 10 | 15 | 20 | 25 | 30 | 35 | 40 | 45 | 50 | 55 | 60 | 65
      | 70 | 75 | 80 | 85 | 90 | 95 | 100 | 105 | 110 | 115 | 120 | 125
  ): InhibitoryState | null => {
    const spec = getInhibitoryStage(age, stageNum);
    const start = createInitialInhibitoryState(spec);
    const q: InhibitoryState[] = [start];
    const seen = new Set<string>();
    const actions = ['up', 'down', 'left', 'right', 'wait'] as const;
    while (q.length > 0) {
      const cur = q.shift()!;
      if (cur.status === 'won') return cur;
      if (cur.status === 'failed' || cur.turn >= spec.maxMoves) continue;
      for (const act of actions) {
        const nxt = stepInhibitory(spec, cur, act);
        if (nxt === cur) continue;
        const gateKey = Object.entries(nxt.gatesOpen)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([k, v]) => `${k}:${v ? 1 : 0}`)
          .join('|');
        const brokenKey = Object.keys(nxt.brokenTiles).sort().join(',');
        const key = `${nxt.player.r},${nxt.player.c},${nxt.turn % 12},${gateKey},${brokenKey}`;
        if (!seen.has(key)) {
          seen.add(key);
          q.push(nxt);
        }
      }
    }
    return null;
  };

  for (const age of [7, 9] as const) {
    for (const st of [2, 6, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 105, 110, 115, 120, 125] as const) {
      const winState = solveInhibitoryBFS(age, st);
      assert.ok(winState !== null, `Inhibitory Age ${age} Stage ${st} must be solvable`);
      assert.equal(winState.status, 'won');
      const undone = undoInhibitory(winState);
      assert.equal(undone.status, 'playing');
    }
  }
});

test('Working Memory Maze (all 25 stages) and Spatial 3D (all 25 stages) solve cleanly for Age 7 and Age 9', () => {
  for (const age of [7, 9] as const) {
    for (const st of [3, 11, 16, 21, 26, 31, 36, 41, 46, 51, 56, 61, 66, 71, 76, 81, 86, 91, 96, 101, 106, 111, 116, 121, 126] as const) {
      const maze = getMemoryMazeStage(age, st);
      assert.deepEqual(maze.safePath[0], maze.start);
      assert.deepEqual(maze.safePath[maze.safePath.length - 1], maze.goal);

      // Ensure strictly induced path: non-consecutive cells are never orthogonally adjacent
      for (let i = 0; i < maze.safePath.length; i++) {
        for (let j = i + 2; j < maze.safePath.length; j++) {
          assert.equal(
            isAdjacentCoord(maze.safePath[i], maze.safePath[j]),
            false,
            `Age ${age} Stage ${st} maze has unintended shortcut between step ${i} and step ${j}`
          );
        }
      }

      let path = [maze.start];
      let won = false;
      for (let i = 1; i < maze.safePath.length; i++) {
        const res = stepMemoryMaze(maze, path, maze.safePath[i]);
        assert.equal(res.ok, true);
        path = res.nextPath;
        won = res.won;
      }
      assert.equal(won, true);
    }

    // Spatial 3D all 25 stages: verify initial != target and reachable via 3D rotations
    for (const st of [7, 12, 17, 22, 27, 32, 37, 42, 47, 52, 57, 62, 67, 72, 77, 82, 87, 92, 97, 102, 107, 112, 117, 122, 127] as const) {
      const sp = getSpatial3DStage(age, st);
      assert.equal(voxelsMatch(sp.initial, sp.target), false, `Spatial3D Age ${age} Stage ${st} initial should not already match target`);

      // BFS over 90-degree rotations to verify target is reachable within 4 moves
      const q: Array<{ v: typeof sp.initial; depth: number }> = [{ v: sp.initial, depth: 0 }];
      let matched = false;
      while (q.length > 0) {
        const cur = q.shift()!;
        if (voxelsMatch(cur.v, sp.target)) {
          matched = true;
          break;
        }
        if (cur.depth >= 4) continue;
        for (const axis of ['x', 'y', 'z'] as const) {
          for (const dir of [1, -1] as const) {
            q.push({ v: rotateVoxels(cur.v, axis, dir), depth: cur.depth + 1 });
          }
        }
      }
      assert.equal(matched, true, `Spatial3D Age ${age} Stage ${st} target must be reachable via 3D rotations`);
    }
  }
});

test('Emergent Sandbox Stages 4, 8, 13 (Wormhole), and 18 (Anti-Gravity) fail empty and solve within toolbox', () => {
  // Age 7 Stage 4
  const sb74 = getSandboxStage(7, 4);
  assert.equal(simulateFullSandboxRun(sb74, []).won, false);
  const sol74Wind: PlacedTool[] = [{ id: 'w1', kind: 'wind', x: 320, y: 200, angleDeg: 0 }];
  assertToolboxRespected(sol74Wind, sb74.toolbox);
  assert.equal(simulateFullSandboxRun(sb74, sol74Wind).won, true);

  // Age 7 Stage 8
  const sb78 = getSandboxStage(7, 8);
  assert.equal(simulateFullSandboxRun(sb78, []).won, false);
  const sol78Attractor: PlacedTool[] = [{ id: 'a1', kind: 'attractor', x: 480, y: 200, angleDeg: 0 }];
  assertToolboxRespected(sol78Attractor, sb78.toolbox);
  assert.equal(simulateFullSandboxRun(sb78, sol78Attractor).won, true);

  // Age 7 Stage 13 (Anti-Gravity + Wormhole Shortcut)
  const sb713 = getSandboxStage(7, 13);
  assert.equal(simulateFullSandboxRun(sb713, []).won, false);
  const sol713: PlacedTool[] = [
    { id: 'w1', kind: 'wind', x: 160, y: 350, angleDeg: 35 },
  ];
  assertToolboxRespected(sol713, sb713.toolbox);
  assert.equal(simulateFullSandboxRun(sb713, sol713).won, true);

  // Age 7 Stage 18 (Twin-Crystal Canyon Slalom)
  const sb718 = getSandboxStage(7, 18);
  assert.equal(simulateFullSandboxRun(sb718, []).won, false);
  const sol718: PlacedTool[] = [
    { id: 'w1', kind: 'wind', x: 180, y: 160, angleDeg: 35 },
    { id: 'w2', kind: 'wind', x: 400, y: 280, angleDeg: 0 },
  ];
  assertToolboxRespected(sol718, sb718.toolbox);
  assert.equal(simulateFullSandboxRun(sb718, sol718).won, true);

  // Age 9 Stage 4
  const sb94 = getSandboxStage(9, 4);
  assert.equal(simulateFullSandboxRun(sb94, []).won, false);
  const sol94Wind: PlacedTool[] = [{ id: 'w1', kind: 'wind', x: 160, y: 240, angleDeg: -25 }];
  assertToolboxRespected(sol94Wind, sb94.toolbox);
  assert.equal(simulateFullSandboxRun(sb94, sol94Wind).won, true);

  // Age 9 Stage 8
  const sb98 = getSandboxStage(9, 8);
  assert.equal(simulateFullSandboxRun(sb98, []).won, false);
  const sol98Wind: PlacedTool[] = [{ id: 'w1', kind: 'wind', x: 160, y: 240, angleDeg: -45 }];
  assertToolboxRespected(sol98Wind, sb98.toolbox);
  assert.equal(simulateFullSandboxRun(sb98, sol98Wind).won, true);

  // Age 9 Stage 13 (Anti-Gravity + Wormhole Slingshot)
  const sb913 = getSandboxStage(9, 13);
  assert.equal(simulateFullSandboxRun(sb913, []).won, false);
  const sol913: PlacedTool[] = [
    { id: 'w1', kind: 'wind', x: 185, y: 375, angleDeg: 25 },
    { id: 'a1', kind: 'attractor', x: 645, y: 365, angleDeg: 0 },
  ];
  assertToolboxRespected(sol913, sb913.toolbox);
  assert.equal(simulateFullSandboxRun(sb913, sol913).won, true);

  // Age 9 Stage 18 (Grand Zero-G Diamond Fortress & Quantum Wormhole)
  const sb918 = getSandboxStage(9, 18);
  assert.equal(simulateFullSandboxRun(sb918, []).won, false);
  const sol918: PlacedTool[] = [
    { id: 'w1', kind: 'wind', x: 140, y: 250, angleDeg: -55 },
  ];
  assertToolboxRespected(sol918, sb918.toolbox);
  assert.equal(simulateFullSandboxRun(sb918, sol918).won, true);

  // Age 7 Stage 23: Twin-Wormhole Gravity Ricochet
  const sb723 = getSandboxStage(7, 23);
  assert.equal(simulateFullSandboxRun(sb723, []).won, false);
  const sol723: PlacedTool[] = [
    { id: 'w1', kind: 'wind', x: 165, y: 140, angleDeg: 85 },
    { id: 'w2', kind: 'wind', x: 470, y: 120, angleDeg: -20 },
    { id: 'a1', kind: 'attractor', x: 695, y: 375, angleDeg: 0 },
  ];
  assertToolboxRespected(sol723, sb723.toolbox);
  assert.equal(simulateFullSandboxRun(sb723, sol723).won, true);

  // Age 7 Stage 28: Supernova Dual-Gate Canyon
  const sb728 = getSandboxStage(7, 28);
  assert.equal(simulateFullSandboxRun(sb728, []).won, false);
  const sol728: PlacedTool[] = [
    { id: 'w1', kind: 'wind', x: 200, y: 300, angleDeg: 65 },
    { id: 'a1', kind: 'attractor', x: 705, y: 165, angleDeg: 0 },
  ];
  assertToolboxRespected(sol728, sb728.toolbox);
  assert.equal(simulateFullSandboxRun(sb728, sol728).won, true);

  // Age 9 Stage 23: Anti-Gravity Twin-Wormhole Slingshot
  const sb923 = getSandboxStage(9, 23);
  assert.equal(simulateFullSandboxRun(sb923, []).won, false);
  const sol923: PlacedTool[] = [
    { id: 'w1', kind: 'wind', x: 220, y: 310, angleDeg: -65 },
    { id: 'w2', kind: 'wind', x: 445, y: 395, angleDeg: 0 },
    { id: 'a1', kind: 'attractor', x: 710, y: 130, angleDeg: 0 },
  ];
  assertToolboxRespected(sol923, sb923.toolbox);
  assert.equal(simulateFullSandboxRun(sb923, sol923).won, true);

  // Age 9 Stage 28: Grand Supernova Zero-G Twin-Wormhole Finale
  const sb928 = getSandboxStage(9, 28);
  assert.equal(simulateFullSandboxRun(sb928, []).won, false);
  const sol928: PlacedTool[] = [
    { id: 'w1', kind: 'wind', x: 180, y: 230, angleDeg: -60 },
    { id: 'w2', kind: 'wind', x: 475, y: 425, angleDeg: -20 },
    { id: 'a1', kind: 'attractor', x: 715, y: 250, angleDeg: 0 },
  ];
  assertToolboxRespected(sol928, sb928.toolbox);
  assert.equal(simulateFullSandboxRun(sb928, sol928).won, true);

  // Age 7 Stage 33: Orbit-Ring Asteroid Slalom + Wormhole Leap
  const sb733 = getSandboxStage(7, 33);
  assert.equal(simulateFullSandboxRun(sb733, []).won, false);
  const sol733: PlacedTool[] = [
    { id: 'w1', kind: 'wind', x: 190, y: 140, angleDeg: 50 },
    { id: 'a1', kind: 'attractor', x: 705, y: 160, angleDeg: 0 },
  ];
  assertToolboxRespected(sol733, sb733.toolbox);
  assert.equal(simulateFullSandboxRun(sb733, sol733).won, true);

  // Age 7 Stage 38: Anti-Gravity Twin-Wormhole Rainbow Vault
  const sb738 = getSandboxStage(7, 38);
  assert.equal(simulateFullSandboxRun(sb738, []).won, false);
  const sol738: PlacedTool[] = [
    { id: 'w1', kind: 'wind', x: 120, y: 190, angleDeg: 65 },
    { id: 'w2', kind: 'wind', x: 410, y: 110, angleDeg: -80 },
    { id: 'a1', kind: 'attractor', x: 705, y: 360, angleDeg: 0 },
  ];
  assertToolboxRespected(sol738, sb738.toolbox);
  assert.equal(simulateFullSandboxRun(sb738, sol738).won, true);

  // Age 9 Stage 33: Zero-G Triple-Asteroid Ricochet + Twin Wormholes
  const sb933 = getSandboxStage(9, 33);
  assert.equal(simulateFullSandboxRun(sb933, []).won, false);
  const sol933: PlacedTool[] = [
    { id: 'w1', kind: 'wind', x: 120, y: 190, angleDeg: 55 },
    { id: 'w2', kind: 'wind', x: 410, y: 410, angleDeg: -80 },
    { id: 'a1', kind: 'attractor', x: 710, y: 120, angleDeg: 0 },
  ];
  assertToolboxRespected(sol933, sb933.toolbox);
  assert.equal(simulateFullSandboxRun(sb933, sol933).won, true);

  // Age 9 Stage 38: Galactic Crown Finale — Heavy Gravity + Twin-Wormhole Canyon
  const sb938 = getSandboxStage(9, 38);
  assert.equal(simulateFullSandboxRun(sb938, []).won, false);
  const sol938: PlacedTool[] = [
    { id: 'w1', kind: 'wind', x: 120, y: 100, angleDeg: 55 },
    { id: 'w2', kind: 'wind', x: 445, y: 425, angleDeg: -45 },
    { id: 'a1', kind: 'attractor', x: 715, y: 125, angleDeg: 0 },
  ];
  assertToolboxRespected(sol938, sb938.toolbox);
  assert.equal(simulateFullSandboxRun(sb938, sol938).won, true);

  // Escalating, Ascension & Celestial Sandbox Stages 43..128 (Age 7 & Age 9)
  const extraSandboxSolutions: Array<{
    age: 7 | 9;
    stage: 43 | 48 | 53 | 58 | 63 | 68 | 73 | 78 | 83 | 88 | 93 | 98 | 103 | 108 | 113 | 118 | 123 | 128;
    tools: PlacedTool[];
  }> = [
    {
      age: 7,
      stage: 43,
      tools: [
        { id: 'w1', kind: 'wind', x: 120, y: 100, angleDeg: -60 },
        { id: 'a1', kind: 'attractor', x: 710, y: 145, angleDeg: 0 },
      ],
    },
    {
      age: 7,
      stage: 48,
      tools: [
        { id: 'w1', kind: 'wind', x: 120, y: 280, angleDeg: -60 },
        { id: 'a1', kind: 'attractor', x: 715, y: 120, angleDeg: 0 },
      ],
    },
    {
      age: 7,
      stage: 53,
      tools: [
        { id: 'w1', kind: 'wind', x: 120, y: 220, angleDeg: 20 },
        { id: 'a1', kind: 'attractor', x: 710, y: 375, angleDeg: 0 },
      ],
    },
    {
      age: 7,
      stage: 58,
      tools: [
        { id: 'w1', kind: 'wind', x: 120, y: 100, angleDeg: -60 },
        { id: 'a1', kind: 'attractor', x: 715, y: 370, angleDeg: 0 },
      ],
    },
    {
      age: 7,
      stage: 63,
      tools: [
        { id: 'w1', kind: 'wind', x: 120, y: 400, angleDeg: -40 },
        { id: 'a1', kind: 'attractor', x: 715, y: 120, angleDeg: 0 },
      ],
    },
    {
      age: 7,
      stage: 68,
      tools: [
        { id: 'w1', kind: 'wind', x: 120, y: 220, angleDeg: 60 },
        { id: 'a1', kind: 'attractor', x: 715, y: 120, angleDeg: 0 },
      ],
    },
    {
      age: 9,
      stage: 43,
      tools: [
        { id: 'w1', kind: 'wind', x: 120, y: 100, angleDeg: -60 },
        { id: 'a1', kind: 'attractor', x: 715, y: 120, angleDeg: 0 },
      ],
    },
    {
      age: 9,
      stage: 48,
      tools: [
        { id: 'w1', kind: 'wind', x: 120, y: 220, angleDeg: -40 },
        { id: 'a1', kind: 'attractor', x: 718, y: 250, angleDeg: 0 },
      ],
    },
    {
      age: 9,
      stage: 53,
      tools: [
        { id: 'w1', kind: 'wind', x: 120, y: 220, angleDeg: 40 },
        { id: 'a1', kind: 'attractor', x: 718, y: 380, angleDeg: 0 },
      ],
    },
    {
      age: 9,
      stage: 58,
      tools: [
        { id: 'w1', kind: 'wind', x: 120, y: 100, angleDeg: -20 },
        { id: 'a1', kind: 'attractor', x: 718, y: 375, angleDeg: 0 },
      ],
    },
    {
      age: 9,
      stage: 63,
      tools: [
        { id: 'w1', kind: 'wind', x: 130, y: 180, angleDeg: 75 },
        { id: 'w2', kind: 'wind', x: 380, y: 420, angleDeg: -30 },
        { id: 'a1', kind: 'attractor', x: 720, y: 115, angleDeg: 0 },
      ],
    },
    {
      age: 9,
      stage: 68,
      tools: [
        { id: 'w1', kind: 'wind', x: 120, y: 280, angleDeg: 35 },
        { id: 'a1', kind: 'attractor', x: 720, y: 115, angleDeg: 0 },
      ],
    },
    // Ascension Sandbox Stages 73, 78, 83, 88, 93, 98 (Age 7 & Age 9)
    {
      age: 7,
      stage: 73,
      tools: [
        { id: 'w1', kind: 'wind', x: 110, y: 90, angleDeg: 20 },
        { id: 'a1', kind: 'attractor', x: 715, y: 140, angleDeg: 0 },
      ],
    },
    {
      age: 7,
      stage: 78,
      tools: [
        { id: 'w1', kind: 'wind', x: 110, y: 290, angleDeg: -70 },
        { id: 'a1', kind: 'attractor', x: 715, y: 375, angleDeg: 0 },
      ],
    },
    {
      age: 7,
      stage: 83,
      tools: [
        { id: 'w1', kind: 'wind', x: 110, y: 210, angleDeg: 50 },
        { id: 'a1', kind: 'attractor', x: 715, y: 130, angleDeg: 0 },
      ],
    },
    {
      age: 7,
      stage: 88,
      tools: [
        { id: 'w1', kind: 'wind', x: 110, y: 90, angleDeg: -70 },
        { id: 'a1', kind: 'attractor', x: 715, y: 375, angleDeg: 0 },
      ],
    },
    {
      age: 7,
      stage: 93,
      tools: [
        { id: 'w1', kind: 'wind', x: 235, y: 370, angleDeg: -25 },
        { id: 'a1', kind: 'attractor', x: 715, y: 120, angleDeg: 0 },
      ],
    },
    {
      age: 7,
      stage: 98,
      tools: [
        { id: 'w1', kind: 'wind', x: 110, y: 90, angleDeg: -85 },
        { id: 'a1', kind: 'attractor', x: 720, y: 120, angleDeg: 0 },
      ],
    },
    {
      age: 9,
      stage: 73,
      tools: [
        { id: 'w1', kind: 'wind', x: 110, y: 90, angleDeg: -70 },
        { id: 'a1', kind: 'attractor', x: 720, y: 125, angleDeg: 0 },
      ],
    },
    {
      age: 9,
      stage: 78,
      tools: [
        { id: 'w1', kind: 'wind', x: 110, y: 250, angleDeg: -85 },
        { id: 'a1', kind: 'attractor', x: 720, y: 250, angleDeg: 0 },
      ],
    },
    {
      age: 9,
      stage: 83,
      tools: [
        { id: 'w1', kind: 'wind', x: 110, y: 210, angleDeg: 80 },
        { id: 'a1', kind: 'attractor', x: 720, y: 380, angleDeg: 0 },
      ],
    },
    {
      age: 9,
      stage: 88,
      tools: [
        { id: 't0', kind: 'bumper', x: 470, y: 387, angleDeg: -90 },
        { id: 't1', kind: 'repulsor', x: 254, y: 264, angleDeg: -90 },
      ],
    },
    {
      age: 9,
      stage: 93,
      tools: [
        { id: 'w1', kind: 'wind', x: 235, y: 410, angleDeg: -25 },
        { id: 'a1', kind: 'attractor', x: 720, y: 115, angleDeg: 0 },
      ],
    },
    {
      age: 9,
      stage: 98,
      tools: [
        { id: 'w1', kind: 'wind', x: 110, y: 210, angleDeg: 65 },
        { id: 'a1', kind: 'attractor', x: 720, y: 115, angleDeg: 0 },
      ],
    },
    // Celestial Sandbox Stages 103, 108, 113, 118, 123, 128 (Age 7 & Age 9)
    {
      age: 7,
      stage: 103,
      tools: [
        { id: 't0', kind: 'wind', x: 389, y: 181, angleDeg: -30 },
        { id: 't1', kind: 'repulsor', x: 277, y: 279, angleDeg: -150 },
      ],
    },
    {
      age: 7,
      stage: 108,
      tools: [
        { id: 't0', kind: 'bumper', x: 473, y: 227, angleDeg: -135 },
        { id: 't1', kind: 'attractor', x: 265, y: 128, angleDeg: -150 },
      ],
    },
    {
      age: 7,
      stage: 113,
      tools: [
        { id: 't0', kind: 'bumper', x: 679, y: 259, angleDeg: -75 },
        { id: 't1', kind: 'attractor', x: 683, y: 159, angleDeg: 150 },
      ],
    },
    {
      age: 7,
      stage: 118,
      tools: [
        { id: 't0', kind: 'repulsor', x: 431, y: 295, angleDeg: 150 },
        { id: 't1', kind: 'bumper', x: 158, y: 231, angleDeg: 135 },
      ],
    },
    {
      age: 7,
      stage: 123,
      tools: [
        { id: 't0', kind: 'attractor', x: 169, y: 218, angleDeg: 60 },
        { id: 't1', kind: 'bumper', x: 505, y: 325, angleDeg: 30 },
      ],
    },
    {
      age: 7,
      stage: 128,
      tools: [
        { id: 't0', kind: 'attractor', x: 667, y: 165, angleDeg: -45 },
        { id: 't1', kind: 'repulsor', x: 146, y: 71, angleDeg: 0 },
      ],
    },
    {
      age: 9,
      stage: 103,
      tools: [
        { id: 't0', kind: 'attractor', x: 335, y: 101, angleDeg: 105 },
        { id: 't1', kind: 'attractor', x: 231, y: 338, angleDeg: 165 },
        { id: 't2', kind: 'wind', x: 191, y: 155, angleDeg: -75 },
      ],
    },
    {
      age: 9,
      stage: 108,
      tools: [
        { id: 't0', kind: 'plank', x: 210, y: 60, angleDeg: 120 },
        { id: 't1', kind: 'attractor', x: 365, y: 148, angleDeg: -135 },
      ],
    },
    {
      age: 9,
      stage: 113,
      tools: [
        { id: 't0', kind: 'attractor', x: 232, y: 450, angleDeg: -15 },
        { id: 't1', kind: 'plank', x: 598, y: 60, angleDeg: 75 },
        { id: 't2', kind: 'attractor', x: 338, y: 244, angleDeg: 105 },
      ],
    },
    {
      age: 9,
      stage: 118,
      tools: [
        { id: 't0', kind: 'wind', x: 149, y: 170, angleDeg: -90 },
        { id: 't1', kind: 'attractor', x: 626, y: 70, angleDeg: 75 },
      ],
    },
    {
      age: 9,
      stage: 123,
      tools: [
        { id: 't0', kind: 'bumper', x: 274, y: 151, angleDeg: 105 },
        { id: 't1', kind: 'attractor', x: 234, y: 241, angleDeg: 75 },
      ],
    },
    {
      age: 9,
      stage: 128,
      tools: [
        { id: 't0', kind: 'wind', x: 299, y: 61, angleDeg: 60 },
        { id: 't1', kind: 'repulsor', x: 483, y: 305, angleDeg: 120 },
      ],
    },
  ];

  for (const { age, stage, tools } of extraSandboxSolutions) {
    const sb = getSandboxStage(age, stage);
    assert.equal(simulateFullSandboxRun(sb, []).won, false, `Sandbox ${age}-${stage} must fail empty`);
    assertToolboxRespected(tools, sb.toolbox);
    assert.equal(simulateFullSandboxRun(sb, tools).won, true, `Sandbox ${age}-${stage} must solve within toolbox`);
  }
});

test('Universal 256-puzzle structural, geometric, and logical invariants hold across all 128 stages', () => {
  // 1. Progression & Medal uniqueness
  assert.equal(STAGE_DESCRIPTORS.length, TOTAL_STAGES);
  const medalSet = new Set(STAGE_DESCRIPTORS.map((d) => d.medalShape));
  assert.equal(medalSet.size, TOTAL_STAGES, 'Every stage 1..128 must have a unique medalShape');

  // 2. System Thinking (52 puzzles): locked fixtures, paired portals, matching dimensions
  const sysStages = STAGE_DESCRIPTORS.filter((d) => d.pillar === 'system').map((d) => d.stage);
  for (const age of [7, 9] as const) {
    for (const st of sysStages) {
      const spec = getSystemStage(age, st as Parameters<typeof getSystemStage>[1]);
      assert.equal(spec.age, age);
      assert.equal(spec.stageNumber, st);
      assert.equal(spec.grid.length, spec.rows);
      const portalCounts: Record<string, number> = {};
      let targets = 0;
      let sources = 0;
      for (const row of spec.grid) {
        assert.equal(row.length, spec.cols);
        for (const cell of row) {
          if (['source', 'target', 'blocker', 'portal', 'and_gate', 'xor_gate'].includes(cell.kind)) {
            assert.equal(cell.locked, true, `${spec.id} fixture ${cell.kind} must be locked`);
          }
          if (cell.kind === 'portal') {
            const pid = cell.portalId ?? 'A';
            portalCounts[pid] = (portalCounts[pid] ?? 0) + 1;
          }
          if (cell.kind === 'target') targets++;
          if (cell.kind === 'source') sources++;
        }
      }
      assert.ok(sources >= 1 && targets >= 1, `${spec.id} must have >=1 source and >=1 target`);
      for (const [pid, count] of Object.entries(portalCounts)) {
        assert.equal(count, 2, `${spec.id} portal ${pid} must appear in exact pairs`);
      }
    }
  }

  // 3. Inhibitory Control (52 puzzles): valid bindings, strictly orthogonal sentinel orbits, closing phase_gate wait rejected
  const inhStages = STAGE_DESCRIPTORS.filter((d) => d.pillar === 'inhibitory').map((d) => d.stage);
  for (const age of [7, 9] as const) {
    for (const st of inhStages) {
      const spec = getInhibitoryStage(age, st as Parameters<typeof getInhibitoryStage>[1]);
      assert.equal(spec.age, age);
      assert.equal(spec.stageNumber, st);
      assert.equal(spec.tiles[spec.goal.r][spec.goal.c], 'goal', `${spec.id} goal coordinate mismatch`);
      assert.notEqual(spec.tiles[spec.start.r][spec.start.c], 'void', `${spec.id} start cannot be void`);
      for (const sw of spec.switches) {
        assert.equal(spec.tiles[sw.r][sw.c], 'switch', `${spec.id} switch coord mismatch`);
        for (const t of sw.targets) {
          assert.equal(spec.tiles[t.r][t.c], 'gate', `${spec.id} switch target must be gate`);
        }
      }
      for (const pg of spec.phaseGates) {
        assert.equal(spec.tiles[pg.r][pg.c], 'phase_gate', `${spec.id} phaseGate coord mismatch`);
      }
      for (const wl of spec.warpLinks ?? []) {
        assert.equal(spec.tiles[wl.from.r][wl.from.c], 'warp', `${spec.id} warp origin must be warp`);
        assert.notEqual(spec.tiles[wl.to.r][wl.to.c], 'void', `${spec.id} warp dest cannot be void`);
      }
      for (const s of spec.sentinels) {
        assert.ok(s.orbit.length >= 2, `${spec.id} sentinel ${s.id} needs >=2 orbit tiles`);
        for (let i = 0; i < s.orbit.length; i++) {
          const a = s.orbit[i];
          const b = s.orbit[(i + 1) % s.orbit.length];
          const dist = Math.abs(a.r - b.r) + Math.abs(a.c - b.c);
          assert.ok(dist <= 1, `${spec.id} sentinel ${s.id} must step orthogonally (dist=${dist})`);
          assert.notEqual(spec.tiles[a.r][a.c], 'void', `${spec.id} sentinel ${s.id} cannot enter void`);
          assert.notEqual(spec.tiles[a.r][a.c], 'goal', `${spec.id} sentinel ${s.id} cannot occupy goal`);
        }
      }
    }
  }
  // Verify waiting on a closing phase_gate is rejected by engine
  const pgSpec = getInhibitoryStage(7, 6);
  const pg = pgSpec.phaseGates[0];
  const openTurn = pg.openMod;
  const onPhaseGateState: InhibitoryState = {
    ...createInitialInhibitoryState(pgSpec),
    player: { r: pg.r, c: pg.c },
    turn: openTurn,
    gatesOpen: { ...pgSpec.initialGatesOpen, [keyOf(pg.r, pg.c)]: true },
  };
  const afterWait = stepInhibitory(pgSpec, onPhaseGateState, 'wait');
  assert.equal(afterWait, onPhaseGateState, 'Waiting on a phase_gate that closes on nextTurn must be rejected');

  // 4. Working Memory Maze (50 puzzles): non-overlapping decoys and valid waypoints
  const memStages = STAGE_DESCRIPTORS.filter((d) => d.pillar === 'memory').map((d) => d.stage);
  for (const age of [7, 9] as const) {
    for (const st of memStages) {
      const spec = getMemoryMazeStage(age, st as Parameters<typeof getMemoryMazeStage>[1]);
      const pathKeys = new Set(spec.safePath.map((p) => `${p.r},${p.c}`));
      assert.equal(pathKeys.size, spec.safePath.length, `${spec.id} safePath must not repeat cells`);
      for (const d of spec.decoyCells ?? []) {
        assert.equal(pathKeys.has(`${d.r},${d.c}`), false, `${spec.id} decoy overlaps safePath`);
      }
      for (const w of spec.waypoints ?? []) {
        assert.equal(pathKeys.has(`${w.r},${w.c}`), true, `${spec.id} waypoint must lie on safePath`);
      }
    }
  }

  // 5. Spatial 3D (50 puzzles): 6-connected solid polycubes, zero duplicates, minRot >= 2
  const spStages = STAGE_DESCRIPTORS.filter((d) => d.pillar === 'spatial3d').map((d) => d.stage);
  for (const age of [7, 9] as const) {
    for (const st of spStages) {
      const spec = getSpatial3DStage(age, st as Parameters<typeof getSpatial3DStage>[1]);
      const keys = new Set(spec.target.map((v) => `${v.x},${v.y},${v.z}`));
      assert.equal(keys.size, spec.target.length, `${spec.id} has duplicate voxel coordinates`);
      const seen = new Set<string>([`${spec.target[0].x},${spec.target[0].y},${spec.target[0].z}`]);
      const q = [spec.target[0]];
      while (q.length > 0) {
        const cur = q.shift()!;
        for (const [dx, dy, dz] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) {
          const k = `${cur.x + dx},${cur.y + dy},${cur.z + dz}`;
          if (keys.has(k) && !seen.has(k)) {
            seen.add(k);
            q.push({ x: cur.x + dx, y: cur.y + dy, z: cur.z + dz, accent: cur.accent });
          }
        }
      }
      assert.equal(seen.size, spec.target.length, `${spec.id} must be 6-connected with zero floating cubes`);

      // Verify minimum rotations to solve is at least 2 (never 1 single tap)
      for (const axis of ['x', 'y', 'z'] as const) {
        for (const dir of [1, -1] as const) {
          assert.equal(
            voxelsMatch(rotateVoxels(spec.initial, axis, dir), spec.target),
            false,
            `${spec.id} must not be solvable in a single 90-degree tap`
          );
        }
      }
    }
  }

  // 6. Emergent Sandbox (52 puzzles): zero physical overlaps between asteroids, wormholes, launcher, and portal
  const sbStages = STAGE_DESCRIPTORS.filter((d) => d.pillar === 'sandbox').map((d) => d.stage);
  for (const age of [7, 9] as const) {
    for (const st of sbStages) {
      const spec = getSandboxStage(age, st as Parameters<typeof getSandboxStage>[1]);
      for (let i = 0; i < spec.asteroids.length; i++) {
        const a = spec.asteroids[i];
        assert.ok(
          Math.hypot(a.x - spec.launcher.x, a.y - spec.launcher.y) >= a.r + 34,
          `${spec.id} asteroid ${i} overlaps launcher`
        );
        assert.ok(
          Math.hypot(a.x - spec.portal.x, a.y - spec.portal.y) >= a.r + spec.portal.r + 6,
          `${spec.id} asteroid ${i} overlaps portal`
        );
        for (let j = i + 1; j < spec.asteroids.length; j++) {
          const b = spec.asteroids[j];
          assert.ok(
            Math.hypot(a.x - b.x, a.y - b.y) >= a.r + b.r + 6,
            `${spec.id} asteroids ${i} and ${j} overlap`
          );
        }
      }
      const whs = spec.wormholes ?? [];
      for (let wi = 0; wi < whs.length; wi++) {
        const w = whs[wi];
        assert.ok(
          Math.hypot(w.inX - w.outX, w.inY - w.outY) >= w.r * 2 + 10,
          `${spec.id} wormhole ${wi} self-overlaps`
        );
        for (let ai = 0; ai < spec.asteroids.length; ai++) {
          const a = spec.asteroids[ai];
          assert.ok(
            Math.hypot(w.inX - a.x, w.inY - a.y) >= w.r + a.r + 6,
            `${spec.id} wormhole ${wi} IN overlaps asteroid ${ai}`
          );
          assert.ok(
            Math.hypot(w.outX - a.x, w.outY - a.y) >= w.r + a.r + 6,
            `${spec.id} wormhole ${wi} OUT overlaps asteroid ${ai}`
          );
        }
        assert.ok(
          Math.hypot(w.inX - spec.portal.x, w.inY - spec.portal.y) >= w.r + spec.portal.r + 6 &&
            Math.hypot(w.outX - spec.portal.x, w.outY - spec.portal.y) >= w.r + spec.portal.r + 6,
          `${spec.id} wormhole ${wi} overlaps portal`
        );
        assert.ok(
          Math.hypot(w.inX - spec.launcher.x, w.inY - spec.launcher.y) >= w.r + 34 &&
            Math.hypot(w.outX - spec.launcher.x, w.outY - spec.launcher.y) >= w.r + 34,
          `${spec.id} wormhole ${wi} overlaps launcher`
        );
      }
    }
  }
});


