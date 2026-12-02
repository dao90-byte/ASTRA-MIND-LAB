import { AgeGroup } from '../types';
import type { SandboxStageSpec } from '../emergentSandbox';

export type ExtraSandboxStageNumber = 43 | 48 | 53 | 58 | 63 | 68;

export function getExtraSandboxStage(
  age: AgeGroup,
  stageNumber: ExtraSandboxStageNumber
): SandboxStageSpec {
  if (age === 7 && stageNumber === 43) {
    // Age 7, Stage 43: Gravity Sling — Dual-Wormhole Asteroid Gauntlet
    return {
      id: 'sb-7-43',
      age: 7,
      stageNumber: 43,
      gravityY: 165,
      launcher: { x: 80, y: 130, vx: 235, vy: -20 },
      portal: { x: 710, y: 145, r: 34 },
      asteroids: [
        { x: 330, y: 190, r: 46 },
        { x: 475, y: 270, r: 44 },
        { x: 595, y: 235, r: 40 },
      ],
      wormholes: [
        { inX: 300, inY: 385, outX: 440, outY: 385, r: 28 },
        { inX: 610, inY: 390, outX: 615, outY: 145, r: 28 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 1, repulsor: 1 },
    };
  }

  if (age === 7 && stageNumber === 48) {
    // Age 7, Stage 48: Wormhole Twin — Zero-G Four-Asteroid Diamond
    return {
      id: 'sb-7-48',
      age: 7,
      stageNumber: 48,
      gravityY: 0,
      launcher: { x: 80, y: 250, vx: 240, vy: 0 },
      portal: { x: 715, y: 120, r: 34 },
      asteroids: [
        { x: 315, y: 250, r: 48 },
        { x: 470, y: 160, r: 42 },
        { x: 470, y: 345, r: 42 },
        { x: 595, y: 245, r: 42 },
      ],
      wormholes: [
        { inX: 315, inY: 95, outX: 460, outY: 425, r: 28 },
        { inX: 640, inY: 400, outX: 625, outY: 125, r: 28 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 1, repulsor: 1 },
    };
  }

  if (age === 7 && stageNumber === 53) {
    // Age 7, Stage 53: Tri-Orbit — Triple-Wormhole Chain in Anti-Gravity
    return {
      id: 'sb-7-53',
      age: 7,
      stageNumber: 53,
      gravityY: -155,
      launcher: { x: 80, y: 385, vx: 230, vy: 10 },
      portal: { x: 710, y: 375, r: 34 },
      asteroids: [
        { x: 295, y: 250, r: 46 },
        { x: 445, y: 245, r: 46 },
        { x: 585, y: 245, r: 44 },
      ],
      wormholes: [
        { inX: 270, inY: 110, outX: 410, outY: 405, r: 28 },
        { inX: 525, inY: 115, outX: 590, outY: 380, r: 28 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 1 },
    };
  }

  if (age === 7 && stageNumber === 58) {
    // Age 7, Stage 58: Nova Engine — Heavy Gravity 4-Asteroid Canyon + Twin Wormholes
    return {
      id: 'sb-7-58',
      age: 7,
      stageNumber: 58,
      gravityY: 185,
      launcher: { x: 80, y: 125, vx: 240, vy: -25 },
      portal: { x: 715, y: 370, r: 33 },
      asteroids: [
        { x: 310, y: 195, r: 48 },
        { x: 455, y: 265, r: 44 },
        { x: 575, y: 175, r: 42 },
        { x: 590, y: 310, r: 38 },
      ],
      wormholes: [
        { inX: 290, inY: 390, outX: 430, outY: 125, r: 28 },
        { inX: 655, inY: 120, outX: 635, outY: 410, r: 28 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 1 },
    };
  }

  if (age === 7 && stageNumber === 63) {
    // Age 7, Stage 63: Cosmos Gate — Zero-G 5-Asteroid Labyrinth + Twin Wormholes
    return {
      id: 'sb-7-63',
      age: 7,
      stageNumber: 63,
      gravityY: 0,
      launcher: { x: 80, y: 380, vx: 245, vy: -15 },
      portal: { x: 715, y: 120, r: 32 },
      asteroids: [
        { x: 295, y: 345, r: 44 },
        { x: 415, y: 240, r: 44 },
        { x: 540, y: 165, r: 42 },
        { x: 540, y: 345, r: 42 },
        { x: 640, y: 245, r: 36 },
      ],
      wormholes: [
        { inX: 300, inY: 115, outX: 425, outY: 415, r: 28 },
        { inX: 655, inY: 400, outX: 625, outY: 120, r: 28 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 2 },
    };
  }

  if (age === 7 && stageNumber === 68) {
    // Age 7, Stage 68: Omega Star Finale — Anti-Gravity 5-Asteroid Fortress + Twin Wormholes
    return {
      id: 'sb-7-68',
      age: 7,
      stageNumber: 68,
      gravityY: -175,
      launcher: { x: 80, y: 380, vx: 245, vy: 15 },
      portal: { x: 715, y: 120, r: 32 },
      asteroids: [
        { x: 305, y: 235, r: 46 },
        { x: 435, y: 160, r: 40 },
        { x: 455, y: 310, r: 42 },
        { x: 585, y: 235, r: 44 },
        { x: 655, y: 340, r: 36 },
      ],
      wormholes: [
        { inX: 285, inY: 110, outX: 420, outY: 415, r: 28 },
        { inX: 590, inY: 410, outX: 620, outY: 120, r: 28 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 2 },
    };
  }

  if (age === 9 && stageNumber === 43) {
    // Age 9, Stage 43: Gravity Sling Pro — Heavy Gravity + Twin Wormholes + 4 Asteroids
    return {
      id: 'sb-9-43',
      age: 9,
      stageNumber: 43,
      gravityY: 205,
      launcher: { x: 80, y: 120, vx: 250, vy: -30 },
      portal: { x: 715, y: 120, r: 32 },
      asteroids: [
        { x: 315, y: 200, r: 48 },
        { x: 450, y: 135, r: 42 },
        { x: 480, y: 295, r: 42 },
        { x: 605, y: 245, r: 44 },
      ],
      wormholes: [
        { inX: 295, inY: 395, outX: 440, outY: 390, r: 27 },
        { inX: 620, inY: 395, outX: 625, outY: 125, r: 27 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 2 },
    };
  }

  if (age === 9 && stageNumber === 48) {
    // Age 9, Stage 48: Wormhole Twin Pro — Zero-G 5-Asteroid Fortress
    return {
      id: 'sb-9-48',
      age: 9,
      stageNumber: 48,
      gravityY: 0,
      launcher: { x: 80, y: 250, vx: 255, vy: 0 },
      portal: { x: 718, y: 250, r: 32 },
      asteroids: [
        { x: 305, y: 250, r: 48 },
        { x: 455, y: 145, r: 42 },
        { x: 455, y: 355, r: 42 },
        { x: 565, y: 250, r: 44 },
        { x: 645, y: 365, r: 36 },
      ],
      wormholes: [
        { inX: 305, inY: 95, outX: 445, outY: 430, r: 27 },
        { inX: 600, inY: 430, outX: 635, outY: 165, r: 27 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 2 },
    };
  }

  if (age === 9 && stageNumber === 53) {
    // Age 9, Stage 53: Tri-Orbit — Triple-Wormhole Anti-Gravity Gauntlet
    return {
      id: 'sb-9-53',
      age: 9,
      stageNumber: 53,
      gravityY: -195,
      launcher: { x: 80, y: 390, vx: 250, vy: 15 },
      portal: { x: 718, y: 380, r: 31 },
      asteroids: [
        { x: 290, y: 245, r: 48 },
        { x: 430, y: 245, r: 46 },
        { x: 565, y: 245, r: 46 },
        { x: 660, y: 235, r: 38 },
      ],
      wormholes: [
        { inX: 265, inY: 105, outX: 405, outY: 410, r: 27 },
        { inX: 525, inY: 110, outX: 590, outY: 385, r: 27 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 2 },
    };
  }

  if (age === 9 && stageNumber === 58) {
    // Age 9, Stage 58: Nova Engine Pro — High-Gravity 5-Asteroid Maze + Twin Wormholes
    return {
      id: 'sb-9-58',
      age: 9,
      stageNumber: 58,
      gravityY: 220,
      launcher: { x: 80, y: 120, vx: 255, vy: -30 },
      portal: { x: 718, y: 375, r: 31 },
      asteroids: [
        { x: 300, y: 195, r: 48 },
        { x: 430, y: 270, r: 44 },
        { x: 550, y: 185, r: 42 },
        { x: 555, y: 320, r: 40 },
        { x: 650, y: 255, r: 36 },
      ],
      wormholes: [
        { inX: 280, inY: 395, outX: 415, outY: 115, r: 27 },
        { inX: 650, inY: 115, outX: 625, outY: 395, r: 27 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 2 },
    };
  }

  if (age === 9 && stageNumber === 63) {
    // Age 9, Stage 63: Cosmos Gate Pro — Zero-G 6-Asteroid Citadel + Twin Wormholes
    return {
      id: 'sb-9-63',
      age: 9,
      stageNumber: 63,
      gravityY: 0,
      launcher: { x: 80, y: 385, vx: 260, vy: -20 },
      portal: { x: 720, y: 115, r: 30 },
      asteroids: [
        { x: 285, y: 350, r: 44 },
        { x: 395, y: 245, r: 44 },
        { x: 515, y: 165, r: 42 },
        { x: 515, y: 340, r: 42 },
        { x: 620, y: 250, r: 40 },
        { x: 285, y: 215, r: 36 },
      ],
      wormholes: [
        { inX: 295, inY: 105, outX: 410, outY: 420, r: 27 },
        { inX: 645, inY: 405, outX: 625, outY: 115, r: 27 },
      ],
      toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 2 },
    };
  }

  // Age 9, Stage 68: Omega Star Apex Finale — Intense Anti-Gravity 6-Asteroid Fortress + Twin Wormholes
  return {
    id: 'sb-9-68',
    age: 9,
    stageNumber: 68,
    gravityY: -210,
    launcher: { x: 80, y: 390, vx: 260, vy: 55 },
    portal: { x: 720, y: 115, r: 30 },
    asteroids: [
      { x: 295, y: 280, r: 48 },
      { x: 420, y: 155, r: 42 },
      { x: 435, y: 305, r: 42 },
      { x: 560, y: 235, r: 44 },
      { x: 645, y: 315, r: 38 },
      { x: 545, y: 110, r: 34 },
    ],
    wormholes: [
      { inX: 265, inY: 105, outX: 410, outY: 415, r: 27 },
      { inX: 590, inY: 415, outX: 625, outY: 115, r: 27 },
    ],
    toolbox: { plank: 2, bumper: 2, wind: 2, attractor: 2, repulsor: 2 },
  };
}
