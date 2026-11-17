import { LevelData } from '../types/game';

export const LEVELS: LevelData[] = [
  // ================= STAGE 1: EMERALD HAVEN =================
  {
    id: 1,
    title: 'Stage 1: Emerald Haven',
    subtitle: 'Lush meadows, gentle slopes, and friendly creatures',
    theme: 'emerald',
    worldWidth: 3400,
    worldHeight: 700,
    spawnPoint: { x: 80, y: 500 },
    goal: { x: 3180, y: 440, w: 60, h: 100 },
    checkpoints: [
      { x: 1550, y: 470, w: 30, h: 70 },
    ],
    platforms: [
      // Ground sections
      { x: 0, y: 540, w: 750, h: 160, type: 'solid' },
      { x: 850, y: 540, w: 600, h: 160, type: 'solid' },
      { x: 1530, y: 540, w: 700, h: 160, type: 'solid' },
      { x: 2320, y: 540, w: 1080, h: 160, type: 'solid' },

      // Floating platforms
      { x: 260, y: 440, w: 130, h: 22, type: 'solid' },
      { x: 440, y: 350, w: 140, h: 22, type: 'solid' },
      { x: 620, y: 280, w: 140, h: 22, type: 'solid' },

      // Gap 1 stepping stones
      { x: 760, y: 460, w: 80, h: 20, type: 'solid' },

      // Mid area climbing terraces
      { x: 960, y: 440, w: 120, h: 22, type: 'solid' },
      { x: 1140, y: 360, w: 130, h: 22, type: 'solid' },
      { x: 1320, y: 300, w: 140, h: 22, type: 'solid' },

      // Moving platform over gap 2
      {
        x: 1430,
        y: 450,
        w: 90,
        h: 20,
        type: 'moving',
        moveAxis: 'y',
        moveRange: 80,
        moveSpeed: 1.4,
        startX: 1430,
        startY: 450,
      },

      // High vantage point
      { x: 1720, y: 380, w: 140, h: 22, type: 'solid' },
      { x: 1920, y: 310, w: 150, h: 22, type: 'solid' },
      { x: 2120, y: 240, w: 140, h: 22, type: 'solid' },

      // Gap 3 stepping platform
      { x: 2240, y: 460, w: 70, h: 20, type: 'solid' },

      // Final stretch terraces
      { x: 2480, y: 440, w: 120, h: 22, type: 'solid' },
      { x: 2680, y: 360, w: 140, h: 22, type: 'solid' },
      { x: 2880, y: 290, w: 150, h: 22, type: 'solid' },
    ],
    collectibles: [
      // Intro coins
      { id: 'c1', x: 180, y: 490, type: 'coin', collected: false, baseY: 490, hoverOffset: 0, rotation: 0 },
      { id: 'c2', x: 210, y: 480, type: 'coin', collected: false, baseY: 480, hoverOffset: 0.5, rotation: 0 },
      { id: 'c3', x: 240, y: 490, type: 'coin', collected: false, baseY: 490, hoverOffset: 1, rotation: 0 },

      // Arc on floating platforms
      { id: 'c4', x: 320, y: 390, type: 'coin', collected: false, baseY: 390, hoverOffset: 0, rotation: 0 },
      { id: 'c5', x: 500, y: 300, type: 'coin', collected: false, baseY: 300, hoverOffset: 0.3, rotation: 0 },
      { id: 'c6', x: 680, y: 230, type: 'gem', collected: false, baseY: 230, hoverOffset: 0.6, rotation: 0 },

      // Midfield coins
      { id: 'c7', x: 1020, y: 390, type: 'coin', collected: false, baseY: 390, hoverOffset: 0, rotation: 0 },
      { id: 'c8', x: 1200, y: 310, type: 'coin', collected: false, baseY: 310, hoverOffset: 0.4, rotation: 0 },
      { id: 'c9', x: 1380, y: 250, type: 'gem', collected: false, baseY: 250, hoverOffset: 0.8, rotation: 0 },

      // Run stretch coins
      { id: 'c10', x: 1650, y: 490, type: 'coin', collected: false, baseY: 490, hoverOffset: 0, rotation: 0 },
      { id: 'c11', x: 1700, y: 490, type: 'coin', collected: false, baseY: 490, hoverOffset: 0.2, rotation: 0 },
      { id: 'c12', x: 1750, y: 490, type: 'coin', collected: false, baseY: 490, hoverOffset: 0.4, rotation: 0 },
      { id: 'c13', x: 1800, y: 490, type: 'coin', collected: false, baseY: 490, hoverOffset: 0.6, rotation: 0 },

      // High sky rewards
      { id: 'c14', x: 2190, y: 190, type: 'gem', collected: false, baseY: 190, hoverOffset: 0.2, rotation: 0 },

      // End sprint coins
      { id: 'c15', x: 2540, y: 390, type: 'coin', collected: false, baseY: 390, hoverOffset: 0, rotation: 0 },
      { id: 'c16', x: 2740, y: 310, type: 'coin', collected: false, baseY: 310, hoverOffset: 0.3, rotation: 0 },
      { id: 'c17', x: 2950, y: 240, type: 'gem', collected: false, baseY: 240, hoverOffset: 0.7, rotation: 0 },
      { id: 'c18', x: 3080, y: 490, type: 'coin', collected: false, baseY: 490, hoverOffset: 0, rotation: 0 },
      { id: 'c19', x: 3120, y: 490, type: 'coin', collected: false, baseY: 490, hoverOffset: 0.2, rotation: 0 },
    ],
    enemies: [
      { id: 'e1', x: 420, y: 512, w: 34, h: 28, vx: 55, type: 'patrol', minX: 300, maxX: 640, isDead: false, squashTimer: 0, facingLeft: false },
      { id: 'e2', x: 1040, y: 512, w: 34, h: 28, vx: 60, type: 'patrol', minX: 920, maxX: 1220, isDead: false, squashTimer: 0, facingLeft: true },
      { id: 'e3', x: 1850, y: 512, w: 34, h: 28, vx: 65, type: 'patrol', minX: 1680, maxX: 2050, isDead: false, squashTimer: 0, facingLeft: false },
      { id: 'e4', x: 2600, y: 512, w: 34, h: 28, vx: 70, type: 'patrol', minX: 2400, maxX: 2850, isDead: false, squashTimer: 0, facingLeft: true },
    ],
    springPads: [
      { id: 'sp1', x: 700, y: 524, w: 38, h: 16, power: 860, compressed: 0 },
      { id: 'sp2', x: 1960, y: 524, w: 38, h: 16, power: 900, compressed: 0 },
    ],
    crates: [
      { id: 'cr1', x: 500, y: 490, w: 36, h: 36, hp: 1, drop: 'speed', broken: false, shakeTimer: 0 },
      { id: 'cr2', x: 1260, y: 490, w: 36, h: 36, hp: 1, drop: 'shield', broken: false, shakeTimer: 0 },
      { id: 'cr3', x: 2180, y: 490, w: 36, h: 36, hp: 1, drop: 'magnet', broken: false, shakeTimer: 0 },
    ],
  },

  // ================= STAGE 2: SUNSET TERRACES =================
  {
    id: 2,
    title: 'Stage 2: Sunset Terraces',
    subtitle: 'Golden hour rooftops, moving lifts, and patrol drones',
    theme: 'sunset',
    worldWidth: 3800,
    worldHeight: 700,
    spawnPoint: { x: 80, y: 500 },
    goal: { x: 3600, y: 390, w: 60, h: 100 },
    checkpoints: [
      { x: 1800, y: 470, w: 30, h: 70 },
    ],
    platforms: [
      // Ground islands
      { x: 0, y: 540, w: 550, h: 160, type: 'solid' },
      { x: 700, y: 540, w: 500, h: 160, type: 'solid' },
      { x: 1350, y: 540, w: 580, h: 160, type: 'solid' },
      { x: 2100, y: 540, w: 520, h: 160, type: 'solid' },
      { x: 2800, y: 540, w: 1000, h: 160, type: 'solid' },

      // Rooftop terraces
      { x: 200, y: 430, w: 130, h: 22, type: 'solid' },
      { x: 380, y: 340, w: 130, h: 22, type: 'solid' },

      // Moving platform 1 (horizontal over gap 1)
      {
        x: 560,
        y: 460,
        w: 100,
        h: 20,
        type: 'moving',
        moveAxis: 'x',
        moveRange: 110,
        moveSpeed: 1.6,
        startX: 560,
        startY: 460,
      },

      // Mid climbing route
      { x: 820, y: 430, w: 120, h: 22, type: 'solid' },
      { x: 1000, y: 340, w: 140, h: 22, type: 'solid' },

      // Moving platform 2 (vertical over gap 2)
      {
        x: 1230,
        y: 440,
        w: 90,
        h: 20,
        type: 'moving',
        moveAxis: 'y',
        moveRange: 120,
        moveSpeed: 1.8,
        startX: 1230,
        startY: 440,
      },

      // Checkpoint zone platforms
      { x: 1520, y: 420, w: 130, h: 22, type: 'solid' },
      { x: 1700, y: 320, w: 150, h: 22, type: 'solid' },

      // Moving platform 3 (horizontal over canyon)
      {
        x: 1950,
        y: 440,
        w: 110,
        h: 20,
        type: 'moving',
        moveAxis: 'x',
        moveRange: 120,
        moveSpeed: 2.0,
        startX: 1950,
        startY: 440,
      },

      // High skyway route
      { x: 2250, y: 380, w: 130, h: 22, type: 'solid' },
      { x: 2450, y: 290, w: 140, h: 22, type: 'solid' },

      // Moving platform 4
      {
        x: 2650,
        y: 380,
        w: 100,
        h: 20,
        type: 'moving',
        moveAxis: 'y',
        moveRange: 100,
        moveSpeed: 2.2,
        startX: 2650,
        startY: 380,
      },

      // Final stretch platforms
      { x: 3000, y: 440, w: 140, h: 22, type: 'solid' },
      { x: 3220, y: 360, w: 150, h: 22, type: 'solid' },
      { x: 3450, y: 450, w: 140, h: 22, type: 'solid' },
    ],
    collectibles: [
      { id: 's2_c1', x: 250, y: 380, type: 'coin', collected: false, baseY: 380, hoverOffset: 0, rotation: 0 },
      { id: 's2_c2', x: 440, y: 290, type: 'gem', collected: false, baseY: 290, hoverOffset: 0.5, rotation: 0 },
      { id: 's2_c3', x: 880, y: 380, type: 'coin', collected: false, baseY: 380, hoverOffset: 0, rotation: 0 },
      { id: 's2_c4', x: 1060, y: 290, type: 'coin', collected: false, baseY: 290, hoverOffset: 0.3, rotation: 0 },
      { id: 's2_c5', x: 1400, y: 480, type: 'coin', collected: false, baseY: 480, hoverOffset: 0, rotation: 0 },
      { id: 's2_c6', x: 1450, y: 480, type: 'coin', collected: false, baseY: 480, hoverOffset: 0.2, rotation: 0 },
      { id: 's2_c7', x: 1770, y: 270, type: 'gem', collected: false, baseY: 270, hoverOffset: 0.6, rotation: 0 },
      { id: 's2_c8', x: 2310, y: 330, type: 'coin', collected: false, baseY: 330, hoverOffset: 0, rotation: 0 },
      { id: 's2_c9', x: 2510, y: 240, type: 'gem', collected: false, baseY: 240, hoverOffset: 0.5, rotation: 0 },
      { id: 's2_c10', x: 3060, y: 390, type: 'coin', collected: false, baseY: 390, hoverOffset: 0, rotation: 0 },
      { id: 's2_c11', x: 3290, y: 310, type: 'gem', collected: false, baseY: 310, hoverOffset: 0.7, rotation: 0 },
      { id: 's2_c12', x: 3500, y: 400, type: 'coin', collected: false, baseY: 400, hoverOffset: 0, rotation: 0 },
    ],
    enemies: [
      { id: 's2_e1', x: 350, y: 512, w: 34, h: 28, vx: 70, type: 'patrol', minX: 200, maxX: 500, isDead: false, squashTimer: 0, facingLeft: false },
      { id: 's2_e2', x: 920, y: 512, w: 34, h: 28, vx: 75, type: 'patrol', minX: 750, maxX: 1100, isDead: false, squashTimer: 0, facingLeft: true },
      { id: 's2_e3', x: 1580, y: 280, w: 32, h: 26, vx: 80, type: 'drone', minX: 1450, maxX: 1800, isDead: false, squashTimer: 0, facingLeft: false },
      { id: 's2_e4', x: 2300, y: 512, w: 34, h: 28, vx: 85, type: 'patrol', minX: 2150, maxX: 2550, isDead: false, squashTimer: 0, facingLeft: true },
      { id: 's2_e5', x: 3100, y: 260, w: 32, h: 26, vx: 90, type: 'drone', minX: 2950, maxX: 3350, isDead: false, squashTimer: 0, facingLeft: true },
    ],
    springPads: [
      { id: 's2_sp1', x: 480, y: 524, w: 38, h: 16, power: 880, compressed: 0 },
      { id: 's2_sp2', x: 1750, y: 524, w: 38, h: 16, power: 940, compressed: 0 },
      { id: 's2_sp3', x: 2750, y: 524, w: 38, h: 16, power: 920, compressed: 0 },
    ],
    crates: [
      { id: 's2_cr1', x: 800, y: 490, w: 36, h: 36, hp: 1, drop: 'speed', broken: false, shakeTimer: 0 },
      { id: 's2_cr2', x: 1600, y: 490, w: 36, h: 36, hp: 1, drop: 'heart', broken: false, shakeTimer: 0 },
      { id: 's2_cr3', x: 3180, y: 490, w: 36, h: 36, hp: 1, drop: 'shield', broken: false, shakeTimer: 0 },
    ],
  },

  // ================= STAGE 3: NEON CITADEL =================
  {
    id: 3,
    title: 'Stage 3: Neon Citadel',
    subtitle: 'Cyber skyline, glowing neon crystals, and high-altitude leaps',
    theme: 'citadel',
    worldWidth: 4200,
    worldHeight: 700,
    spawnPoint: { x: 80, y: 500 },
    goal: { x: 4000, y: 390, w: 60, h: 100 },
    checkpoints: [
      { x: 2000, y: 470, w: 30, h: 70 },
    ],
    platforms: [
      // Base platforms
      { x: 0, y: 540, w: 500, h: 160, type: 'solid' },
      { x: 650, y: 540, w: 450, h: 160, type: 'solid' },
      { x: 1250, y: 540, w: 500, h: 160, type: 'solid' },
      { x: 1900, y: 540, w: 500, h: 160, type: 'solid' },
      { x: 2550, y: 540, w: 450, h: 160, type: 'solid' },
      { x: 3150, y: 540, w: 1050, h: 160, type: 'solid' },

      // High neon towers
      { x: 220, y: 420, w: 120, h: 22, type: 'solid' },
      { x: 390, y: 320, w: 130, h: 22, type: 'solid' },
      { x: 550, y: 220, w: 120, h: 22, type: 'solid' },

      // Moving cyber lifts
      {
        x: 520,
        y: 440,
        w: 100,
        h: 20,
        type: 'moving',
        moveAxis: 'x',
        moveRange: 120,
        moveSpeed: 2.2,
        startX: 520,
        startY: 440,
      },
      {
        x: 1120,
        y: 420,
        w: 90,
        h: 20,
        type: 'moving',
        moveAxis: 'y',
        moveRange: 140,
        moveSpeed: 2.4,
        startX: 1120,
        startY: 420,
      },

      // Mid citadel crystal route
      { x: 1380, y: 420, w: 120, h: 22, type: 'solid' },
      { x: 1560, y: 320, w: 130, h: 22, type: 'solid' },
      { x: 1740, y: 230, w: 140, h: 22, type: 'solid' },

      // High-speed aerial transit
      {
        x: 2420,
        y: 430,
        w: 100,
        h: 20,
        type: 'moving',
        moveAxis: 'x',
        moveRange: 130,
        moveSpeed: 2.5,
        startX: 2420,
        startY: 430,
      },
      {
        x: 3020,
        y: 410,
        w: 90,
        h: 20,
        type: 'moving',
        moveAxis: 'y',
        moveRange: 130,
        moveSpeed: 2.6,
        startX: 3020,
        startY: 410,
      },

      // Final grand pyramid
      { x: 3300, y: 450, w: 140, h: 22, type: 'solid' },
      { x: 3500, y: 370, w: 150, h: 22, type: 'solid' },
      { x: 3720, y: 280, w: 160, h: 22, type: 'solid' },
    ],
    collectibles: [
      { id: 's3_c1', x: 280, y: 370, type: 'coin', collected: false, baseY: 370, hoverOffset: 0, rotation: 0 },
      { id: 's3_c2', x: 450, y: 270, type: 'coin', collected: false, baseY: 270, hoverOffset: 0.3, rotation: 0 },
      { id: 's3_c3', x: 610, y: 170, type: 'gem', collected: false, baseY: 170, hoverOffset: 0.6, rotation: 0 },
      { id: 's3_c4', x: 1440, y: 370, type: 'coin', collected: false, baseY: 370, hoverOffset: 0, rotation: 0 },
      { id: 's3_c5', x: 1620, y: 270, type: 'gem', collected: false, baseY: 270, hoverOffset: 0.4, rotation: 0 },
      { id: 's3_c6', x: 1810, y: 180, type: 'gem', collected: false, baseY: 180, hoverOffset: 0.8, rotation: 0 },
      { id: 's3_c7', x: 2650, y: 480, type: 'coin', collected: false, baseY: 480, hoverOffset: 0, rotation: 0 },
      { id: 's3_c8', x: 2700, y: 480, type: 'coin', collected: false, baseY: 480, hoverOffset: 0.2, rotation: 0 },
      { id: 's3_c9', x: 3370, y: 400, type: 'coin', collected: false, baseY: 400, hoverOffset: 0, rotation: 0 },
      { id: 's3_c10', x: 3570, y: 320, type: 'gem', collected: false, baseY: 320, hoverOffset: 0.5, rotation: 0 },
      { id: 's3_c11', x: 3800, y: 230, type: 'gem', collected: false, baseY: 230, hoverOffset: 0.9, rotation: 0 },
    ],
    enemies: [
      { id: 's3_e1', x: 320, y: 512, w: 34, h: 28, vx: 80, type: 'patrol', minX: 180, maxX: 460, isDead: false, squashTimer: 0, facingLeft: false },
      { id: 's3_e2', x: 800, y: 512, w: 34, h: 28, vx: 85, type: 'patrol', minX: 680, maxX: 1020, isDead: false, squashTimer: 0, facingLeft: true },
      { id: 's3_e3', x: 1480, y: 270, w: 32, h: 26, vx: 95, type: 'drone', minX: 1350, maxX: 1720, isDead: false, squashTimer: 0, facingLeft: false },
      { id: 's3_e4', x: 2100, y: 512, w: 34, h: 28, vx: 90, type: 'patrol', minX: 1950, maxX: 2350, isDead: false, squashTimer: 0, facingLeft: true },
      { id: 's3_e5', x: 2750, y: 280, w: 32, h: 26, vx: 100, type: 'drone', minX: 2600, maxX: 2950, isDead: false, squashTimer: 0, facingLeft: true },
      { id: 's3_e6', x: 3450, y: 512, w: 34, h: 28, vx: 95, type: 'patrol', minX: 3250, maxX: 3800, isDead: false, squashTimer: 0, facingLeft: false },
    ],
    springPads: [
      { id: 's3_sp1', x: 440, y: 524, w: 38, h: 16, power: 920, compressed: 0 },
      { id: 's3_sp2', x: 1680, y: 524, w: 38, h: 16, power: 960, compressed: 0 },
      { id: 's3_sp3', x: 2340, y: 524, w: 38, h: 16, power: 950, compressed: 0 },
      { id: 's3_sp4', x: 3650, y: 524, w: 38, h: 16, power: 960, compressed: 0 },
    ],
    crates: [
      { id: 's3_cr1', x: 740, y: 490, w: 36, h: 36, hp: 1, drop: 'speed', broken: false, shakeTimer: 0 },
      { id: 's3_cr2', x: 1980, y: 490, w: 36, h: 36, hp: 1, drop: 'heart', broken: false, shakeTimer: 0 },
      { id: 's3_cr3', x: 2800, y: 490, w: 36, h: 36, hp: 1, drop: 'shield', broken: false, shakeTimer: 0 },
    ],
  },

  // ================= STAGE 4: CRYSTAL CAVERNS =================
  {
    id: 4,
    title: 'Stage 4: Crystal Caverns',
    subtitle: 'Bioluminescent grottos, glowing spore pads, and subterranean bridges',
    theme: 'caverns',
    worldWidth: 4200,
    worldHeight: 700,
    spawnPoint: { x: 80, y: 500 },
    goal: { x: 4000, y: 390, w: 60, h: 100 },
    checkpoints: [
      { x: 1950, y: 470, w: 30, h: 70 },
    ],
    platforms: [
      // Cavern floors
      { x: 0, y: 540, w: 480, h: 160, type: 'solid' },
      { x: 620, y: 540, w: 450, h: 160, type: 'solid' },
      { x: 1220, y: 540, w: 480, h: 160, type: 'solid' },
      { x: 1880, y: 540, w: 520, h: 160, type: 'solid' },
      { x: 2580, y: 540, w: 460, h: 160, type: 'solid' },
      { x: 3200, y: 540, w: 1000, h: 160, type: 'solid' },

      // Amethyst crystal pillars & bridges
      { x: 200, y: 430, w: 120, h: 22, type: 'solid' },
      { x: 360, y: 330, w: 130, h: 22, type: 'solid' },

      // Moving quartz lift 1 (horizontal over chasm)
      {
        x: 490,
        y: 450,
        w: 95,
        h: 20,
        type: 'moving',
        moveAxis: 'x',
        moveRange: 110,
        moveSpeed: 1.8,
        startX: 490,
        startY: 450,
      },

      // Mid grotto climbs
      { x: 750, y: 420, w: 120, h: 22, type: 'solid' },
      { x: 920, y: 310, w: 140, h: 22, type: 'solid' },

      // Moving quartz lift 2 (vertical)
      {
        x: 1090,
        y: 430,
        w: 90,
        h: 20,
        type: 'moving',
        moveAxis: 'y',
        moveRange: 120,
        moveSpeed: 2.0,
        startX: 1090,
        startY: 430,
      },

      // High glowing crystal vault
      { x: 1350, y: 400, w: 130, h: 22, type: 'solid' },
      { x: 1540, y: 300, w: 140, h: 22, type: 'solid' },
      { x: 1720, y: 210, w: 140, h: 22, type: 'solid' },

      // Mid chasm lift
      {
        x: 2420,
        y: 440,
        w: 100,
        h: 20,
        type: 'moving',
        moveAxis: 'x',
        moveRange: 125,
        moveSpeed: 2.3,
        startX: 2420,
        startY: 440,
      },

      // Spore bridge route
      { x: 2700, y: 420, w: 120, h: 22, type: 'solid' },
      { x: 2880, y: 320, w: 130, h: 22, type: 'solid' },
      {
        x: 3050,
        y: 410,
        w: 90,
        h: 20,
        type: 'moving',
        moveAxis: 'y',
        moveRange: 130,
        moveSpeed: 2.4,
        startX: 3050,
        startY: 410,
      },

      // Final cavern terraces
      { x: 3350, y: 450, w: 140, h: 22, type: 'solid' },
      { x: 3560, y: 360, w: 150, h: 22, type: 'solid' },
      { x: 3780, y: 280, w: 150, h: 22, type: 'solid' },
    ],
    collectibles: [
      { id: 's4_c1', x: 260, y: 380, type: 'coin', collected: false, baseY: 380, hoverOffset: 0, rotation: 0 },
      { id: 's4_c2', x: 420, y: 280, type: 'gem', collected: false, baseY: 280, hoverOffset: 0.3, rotation: 0 },
      { id: 's4_c3', x: 800, y: 370, type: 'coin', collected: false, baseY: 370, hoverOffset: 0, rotation: 0 },
      { id: 's4_c4', x: 980, y: 260, type: 'gem', collected: false, baseY: 260, hoverOffset: 0.5, rotation: 0 },
      { id: 's4_c5', x: 1400, y: 350, type: 'coin', collected: false, baseY: 350, hoverOffset: 0, rotation: 0 },
      { id: 's4_c6', x: 1600, y: 250, type: 'coin', collected: false, baseY: 250, hoverOffset: 0.2, rotation: 0 },
      { id: 's4_c7', x: 1780, y: 160, type: 'gem', collected: false, baseY: 160, hoverOffset: 0.7, rotation: 0 },
      { id: 's4_c8', x: 2050, y: 480, type: 'coin', collected: false, baseY: 480, hoverOffset: 0, rotation: 0 },
      { id: 's4_c9', x: 2100, y: 480, type: 'coin', collected: false, baseY: 480, hoverOffset: 0.2, rotation: 0 },
      { id: 's4_c10', x: 2760, y: 370, type: 'coin', collected: false, baseY: 370, hoverOffset: 0, rotation: 0 },
      { id: 's4_c11', x: 2940, y: 270, type: 'gem', collected: false, baseY: 270, hoverOffset: 0.4, rotation: 0 },
      { id: 's4_c12', x: 3620, y: 310, type: 'coin', collected: false, baseY: 310, hoverOffset: 0, rotation: 0 },
      { id: 's4_c13', x: 3840, y: 230, type: 'gem', collected: false, baseY: 230, hoverOffset: 0.8, rotation: 0 },
    ],
    enemies: [
      { id: 's4_e1', x: 300, y: 512, w: 34, h: 28, vx: 80, type: 'patrol', minX: 160, maxX: 440, isDead: false, squashTimer: 0, facingLeft: false },
      { id: 's4_e2', x: 780, y: 512, w: 34, h: 28, vx: 85, type: 'patrol', minX: 660, maxX: 980, isDead: false, squashTimer: 0, facingLeft: true },
      { id: 's4_e3', x: 1420, y: 260, w: 32, h: 26, vx: 90, type: 'drone', minX: 1300, maxX: 1650, isDead: false, squashTimer: 0, facingLeft: false },
      { id: 's4_e4', x: 2050, y: 512, w: 34, h: 28, vx: 90, type: 'patrol', minX: 1920, maxX: 2300, isDead: false, squashTimer: 0, facingLeft: true },
      { id: 's4_e5', x: 2740, y: 270, w: 32, h: 26, vx: 95, type: 'drone', minX: 2620, maxX: 2960, isDead: false, squashTimer: 0, facingLeft: true },
      { id: 's4_e6', x: 3480, y: 512, w: 34, h: 28, vx: 95, type: 'patrol', minX: 3300, maxX: 3820, isDead: false, squashTimer: 0, facingLeft: false },
    ],
    springPads: [
      { id: 's4_sp1', x: 420, y: 524, w: 38, h: 16, power: 900, compressed: 0 },
      { id: 's4_sp2', x: 1650, y: 524, w: 38, h: 16, power: 950, compressed: 0 },
      { id: 's4_sp3', x: 2300, y: 524, w: 38, h: 16, power: 940, compressed: 0 },
      { id: 's4_sp4', x: 3680, y: 524, w: 38, h: 16, power: 960, compressed: 0 },
    ],
    crates: [
      { id: 's4_cr1', x: 700, y: 490, w: 36, h: 36, hp: 1, drop: 'speed', broken: false, shakeTimer: 0 },
      { id: 's4_cr2', x: 2000, y: 490, w: 36, h: 36, hp: 1, drop: 'heart', broken: false, shakeTimer: 0 },
      { id: 's4_cr3', x: 2850, y: 490, w: 36, h: 36, hp: 1, drop: 'magnet', broken: false, shakeTimer: 0 },
    ],
  },

  // ================= STAGE 5: THUNDER SUMMIT =================
  {
    id: 5,
    title: 'Stage 5: Thunder Summit',
    subtitle: 'Storm-lashed mountain heights, high-speed wind lifts, and aerial sentries',
    theme: 'summit',
    worldWidth: 4400,
    worldHeight: 700,
    spawnPoint: { x: 80, y: 500 },
    goal: { x: 4200, y: 380, w: 60, h: 100 },
    checkpoints: [
      { x: 2100, y: 470, w: 30, h: 70 },
    ],
    platforms: [
      // Craggy mountain ledges
      { x: 0, y: 540, w: 450, h: 160, type: 'solid' },
      { x: 580, y: 540, w: 420, h: 160, type: 'solid' },
      { x: 1150, y: 540, w: 460, h: 160, type: 'solid' },
      { x: 1800, y: 540, w: 480, h: 160, type: 'solid' },
      { x: 2480, y: 540, w: 440, h: 160, type: 'solid' },
      { x: 3100, y: 540, w: 1300, h: 160, type: 'solid' },

      // High rocky peaks
      { x: 180, y: 420, w: 120, h: 22, type: 'solid' },
      { x: 340, y: 310, w: 130, h: 22, type: 'solid' },

      // Rapid wind lift 1 (horizontal)
      {
        x: 460,
        y: 430,
        w: 90,
        h: 20,
        type: 'moving',
        moveAxis: 'x',
        moveRange: 120,
        moveSpeed: 2.2,
        startX: 460,
        startY: 430,
      },

      // Mid peak terraces
      { x: 720, y: 410, w: 120, h: 22, type: 'solid' },
      { x: 900, y: 300, w: 130, h: 22, type: 'solid' },

      // High vertical storm lift
      {
        x: 1040,
        y: 420,
        w: 85,
        h: 20,
        type: 'moving',
        moveAxis: 'y',
        moveRange: 140,
        moveSpeed: 2.5,
        startX: 1040,
        startY: 420,
      },

      // High cloud towers
      { x: 1300, y: 390, w: 130, h: 22, type: 'solid' },
      { x: 1500, y: 280, w: 140, h: 22, type: 'solid' },
      { x: 1700, y: 190, w: 140, h: 22, type: 'solid' },

      // Fast cross-chasm elevator
      {
        x: 2300,
        y: 420,
        w: 100,
        h: 20,
        type: 'moving',
        moveAxis: 'x',
        moveRange: 140,
        moveSpeed: 2.6,
        startX: 2300,
        startY: 420,
      },

      // Lightning ridges
      { x: 2600, y: 410, w: 120, h: 22, type: 'solid' },
      { x: 2800, y: 310, w: 130, h: 22, type: 'solid' },
      {
        x: 2970,
        y: 400,
        w: 90,
        h: 20,
        type: 'moving',
        moveAxis: 'y',
        moveRange: 130,
        moveSpeed: 2.7,
        startX: 2970,
        startY: 400,
      },

      // Final summit stairway
      { x: 3300, y: 440, w: 140, h: 22, type: 'solid' },
      { x: 3520, y: 350, w: 150, h: 22, type: 'solid' },
      { x: 3750, y: 260, w: 160, h: 22, type: 'solid' },
      { x: 3980, y: 370, w: 150, h: 22, type: 'solid' },
    ],
    collectibles: [
      { id: 's5_c1', x: 240, y: 370, type: 'coin', collected: false, baseY: 370, hoverOffset: 0, rotation: 0 },
      { id: 's5_c2', x: 400, y: 260, type: 'gem', collected: false, baseY: 260, hoverOffset: 0.3, rotation: 0 },
      { id: 's5_c3', x: 770, y: 360, type: 'coin', collected: false, baseY: 360, hoverOffset: 0, rotation: 0 },
      { id: 's5_c4', x: 960, y: 250, type: 'gem', collected: false, baseY: 250, hoverOffset: 0.5, rotation: 0 },
      { id: 's5_c5', x: 1360, y: 340, type: 'coin', collected: false, baseY: 340, hoverOffset: 0, rotation: 0 },
      { id: 's5_c6', x: 1560, y: 230, type: 'coin', collected: false, baseY: 230, hoverOffset: 0.2, rotation: 0 },
      { id: 's5_c7', x: 1760, y: 140, type: 'gem', collected: false, baseY: 140, hoverOffset: 0.8, rotation: 0 },
      { id: 's5_c8', x: 2200, y: 480, type: 'coin', collected: false, baseY: 480, hoverOffset: 0, rotation: 0 },
      { id: 's5_c9', x: 2660, y: 360, type: 'coin', collected: false, baseY: 360, hoverOffset: 0, rotation: 0 },
      { id: 's5_c10', x: 2860, y: 260, type: 'gem', collected: false, baseY: 260, hoverOffset: 0.4, rotation: 0 },
      { id: 's5_c11', x: 3580, y: 300, type: 'coin', collected: false, baseY: 300, hoverOffset: 0, rotation: 0 },
      { id: 's5_c12', x: 3810, y: 210, type: 'gem', collected: false, baseY: 210, hoverOffset: 0.6, rotation: 0 },
      { id: 's5_c13', x: 4040, y: 320, type: 'gem', collected: false, baseY: 320, hoverOffset: 0.8, rotation: 0 },
    ],
    enemies: [
      { id: 's5_e1', x: 260, y: 512, w: 34, h: 28, vx: 85, type: 'patrol', minX: 140, maxX: 410, isDead: false, squashTimer: 0, facingLeft: false },
      { id: 's5_e2', x: 740, y: 512, w: 34, h: 28, vx: 90, type: 'patrol', minX: 620, maxX: 940, isDead: false, squashTimer: 0, facingLeft: true },
      { id: 's5_e3', x: 1400, y: 250, w: 32, h: 26, vx: 100, type: 'drone', minX: 1250, maxX: 1600, isDead: false, squashTimer: 0, facingLeft: false },
      { id: 's5_e4', x: 1980, y: 512, w: 34, h: 28, vx: 95, type: 'patrol', minX: 1840, maxX: 2220, isDead: false, squashTimer: 0, facingLeft: true },
      { id: 's5_e5', x: 2680, y: 260, w: 32, h: 26, vx: 105, type: 'drone', minX: 2550, maxX: 2900, isDead: false, squashTimer: 0, facingLeft: true },
      { id: 's5_e6', x: 3400, y: 512, w: 34, h: 28, vx: 100, type: 'patrol', minX: 3200, maxX: 3750, isDead: false, squashTimer: 0, facingLeft: false },
    ],
    springPads: [
      { id: 's5_sp1', x: 390, y: 524, w: 38, h: 16, power: 920, compressed: 0 },
      { id: 's5_sp2', x: 1600, y: 524, w: 38, h: 16, power: 960, compressed: 0 },
      { id: 's5_sp3', x: 2200, y: 524, w: 38, h: 16, power: 950, compressed: 0 },
      { id: 's5_sp4', x: 3880, y: 524, w: 38, h: 16, power: 970, compressed: 0 },
    ],
    crates: [
      { id: 's5_cr1', x: 650, y: 490, w: 36, h: 36, hp: 1, drop: 'speed', broken: false, shakeTimer: 0 },
      { id: 's5_cr2', x: 1920, y: 490, w: 36, h: 36, hp: 1, drop: 'shield', broken: false, shakeTimer: 0 },
      { id: 's5_cr3', x: 3220, y: 490, w: 36, h: 36, hp: 1, drop: 'heart', broken: false, shakeTimer: 0 },
    ],
  },

  // ================= STAGE 6: SOLAR ZENITH =================
  {
    id: 6,
    title: 'Stage 6: Solar Zenith',
    subtitle: 'The celestial golden palace, synchronized floating monoliths, and the grand relic',
    theme: 'zenith',
    worldWidth: 4600,
    worldHeight: 700,
    spawnPoint: { x: 80, y: 500 },
    goal: { x: 4400, y: 380, w: 60, h: 100 },
    checkpoints: [
      { x: 2200, y: 470, w: 30, h: 70 },
    ],
    platforms: [
      // Divine golden temple ground
      { x: 0, y: 540, w: 420, h: 160, type: 'solid' },
      { x: 550, y: 540, w: 400, h: 160, type: 'solid' },
      { x: 1100, y: 540, w: 450, h: 160, type: 'solid' },
      { x: 1720, y: 540, w: 500, h: 160, type: 'solid' },
      { x: 2400, y: 540, w: 440, h: 160, type: 'solid' },
      { x: 3000, y: 540, w: 1600, h: 160, type: 'solid' },

      // Floating golden shrines
      { x: 180, y: 410, w: 120, h: 22, type: 'solid' },
      { x: 330, y: 300, w: 130, h: 22, type: 'solid' },

      // Fast golden lift 1 (horizontal)
      {
        x: 440,
        y: 420,
        w: 95,
        h: 20,
        type: 'moving',
        moveAxis: 'x',
        moveRange: 130,
        moveSpeed: 2.4,
        startX: 440,
        startY: 420,
      },

      // Mid temple terraces
      { x: 680, y: 400, w: 120, h: 22, type: 'solid' },
      { x: 860, y: 290, w: 130, h: 22, type: 'solid' },

      // Golden vertical elevator
      {
        x: 1000,
        y: 410,
        w: 85,
        h: 20,
        type: 'moving',
        moveAxis: 'y',
        moveRange: 150,
        moveSpeed: 2.6,
        startX: 1000,
        startY: 410,
      },

      // Celestial high palace
      { x: 1260, y: 380, w: 140, h: 22, type: 'solid' },
      { x: 1470, y: 270, w: 150, h: 22, type: 'solid' },
      { x: 1690, y: 170, w: 150, h: 22, type: 'solid' },

      // Grand chasm transit
      {
        x: 2250,
        y: 410,
        w: 110,
        h: 20,
        type: 'moving',
        moveAxis: 'x',
        moveRange: 150,
        moveSpeed: 2.8,
        startX: 2250,
        startY: 410,
      },

      // Monolith gauntlet
      { x: 2550, y: 400, w: 120, h: 22, type: 'solid' },
      { x: 2740, y: 300, w: 130, h: 22, type: 'solid' },
      {
        x: 2900,
        y: 390,
        w: 95,
        h: 20,
        type: 'moving',
        moveAxis: 'y',
        moveRange: 140,
        moveSpeed: 2.9,
        startX: 2900,
        startY: 390,
      },

      // Grand Golden Pyramid Stairway
      { x: 3200, y: 440, w: 140, h: 22, type: 'solid' },
      { x: 3420, y: 350, w: 150, h: 22, type: 'solid' },
      { x: 3650, y: 260, w: 160, h: 22, type: 'solid' },
      { x: 3880, y: 180, w: 160, h: 22, type: 'solid' },
      { x: 4120, y: 280, w: 150, h: 22, type: 'solid' },
    ],
    collectibles: [
      { id: 's6_c1', x: 240, y: 360, type: 'coin', collected: false, baseY: 360, hoverOffset: 0, rotation: 0 },
      { id: 's6_c2', x: 390, y: 250, type: 'gem', collected: false, baseY: 250, hoverOffset: 0.3, rotation: 0 },
      { id: 's6_c3', x: 740, y: 350, type: 'coin', collected: false, baseY: 350, hoverOffset: 0, rotation: 0 },
      { id: 's6_c4', x: 920, y: 240, type: 'gem', collected: false, baseY: 240, hoverOffset: 0.5, rotation: 0 },
      { id: 's6_c5', x: 1320, y: 330, type: 'coin', collected: false, baseY: 330, hoverOffset: 0, rotation: 0 },
      { id: 's6_c6', x: 1530, y: 220, type: 'gem', collected: false, baseY: 220, hoverOffset: 0.2, rotation: 0 },
      { id: 's6_c7', x: 1750, y: 120, type: 'gem', collected: false, baseY: 120, hoverOffset: 0.8, rotation: 0 },
      { id: 's6_c8', x: 2100, y: 480, type: 'coin', collected: false, baseY: 480, hoverOffset: 0, rotation: 0 },
      { id: 's6_c9', x: 2600, y: 350, type: 'coin', collected: false, baseY: 350, hoverOffset: 0, rotation: 0 },
      { id: 's6_c10', x: 2800, y: 250, type: 'gem', collected: false, baseY: 250, hoverOffset: 0.4, rotation: 0 },
      { id: 's6_c11', x: 3480, y: 300, type: 'coin', collected: false, baseY: 300, hoverOffset: 0, rotation: 0 },
      { id: 's6_c12', x: 3710, y: 210, type: 'gem', collected: false, baseY: 210, hoverOffset: 0.6, rotation: 0 },
      { id: 's6_c13', x: 3940, y: 130, type: 'gem', collected: false, baseY: 130, hoverOffset: 0.8, rotation: 0 },
      { id: 's6_c14', x: 4180, y: 230, type: 'coin', collected: false, baseY: 230, hoverOffset: 0.5, rotation: 0 },
    ],
    enemies: [
      { id: 's6_e1', x: 240, y: 512, w: 34, h: 28, vx: 90, type: 'patrol', minX: 120, maxX: 380, isDead: false, squashTimer: 0, facingLeft: false },
      { id: 's6_e2', x: 700, y: 512, w: 34, h: 28, vx: 95, type: 'patrol', minX: 580, maxX: 900, isDead: false, squashTimer: 0, facingLeft: true },
      { id: 's6_e3', x: 1350, y: 240, w: 32, h: 26, vx: 105, type: 'drone', minX: 1200, maxX: 1550, isDead: false, squashTimer: 0, facingLeft: false },
      { id: 's6_e4', x: 1900, y: 512, w: 34, h: 28, vx: 100, type: 'patrol', minX: 1760, maxX: 2150, isDead: false, squashTimer: 0, facingLeft: true },
      { id: 's6_e5', x: 2620, y: 250, w: 32, h: 26, vx: 110, type: 'drone', minX: 2500, maxX: 2860, isDead: false, squashTimer: 0, facingLeft: true },
      { id: 's6_e6', x: 3300, y: 512, w: 34, h: 28, vx: 105, type: 'patrol', minX: 3100, maxX: 3700, isDead: false, squashTimer: 0, facingLeft: false },
    ],
    springPads: [
      { id: 's6_sp1', x: 360, y: 524, w: 38, h: 16, power: 940, compressed: 0 },
      { id: 's6_sp2', x: 1550, y: 524, w: 38, h: 16, power: 980, compressed: 0 },
      { id: 's6_sp3', x: 2150, y: 524, w: 38, h: 16, power: 960, compressed: 0 },
      { id: 's6_sp4', x: 3800, y: 524, w: 38, h: 16, power: 990, compressed: 0 },
    ],
    crates: [
      { id: 's6_cr1', x: 620, y: 490, w: 36, h: 36, hp: 1, drop: 'speed', broken: false, shakeTimer: 0 },
      { id: 's6_cr2', x: 1850, y: 490, w: 36, h: 36, hp: 1, drop: 'shield', broken: false, shakeTimer: 0 },
      { id: 's6_cr3', x: 3120, y: 490, w: 36, h: 36, hp: 1, drop: 'magnet', broken: false, shakeTimer: 0 },
    ],
  },
];
