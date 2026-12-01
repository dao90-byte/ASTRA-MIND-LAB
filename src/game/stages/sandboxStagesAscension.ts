import { AgeGroup } from '../types';
import type { SandboxStageSpec } from '../emergentSandbox';

export type AscensionSandboxStageNumber = 73 | 78 | 83 | 88 | 93 | 98;

export function getAscensionSandboxStage(
  age: AgeGroup,
  stageNumber: AscensionSandboxStageNumber
): SandboxStageSpec {
  if (age === 7 && stageNumber === 73) {
    // Age 7, Stage 73: Comet Arc — Heavy Gravity + 4-Asteroid Canyon + Twin Wormholes
    return {
      id: 'sb-7-73',
      age: 7,
      stageNumber: 73,
      gravityY: 185,
      launcher: { x: 80, y: 120, vx: 240, vy: -20 },
      portal: { x: 715, y: 140, r: 32 },
      asteroids: [
        { x: 310, y: 195, r: 46 },
        { x: 445, y: 140, r: 40 },
        { x: 470, y: 295, r: 42 },
        { x: 605, y: 245, r: 40 },
      ],
      wormholes: [
        { inX: 295, inY: 390, outX: 430, outY: 395, r: 28 },
        { inX: 620, inY: 390, outX: 625, outY: 140, r: 28 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 1, repulsor: 1 },
    };
  }

  if (age === 7 && stageNumber === 78) {
    // Age 7, Stage 78: Grav Well — Zero-G 5-Asteroid Diamond + Twin Wormholes
    return {
      id: 'sb-7-78',
      age: 7,
      stageNumber: 78,
      gravityY: 0,
      launcher: { x: 80, y: 250, vx: 245, vy: 0 },
      portal: { x: 715, y: 375, r: 32 },
      asteroids: [
        { x: 300, y: 250, r: 46 },
        { x: 440, y: 155, r: 42 },
        { x: 440, y: 345, r: 42 },
        { x: 565, y: 250, r: 42 },
        { x: 635, y: 140, r: 36 },
      ],
      wormholes: [
        { inX: 300, inY: 100, outX: 440, outY: 425, r: 28 },
        { inX: 635, inY: 400, outX: 645, outY: 300, r: 28 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 1 },
    };
  }

  if (age === 7 && stageNumber === 83) {
    // Age 7, Stage 83: Orbit Sling — Anti-Gravity 5-Asteroid Spire + Twin Wormholes
    return {
      id: 'sb-7-83',
      age: 7,
      stageNumber: 83,
      gravityY: -185,
      launcher: { x: 80, y: 385, vx: 245, vy: 45 },
      portal: { x: 715, y: 130, r: 32 },
      asteroids: [
        { x: 305, y: 270, r: 46 },
        { x: 430, y: 165, r: 42 },
        { x: 450, y: 310, r: 40 },
        { x: 580, y: 240, r: 42 },
        { x: 635, y: 365, r: 36 },
      ],
      wormholes: [
        { inX: 275, inY: 110, outX: 420, outY: 410, r: 28 },
        { inX: 605, inY: 410, outX: 625, outY: 135, r: 28 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 1 },
    };
  }

  if (age === 7 && stageNumber === 88) {
    // Age 7, Stage 88: Void Cannon — High-Speed Heavy Gravity 5-Asteroid Gauntlet
    return {
      id: 'sb-7-88',
      age: 7,
      stageNumber: 88,
      gravityY: 200,
      launcher: { x: 80, y: 115, vx: 255, vy: -35 },
      portal: { x: 715, y: 375, r: 31 },
      asteroids: [
        { x: 295, y: 165, r: 46 },
        { x: 415, y: 265, r: 44 },
        { x: 525, y: 160, r: 42 },
        { x: 540, y: 325, r: 40 },
        { x: 645, y: 240, r: 38 },
      ],
      wormholes: [
        { inX: 285, inY: 390, outX: 420, outY: 115, r: 28 },
        { inX: 645, inY: 115, outX: 625, outY: 380, r: 28 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 1 },
    };
  }

  if (age === 7 && stageNumber === 93) {
    // Age 7, Stage 93: Super Vortex — Zero-G 6-Asteroid Fortress + Twin Wormholes
    return {
      id: 'sb-7-93',
      age: 7,
      stageNumber: 93,
      gravityY: 0,
      launcher: { x: 80, y: 380, vx: 250, vy: -15 },
      portal: { x: 715, y: 120, r: 31 },
      asteroids: [
        { x: 290, y: 350, r: 44 },
        { x: 400, y: 245, r: 44 },
        { x: 520, y: 165, r: 42 },
        { x: 520, y: 340, r: 40 },
        { x: 625, y: 250, r: 40 },
        { x: 290, y: 215, r: 36 },
      ],
      wormholes: [
        { inX: 295, inY: 105, outX: 415, outY: 420, r: 28 },
        { inX: 645, inY: 405, outX: 630, outY: 120, r: 28 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 2 },
    };
  }

  if (age === 7 && stageNumber === 98) {
    // Age 7, Stage 98: Transcendent Star — Age 7 Grand Finale (Anti-Gravity 6-Asteroid Vault)
    return {
      id: 'sb-7-98',
      age: 7,
      stageNumber: 98,
      gravityY: -195,
      launcher: { x: 80, y: 390, vx: 255, vy: 50 },
      portal: { x: 720, y: 120, r: 30 },
      asteroids: [
        { x: 295, y: 275, r: 46 },
        { x: 420, y: 160, r: 42 },
        { x: 435, y: 305, r: 42 },
        { x: 560, y: 235, r: 42 },
        { x: 645, y: 315, r: 38 },
        { x: 560, y: 110, r: 34 },
      ],
      wormholes: [
        { inX: 265, inY: 105, outX: 410, outY: 415, r: 28 },
        { inX: 590, inY: 415, outX: 625, outY: 120, r: 28 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 2 },
    };
  }

  if (age === 9 && stageNumber === 73) {
    // Age 9, Stage 73: Comet Arc Pro — Heavy Gravity 6-Asteroid Canyon + Precision Portal
    return {
      id: 'sb-9-73',
      age: 9,
      stageNumber: 73,
      gravityY: 215,
      launcher: { x: 80, y: 115, vx: 255, vy: -30 },
      portal: { x: 720, y: 125, r: 29 },
      asteroids: [
        { x: 295, y: 175, r: 46 },
        { x: 415, y: 125, r: 40 },
        { x: 430, y: 295, r: 44 },
        { x: 550, y: 225, r: 42 },
        { x: 635, y: 270, r: 38 },
        { x: 305, y: 310, r: 34 },
      ],
      wormholes: [
        { inX: 270, inY: 400, outX: 420, outY: 405, r: 26 },
        { inX: 615, inY: 400, outX: 630, outY: 125, r: 26 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 2 },
    };
  }

  if (age === 9 && stageNumber === 78) {
    // Age 9, Stage 78: Grav Well Pro — Zero-G 6-Asteroid Twin-Wall Citadel
    return {
      id: 'sb-9-78',
      age: 9,
      stageNumber: 78,
      gravityY: 0,
      launcher: { x: 80, y: 250, vx: 260, vy: 0 },
      portal: { x: 720, y: 250, r: 29 },
      asteroids: [
        { x: 280, y: 250, r: 48 },
        { x: 410, y: 150, r: 42 },
        { x: 410, y: 350, r: 42 },
        { x: 530, y: 250, r: 46 },
        { x: 635, y: 150, r: 38 },
        { x: 635, y: 350, r: 38 },
      ],
      wormholes: [
        { inX: 280, inY: 95, outX: 415, outY: 430, r: 26 },
        { inX: 640, inY: 430, outX: 645, outY: 250, r: 26 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 2 },
    };
  }

  if (age === 9 && stageNumber === 83) {
    // Age 9, Stage 83: Orbit Sling Pro — Extreme Anti-Gravity (-220) 6-Asteroid Slalom
    return {
      id: 'sb-9-83',
      age: 9,
      stageNumber: 83,
      gravityY: -220,
      launcher: { x: 80, y: 390, vx: 265, vy: 60 },
      portal: { x: 720, y: 380, r: 29 },
      asteroids: [
        { x: 285, y: 270, r: 46 },
        { x: 405, y: 170, r: 42 },
        { x: 425, y: 320, r: 42 },
        { x: 545, y: 230, r: 44 },
        { x: 630, y: 265, r: 38 },
        { x: 545, y: 365, r: 36 },
      ],
      wormholes: [
        { inX: 265, inY: 105, outX: 415, outY: 420, r: 26 },
        { inX: 625, inY: 110, outX: 635, outY: 380, r: 26 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 2 },
    };
  }

  if (age === 9 && stageNumber === 88) {
    // Age 9, Stage 88: Void Cannon Pro — Heavy Gravity (+225) 7-Asteroid Minefield
    return {
      id: 'sb-9-88',
      age: 9,
      stageNumber: 88,
      gravityY: 225,
      launcher: { x: 80, y: 110, vx: 265, vy: -40 },
      portal: { x: 720, y: 380, r: 28 },
      asteroids: [
        { x: 280, y: 160, r: 46 },
        { x: 390, y: 260, r: 42 },
        { x: 495, y: 165, r: 42 },
        { x: 510, y: 320, r: 42 },
        { x: 620, y: 235, r: 40 },
        { x: 385, y: 105, r: 32 },
        { x: 635, y: 345, r: 32 },
      ],
      wormholes: [
        { inX: 275, inY: 405, outX: 415, outY: 115, r: 26 },
        { inX: 645, inY: 110, outX: 625, outY: 405, r: 26 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 2 },
    };
  }

  if (age === 9 && stageNumber === 93) {
    // Age 9, Stage 93: Super Vortex Pro — Zero-G 7-Asteroid Honeycomb + Twin Wormholes
    return {
      id: 'sb-9-93',
      age: 9,
      stageNumber: 93,
      gravityY: 0,
      launcher: { x: 80, y: 385, vx: 265, vy: -25 },
      portal: { x: 720, y: 115, r: 28 },
      asteroids: [
        { x: 275, y: 350, r: 44 },
        { x: 285, y: 215, r: 38 },
        { x: 395, y: 255, r: 44 },
        { x: 505, y: 170, r: 42 },
        { x: 510, y: 345, r: 42 },
        { x: 615, y: 255, r: 40 },
        { x: 400, y: 120, r: 34 },
      ],
      wormholes: [
        { inX: 275, inY: 100, outX: 405, outY: 425, r: 26 },
        { inX: 645, inY: 410, outX: 630, outY: 115, r: 26 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 2 },
    };
  }

  // Age 9, Stage 98: Transcendent Star Grand Sovereign Finale — Extreme Anti-Gravity (-225) 7-Asteroid Gauntlet
  return {
    id: 'sb-9-98',
    age: 9,
    stageNumber: 98,
    gravityY: -225,
    launcher: { x: 80, y: 395, vx: 270, vy: 65 },
    portal: { x: 720, y: 115, r: 28 },
    asteroids: [
      { x: 285, y: 285, r: 46 },
      { x: 405, y: 160, r: 42 },
      { x: 420, y: 310, r: 42 },
      { x: 545, y: 235, r: 44 },
      { x: 640, y: 315, r: 38 },
      { x: 550, y: 110, r: 34 },
      { x: 300, y: 165, r: 34 },
    ],
    wormholes: [
      { inX: 250, inY: 95, outX: 405, outY: 420, r: 26 },
      { inX: 590, inY: 420, outX: 630, outY: 115, r: 26 },
    ],
    toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 2 },
  };
}
