import { AgeGroup } from '../types';
import type { SandboxStageSpec } from '../emergentSandbox';

export type CelestialSandboxStageNumber = 103 | 108 | 113 | 118 | 123 | 128;

export function getCelestialSandboxStage(
  age: AgeGroup,
  stageNumber: CelestialSandboxStageNumber
): SandboxStageSpec {
  // =========================================================================
  // AGE 7 CELESTIAL SANDBOX STAGES (103, 108, 113, 118, 123, 128)
  // =========================================================================
  if (age === 7 && stageNumber === 103) {
    // Age 7, Stage 103: Plasma Arc — Heavy Gravity + 5-Asteroid Ridge + Twin Wormholes
    return {
      id: 'sb-7-103',
      age: 7,
      stageNumber: 103,
      gravityY: 195,
      launcher: { x: 80, y: 115, vx: 245, vy: -15 },
      portal: { x: 718, y: 135, r: 30 },
      asteroids: [
        { x: 295, y: 185, r: 44 },
        { x: 425, y: 125, r: 40 },
        { x: 455, y: 285, r: 42 },
        { x: 585, y: 215, r: 42 },
        { x: 645, y: 355, r: 36 },
      ],
      wormholes: [
        { inX: 285, inY: 395, outX: 430, outY: 400, r: 27 },
        { inX: 590, inY: 400, outX: 625, outY: 135, r: 27 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 1, repulsor: 1 },
    };
  }

  if (age === 7 && stageNumber === 108) {
    // Age 7, Stage 108: Grav Singularity — Zero-G 6-Asteroid Hexagon + Twin Wormholes
    return {
      id: 'sb-7-108',
      age: 7,
      stageNumber: 108,
      gravityY: 0,
      launcher: { x: 80, y: 250, vx: 250, vy: 0 },
      portal: { x: 718, y: 375, r: 30 },
      asteroids: [
        { x: 290, y: 250, r: 46 },
        { x: 425, y: 145, r: 40 },
        { x: 425, y: 355, r: 40 },
        { x: 555, y: 250, r: 44 },
        { x: 635, y: 135, r: 36 },
        { x: 425, y: 250, r: 28 },
      ],
      wormholes: [
        { inX: 295, inY: 95, outX: 435, outY: 430, r: 27 },
        { inX: 635, inY: 410, outX: 645, outY: 315, r: 27 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 1 },
    };
  }

  if (age === 7 && stageNumber === 113) {
    // Age 7, Stage 113: Orbit Vortex — Anti-Gravity 6-Asteroid Corridor + Twin Wormholes
    return {
      id: 'sb-7-113',
      age: 7,
      stageNumber: 113,
      gravityY: -195,
      launcher: { x: 80, y: 390, vx: 250, vy: 45 },
      portal: { x: 718, y: 125, r: 30 },
      asteroids: [
        { x: 295, y: 280, r: 46 },
        { x: 420, y: 165, r: 42 },
        { x: 445, y: 320, r: 40 },
        { x: 575, y: 235, r: 42 },
        { x: 635, y: 375, r: 36 },
        { x: 555, y: 110, r: 34 },
      ],
      wormholes: [
        { inX: 300, inY: 110, outX: 460, outY: 420, r: 27 },
        { inX: 655, inY: 290, outX: 635, outY: 125, r: 27 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 1 },
    };
  }

  if (age === 7 && stageNumber === 118) {
    // Age 7, Stage 118: Nova Cannon — Heavy Gravity 6-Asteroid Cascade + Twin Wormholes
    return {
      id: 'sb-7-118',
      age: 7,
      stageNumber: 118,
      gravityY: 210,
      launcher: { x: 80, y: 110, vx: 250, vy: 15 },
      portal: { x: 718, y: 380, r: 30 },
      asteroids: [
        { x: 285, y: 150, r: 44 },
        { x: 350, y: 315, r: 42 },
        { x: 470, y: 210, r: 44 },
        { x: 545, y: 365, r: 38 },
        { x: 615, y: 195, r: 40 },
        { x: 390, y: 100, r: 34 },
      ],
      wormholes: [
        { inX: 275, inY: 405, outX: 490, outY: 105, r: 27 },
        { inX: 625, inY: 100, outX: 635, outY: 380, r: 27 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 1 },
    };
  }

  if (age === 7 && stageNumber === 123) {
    // Age 7, Stage 123: Hyper Vortex — Zero-G 7-Asteroid Vault + Twin Wormholes
    return {
      id: 'sb-7-123',
      age: 7,
      stageNumber: 123,
      gravityY: 0,
      launcher: { x: 80, y: 390, vx: 250, vy: -25 },
      portal: { x: 718, y: 118, r: 29 },
      asteroids: [
        { x: 270, y: 345, r: 44 },
        { x: 365, y: 195, r: 44 },
        { x: 465, y: 330, r: 42 },
        { x: 555, y: 185, r: 42 },
        { x: 630, y: 310, r: 40 },
        { x: 275, y: 115, r: 34 },
        { x: 480, y: 95, r: 34 },
      ],
      wormholes: [
        { inX: 255, inY: 225, outX: 460, outY: 425, r: 27 },
        { inX: 635, inY: 425, outX: 635, outY: 118, r: 27 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 1 },
    };
  }

  if (age === 7 && stageNumber === 128) {
    // Age 7, Stage 128: Eternal Star Finale — Anti-Gravity 7-Asteroid Citadel + Twin Wormholes
    return {
      id: 'sb-7-128',
      age: 7,
      stageNumber: 128,
      gravityY: -205,
      launcher: { x: 80, y: 125, vx: 255, vy: 45 },
      portal: { x: 720, y: 118, r: 29 },
      asteroids: [
        { x: 275, y: 155, r: 44 },
        { x: 355, y: 310, r: 44 },
        { x: 465, y: 185, r: 44 },
        { x: 545, y: 340, r: 42 },
        { x: 620, y: 200, r: 40 },
        { x: 455, y: 405, r: 34 },
        { x: 560, y: 95, r: 32 },
      ],
      wormholes: [
        { inX: 255, inY: 400, outX: 465, outY: 85, r: 27 },
        { inX: 640, inY: 410, outX: 640, outY: 118, r: 27 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 1 },
    };
  }

  // =========================================================================
  // AGE 9 CELESTIAL SANDBOX STAGES (103, 108, 113, 118, 123, 128)
  // =========================================================================
  if (age === 9 && stageNumber === 103) {
    // Age 9, Stage 103: Plasma Arc — Heavy Gravity 6-Asteroid Canyon + Twin Wormholes
    return {
      id: 'sb-9-103',
      age: 9,
      stageNumber: 103,
      gravityY: 225,
      launcher: { x: 76, y: 110, vx: 255, vy: -10 },
      portal: { x: 720, y: 120, r: 29 },
      asteroids: [
        { x: 280, y: 160, r: 46 },
        { x: 390, y: 270, r: 44 },
        { x: 485, y: 145, r: 42 },
        { x: 565, y: 295, r: 44 },
        { x: 630, y: 195, r: 36 },
        { x: 335, y: 395, r: 34 },
      ],
      wormholes: [
        { inX: 255, inY: 410, outX: 485, outY: 395, r: 26 },
        { inX: 635, inY: 405, outX: 635, outY: 120, r: 26 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 1 },
    };
  }

  if (age === 9 && stageNumber === 108) {
    // Age 9, Stage 108: Grav Singularity — Zero-G 7-Asteroid Gauntlet + Twin Wormholes
    return {
      id: 'sb-9-108',
      age: 9,
      stageNumber: 108,
      gravityY: 0,
      launcher: { x: 76, y: 250, vx: 260, vy: 0 },
      portal: { x: 720, y: 250, r: 29 },
      asteroids: [
        { x: 275, y: 250, r: 46 },
        { x: 395, y: 145, r: 44 },
        { x: 395, y: 355, r: 44 },
        { x: 515, y: 250, r: 46 },
        { x: 615, y: 140, r: 38 },
        { x: 615, y: 360, r: 38 },
        { x: 395, y: 250, r: 26 },
      ],
      wormholes: [
        { inX: 275, inY: 95, outX: 515, outY: 420, r: 26 },
        { inX: 655, inY: 430, outX: 635, outY: 250, r: 26 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 1 },
    };
  }

  if (age === 9 && stageNumber === 113) {
    // Age 9, Stage 113: Orbit Vortex — Anti-Gravity 7-Asteroid Fortress + Twin Wormholes
    return {
      id: 'sb-9-113',
      age: 9,
      stageNumber: 113,
      gravityY: -225,
      launcher: { x: 76, y: 130, vx: 255, vy: 35 },
      portal: { x: 720, y: 380, r: 29 },
      asteroids: [
        { x: 275, y: 200, r: 46 },
        { x: 385, y: 330, r: 44 },
        { x: 475, y: 170, r: 44 },
        { x: 560, y: 310, r: 44 },
        { x: 630, y: 170, r: 38 },
        { x: 385, y: 100, r: 34 },
        { x: 560, y: 100, r: 32 },
      ],
      wormholes: [
        { inX: 265, inY: 405, outX: 475, outY: 420, r: 26 },
        { inX: 635, inY: 90, outX: 635, outY: 380, r: 26 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 1 },
    };
  }

  if (age === 9 && stageNumber === 118) {
    // Age 9, Stage 118: Nova Cannon — Heavy Gravity 7-Asteroid Slalom + Twin Wormholes
    return {
      id: 'sb-9-118',
      age: 9,
      stageNumber: 118,
      gravityY: 235,
      launcher: { x: 76, y: 110, vx: 260, vy: 15 },
      portal: { x: 720, y: 380, r: 28 },
      asteroids: [
        { x: 275, y: 150, r: 46 },
        { x: 355, y: 300, r: 44 },
        { x: 465, y: 190, r: 44 },
        { x: 540, y: 345, r: 42 },
        { x: 620, y: 195, r: 40 },
        { x: 455, y: 85, r: 34 },
        { x: 255, y: 350, r: 32 },
      ],
      wormholes: [
        { inX: 265, inY: 425, outX: 480, outY: 420, r: 26 },
        { inX: 635, inY: 100, outX: 635, outY: 380, r: 26 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 1 },
    };
  }

  if (age === 9 && stageNumber === 123) {
    // Age 9, Stage 123: Hyper Vortex — Zero-G 7-Asteroid Helix + Twin Wormholes
    return {
      id: 'sb-9-123',
      age: 9,
      stageNumber: 123,
      gravityY: 0,
      launcher: { x: 76, y: 395, vx: 260, vy: -30 },
      portal: { x: 722, y: 112, r: 28 },
      asteroids: [
        { x: 265, y: 340, r: 46 },
        { x: 365, y: 190, r: 44 },
        { x: 465, y: 335, r: 44 },
        { x: 555, y: 185, r: 44 },
        { x: 630, y: 315, r: 40 },
        { x: 270, y: 110, r: 34 },
        { x: 470, y: 95, r: 34 },
      ],
      wormholes: [
        { inX: 250, inY: 220, outX: 465, outY: 430, r: 26 },
        { inX: 635, inY: 430, outX: 635, outY: 112, r: 26 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 1 },
    };
  }

  // Age 9, Stage 128: Eternal Star Grand Finale — Anti-Gravity 8-Asteroid Citadel + Twin Wormholes
  return {
    id: 'sb-9-128',
    age: 9,
    stageNumber: 128,
    gravityY: -235,
    launcher: { x: 76, y: 120, vx: 265, vy: 45 },
    portal: { x: 722, y: 112, r: 28 },
    asteroids: [
      { x: 270, y: 155, r: 46 },
      { x: 350, y: 310, r: 44 },
      { x: 460, y: 180, r: 44 },
      { x: 540, y: 340, r: 44 },
      { x: 620, y: 200, r: 40 },
      { x: 450, y: 410, r: 34 },
      { x: 560, y: 95, r: 32 },
      { x: 255, y: 300, r: 30 },
    ],
    wormholes: [
      { inX: 245, inY: 415, outX: 465, outY: 85, r: 26 },
      { inX: 640, inY: 415, outX: 640, outY: 112, r: 26 },
    ],
    toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 1 },
  };
}
