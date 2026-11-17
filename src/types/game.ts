export type AnimationName = 'idle' | 'walk' | 'run' | 'jump' | 'wave' | 'crouch';

export interface SpriteFrame {
  frame: number;
  x: number;
  y: number;
  w: number;
  h: number;
  rowStartY: number;
  rowEndY: number;
}

export type SpriteData = Record<AnimationName, SpriteFrame[]>;

export type GameScreen = 'TITLE' | 'PLAYING' | 'PAUSED' | 'VICTORY' | 'GAME_OVER' | 'STAGE_SELECT';

export interface Vector2D {
  x: number;
  y: number;
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface PlayerState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  facingLeft: boolean;
  isGrounded: boolean;
  isCrouching: boolean;
  isWaving: boolean;
  waveTimer: number;
  isRunning: boolean;
  anim: AnimationName;
  animFrame: number;
  animTimer: number;
  coyoteTimer: number;
  jumpBufferTimer: number;
  squashX: number;
  squashY: number;
  hp: number;
  maxHp: number;
  invulnerableTimer: number;
  hasShield: boolean;
  hasMagnet: boolean;
  magnetTimer: number;
  hasSpeedBoost: boolean;
  speedTimer: number;
  checkpoint: Vector2D;
}

export interface Platform extends Rect {
  type: 'solid' | 'one_way' | 'moving' | 'crumbling';
  color?: string;
  moveAxis?: 'x' | 'y';
  moveRange?: number;
  moveSpeed?: number;
  startX?: number;
  startY?: number;
  crumbleTimer?: number;
  isCrumbled?: boolean;
}

export interface Collectible {
  id: string;
  x: number;
  y: number;
  type: 'coin' | 'gem' | 'heart' | 'shield' | 'magnet' | 'speed';
  collected: boolean;
  baseY: number;
  hoverOffset: number;
  rotation: number;
}

export interface Enemy {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  type: 'patrol' | 'drone' | 'jumper';
  minX: number;
  maxX: number;
  isDead: boolean;
  squashTimer: number;
  facingLeft: boolean;
  shootCooldown?: number;
}

export interface SpringPad extends Rect {
  id: string;
  power: number;
  compressed: number;
}

export interface Crate extends Rect {
  id: string;
  hp: number;
  drop: 'heart' | 'shield' | 'magnet' | 'speed' | 'coin';
  broken: boolean;
  shakeTimer: number;
}

export interface LevelData {
  id: number;
  title: string;
  subtitle: string;
  worldWidth: number;
  worldHeight: number;
  theme: 'emerald' | 'sunset' | 'citadel' | 'caverns' | 'summit' | 'zenith';
  spawnPoint: Vector2D;
  goal: Rect;
  platforms: Platform[];
  collectibles: Collectible[];
  enemies: Enemy[];
  springPads: SpringPad[];
  crates: Crate[];
  checkpoints: Rect[];
  decorations?: Array<{ x: number; y: number; type: string }>;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  alpha: number;
  shape: 'circle' | 'spark' | 'smoke' | 'star' | 'confetti';
}

export interface FloatingText {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

export interface GameStats {
  score: number;
  coins: number;
  gems: number;
  enemiesStomped: number;
  wavesDone: number;
  timeSeconds: number;
  stageStars: number;
}
