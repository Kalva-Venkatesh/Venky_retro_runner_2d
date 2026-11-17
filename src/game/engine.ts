import {
  AnimationName,
  Collectible,
  Crate,
  Enemy,
  GameStats,
  LevelData,
  Platform,
  PlayerState,
  Rect,
  SpringPad,
} from '../types/game';
import { spriteAtlas } from './spriteAtlas';
import { particleSystem } from './particles';
import { soundManager } from '../audio/soundManager';
import { LEVELS } from './levels';

export class GameEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  private currentStageIndex: number = 0;
  private level!: LevelData;

  // Active copies of level elements
  private platforms: Platform[] = [];
  private collectibles: Collectible[] = [];
  private enemies: Enemy[] = [];
  private springPads: SpringPad[] = [];
  private crates: Crate[] = [];
  private activeCheckpointId: number = -1;

  // Player state
  private player!: PlayerState;

  // Input
  private keysHeld: Set<string> = new Set();
  private keysJustPressed: Set<string> = new Set();

  // Camera
  private cameraX: number = 0;
  private cameraY: number = 0;
  private targetCameraX: number = 0;
  private targetCameraY: number = 0;
  private screenShake: number = 0;

  // Hitstop (micro freeze on heavy impacts)
  private hitstopTimer: number = 0;

  // Stats
  public stats: GameStats = {
    score: 0,
    coins: 0,
    gems: 0,
    enemiesStomped: 0,
    wavesDone: 0,
    timeSeconds: 0,
    stageStars: 3,
  };

  // State callbacks
  private onStatsUpdate?: (stats: GameStats) => void;
  private onVictory?: (stats: GameStats) => void;
  private onGameOver?: () => void;

  private isRunning: boolean = false;
  private isPaused: boolean = false;
  private lastTime: number = 0;
  private animFrameId: number | null = null;

  constructor(
    canvas: HTMLCanvasElement,
    callbacks: {
      onStatsUpdate?: (stats: GameStats) => void;
      onVictory?: (stats: GameStats) => void;
      onGameOver?: () => void;
    }
  ) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false })!;
    this.onStatsUpdate = callbacks.onStatsUpdate;
    this.onVictory = callbacks.onVictory;
    this.onGameOver = callbacks.onGameOver;

    this.bindInputs();
  }

  private bindInputs() {
    window.addEventListener('keydown', (e) => {
      // Prevent browser scroll on arrow keys and space
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyS', 'KeyA', 'KeyD'].includes(e.code)) {
        e.preventDefault();
      }
      if (!this.keysHeld.has(e.code)) {
        this.keysJustPressed.add(e.code);
      }
      this.keysHeld.add(e.code);
    });

    window.addEventListener('keyup', (e) => {
      this.keysHeld.delete(e.code);
    });

    window.addEventListener('blur', () => {
      this.keysHeld.clear();
      this.keysJustPressed.clear();
    });
  }

  // Virtual touch control triggers
  public handleTouchInput(action: 'left' | 'right' | 'jump' | 'crouch' | 'run' | 'wave', isPressed: boolean) {
    const codeMap: Record<string, string> = {
      left: 'KeyA',
      right: 'KeyD',
      jump: 'Space',
      crouch: 'KeyS',
      run: 'ShiftLeft',
      wave: 'KeyE',
    };
    const code = codeMap[action];
    if (!code) return;

    if (isPressed) {
      if (!this.keysHeld.has(code)) {
        this.keysJustPressed.add(code);
      }
      this.keysHeld.add(code);
    } else {
      this.keysHeld.delete(code);
    }
  }

  public loadStage(stageIndex: number) {
    this.currentStageIndex = (stageIndex % LEVELS.length + LEVELS.length) % LEVELS.length;
    const baseLevel = LEVELS[this.currentStageIndex];
    this.level = JSON.parse(JSON.stringify(baseLevel));

    this.platforms = [...this.level.platforms];
    this.collectibles = [...this.level.collectibles];
    this.enemies = [...this.level.enemies];
    this.springPads = [...this.level.springPads];
    this.crates = [...this.level.crates];
    this.activeCheckpointId = -1;

    // Reset stats for stage
    this.stats = {
      score: 0,
      coins: 0,
      gems: 0,
      enemiesStomped: 0,
      wavesDone: 0,
      timeSeconds: 0,
      stageStars: 3,
    };

    // Reset player
    this.player = {
      x: this.level.spawnPoint.x,
      y: this.level.spawnPoint.y,
      vx: 0,
      vy: 0,
      w: 36,
      h: 68,
      facingLeft: false,
      isGrounded: false,
      isCrouching: false,
      isWaving: false,
      waveTimer: 0,
      isRunning: false,
      anim: 'idle',
      animFrame: 0,
      animTimer: 0,
      coyoteTimer: 0,
      jumpBufferTimer: 0,
      squashX: 1,
      squashY: 1,
      hp: 3,
      maxHp: 3,
      invulnerableTimer: 0,
      hasShield: false,
      hasMagnet: false,
      magnetTimer: 0,
      hasSpeedBoost: false,
      speedTimer: 0,
      checkpoint: { ...this.level.spawnPoint },
    };

    this.cameraX = Math.max(0, this.player.x - this.canvas.width / 3);
    this.cameraY = 0;
    this.screenShake = 0;
    this.hitstopTimer = 0;
    particleSystem.clear();

    this.notifyStats();
  }

  public start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.isPaused = false;
    this.lastTime = performance.now();
    soundManager.startBGM();

    const loop = (currentTime: number) => {
      if (!this.isRunning) return;
      const rawDt = (currentTime - this.lastTime) / 1000;
      this.lastTime = currentTime;

      // Clamp delta time to avoid large jumps when tab switches
      const dt = Math.min(rawDt, 0.05);

      if (!this.isPaused) {
        this.update(dt);
      }
      this.render();

      this.keysJustPressed.clear();
      this.animFrameId = requestAnimationFrame(loop);
    };

    this.animFrameId = requestAnimationFrame(loop);
  }

  public pause() {
    this.isPaused = true;
  }

  public resume() {
    this.isPaused = false;
    this.lastTime = performance.now();
  }

  public stop() {
    this.isRunning = false;
    soundManager.stopBGM();
    if (this.animFrameId !== null) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
  }

  public restartStage() {
    this.loadStage(this.currentStageIndex);
    this.resume();
  }

  public nextStage() {
    this.loadStage(this.currentStageIndex + 1);
    this.resume();
  }

  private notifyStats() {
    if (this.onStatsUpdate) {
      this.onStatsUpdate({ ...this.stats });
    }
  }

  public getPlayerHUD() {
    return {
      hp: this.player ? this.player.hp : 3,
      maxHp: this.player ? this.player.maxHp : 3,
      hasShield: this.player ? this.player.hasShield : false,
      hasMagnet: this.player ? this.player.hasMagnet : false,
      magnetTimer: this.player ? this.player.magnetTimer : 0,
      hasSpeed: this.player ? this.player.hasSpeedBoost : false,
      speedTimer: this.player ? this.player.speedTimer : 0,
      stageTitle: this.level ? this.level.title : 'Stage 1',
    };
  }

  public togglePause() {
    if (this.isPaused) {
      this.resume();
    } else {
      this.pause();
    }
  }

  public getIsPaused(): boolean {
    return this.isPaused;
  }


  // ================= SIMULATION & PHYSICS =================
  private update(dt: number) {
    // Hitstop logic
    if (this.hitstopTimer > 0) {
      this.hitstopTimer -= dt;
      return;
    }

    this.stats.timeSeconds += dt;

    // Camera shake decay
    if (this.screenShake > 0) {
      this.screenShake = Math.max(0, this.screenShake - dt * 18);
    }

    // Powerup timers
    if (this.player.hasMagnet) {
      this.player.magnetTimer -= dt;
      if (this.player.magnetTimer <= 0) {
        this.player.hasMagnet = false;
        particleSystem.addFloatingText(this.player.x, this.player.y - 40, 'Magnet Expired', '#94a3b8');
      }
    }

    if (this.player.hasSpeedBoost) {
      this.player.speedTimer -= dt;
      if (this.player.speedTimer <= 0) {
        this.player.hasSpeedBoost = false;
        particleSystem.addFloatingText(this.player.x, this.player.y - 40, 'Speed Expired', '#94a3b8');
      }
    }

    if (this.player.invulnerableTimer > 0) {
      this.player.invulnerableTimer -= dt;
    }

    // Squash & stretch recovery
    this.player.squashX += (1 - this.player.squashX) * Math.min(1, dt * 14);
    this.player.squashY += (1 - this.player.squashY) * Math.min(1, dt * 14);

    // Update moving platforms
    this.updateMovingPlatforms(dt);

    // Update player input & physics
    this.updatePlayer(dt);

    // Update enemies
    this.updateEnemies(dt);

    // Update spring pads & crates
    this.updateMechanics(dt);

    // Update collectibles & magnet
    this.updateCollectibles(dt);

    // Update particles
    particleSystem.update(dt);

    // Update camera
    this.updateCamera(dt);

    // Check goal reach
    this.checkGoal();

    // Check death boundary (falling into void)
    if (this.player.y > this.level.worldHeight + 80) {
      this.handlePlayerDamage(true);
    }
  }

  private updatePlayer(dt: number) {
    const p = this.player;

    const left = this.keysHeld.has('ArrowLeft') || this.keysHeld.has('KeyA');
    const right = this.keysHeld.has('ArrowRight') || this.keysHeld.has('KeyD');
    const jumpPressed = this.keysJustPressed.has('Space') || this.keysJustPressed.has('ArrowUp') || this.keysJustPressed.has('KeyW');
    const jumpHeld = this.keysHeld.has('Space') || this.keysHeld.has('ArrowUp') || this.keysHeld.has('KeyW');
    const crouchHeld = this.keysHeld.has('ArrowDown') || this.keysHeld.has('KeyS');
    const shiftHeld = this.keysHeld.has('ShiftLeft') || this.keysHeld.has('ShiftRight');
    const wavePressed = this.keysJustPressed.has('KeyE');

    // Handle Wave Action
    if (wavePressed && !p.isWaving && p.isGrounded) {
      p.isWaving = true;
      p.waveTimer = 0.8;
      p.anim = 'wave';
      p.animFrame = 0;
      soundManager.playWave();
      this.stats.wavesDone++;
      this.stats.score += 200;
      particleSystem.addFloatingText(p.x, p.y - 45, 'FRIENDLY WAVE +200!', '#38bdf8');
      particleSystem.emitCoinSparkles(p.x, p.y - 30, '#38bdf8');
      this.notifyStats();
    }

    if (p.isWaving) {
      p.waveTimer -= dt;
      p.vx *= 0.8;
      if (p.waveTimer <= 0) {
        p.isWaving = false;
      }
    }

    // Crouch state
    p.isCrouching = crouchHeld && p.isGrounded && !p.isWaving;

    // Movement speeds
    const baseSpeed = p.hasSpeedBoost ? 240 : 170;
    const runMultiplier = p.hasSpeedBoost ? 1.9 : 1.6;
    const maxSpeed = (shiftHeld || p.hasSpeedBoost) ? baseSpeed * runMultiplier : baseSpeed;
    const accel = p.isGrounded ? (p.hasSpeedBoost ? 1600 : 1200) : 700;
    const friction = p.isGrounded ? 0.82 : 0.94;

    // Horizontal acceleration
    if (!p.isWaving && !p.isCrouching) {
      if (left && !right) {
        p.vx -= accel * dt;
        p.facingLeft = true;
        if (p.isGrounded && Math.random() < 0.25) {
          particleSystem.emitDust(p.x + 8, p.y, 1, 1);
        }
      } else if (right && !left) {
        p.vx += accel * dt;
        p.facingLeft = false;
        if (p.isGrounded && Math.random() < 0.25) {
          particleSystem.emitDust(p.x - 8, p.y, 1, -1);
        }
      } else {
        p.vx *= friction;
      }
    } else {
      p.vx *= 0.7;
    }

    // Clamp horizontal velocity
    p.vx = Math.max(-maxSpeed, Math.min(maxSpeed, p.vx));
    if (Math.abs(p.vx) < 5) p.vx = 0;

    p.isRunning = (shiftHeld || p.hasSpeedBoost) && Math.abs(p.vx) > 190 && p.isGrounded;

    // Coyote timer & jump buffer
    if (p.isGrounded) {
      p.coyoteTimer = 0.12;
    } else {
      p.coyoteTimer -= dt;
    }

    if (jumpPressed) {
      p.jumpBufferTimer = 0.12;
    } else {
      p.jumpBufferTimer -= dt;
    }

    // Jump execution
    const canJump = (p.isGrounded || p.coyoteTimer > 0) && !p.isCrouching && !p.isWaving;
    if (p.jumpBufferTimer > 0 && canJump) {
      const jumpPower = p.hasSpeedBoost ? 590 : 540;
      p.vy = -jumpPower;
      p.isGrounded = false;
      p.coyoteTimer = 0;
      p.jumpBufferTimer = 0;

      // Jump squash & stretch
      p.squashX = 0.75;
      p.squashY = 1.35;

      soundManager.playJump();
      particleSystem.emitDust(p.x, p.y, 4, 0);
    }

    // Variable jump height: release early to cut jump arc
    if (!jumpHeld && p.vy < -150) {
      p.vy += 1800 * dt;
    }

    // Gravity
    const gravity = 1250;
    p.vy += gravity * dt;
    p.vy = Math.min(850, p.vy); // Terminal velocity

    // Move horizontally & check collisions
    const wasGrounded = p.isGrounded;
    p.x += p.vx * dt;
    this.resolvePlayerHorizontalCollisions();

    // Move vertically & check collisions
    p.y += p.vy * dt;
    p.isGrounded = false;
    this.resolvePlayerVerticalCollisions();

    // Check landing impact
    if (!wasGrounded && p.isGrounded) {
      p.squashX = 1.3;
      p.squashY = 0.7;
      soundManager.playLand();
      particleSystem.emitLand(p.x, p.y);
    }

    // Determine current animation
    this.updatePlayerAnimation(dt);
  }

  private resolvePlayerHorizontalCollisions() {
    const p = this.player;
    const halfW = p.w / 2;

    for (const plat of this.platforms) {
      if (plat.isCrumbled) continue;

      // Check overlap
      const pLeft = p.x - halfW;
      const pRight = p.x + halfW;
      const pTop = p.y - p.h;
      const pBottom = p.y;

      if (
        pRight > plat.x &&
        pLeft < plat.x + plat.w &&
        pBottom > plat.y + 4 &&
        pTop < plat.y + plat.h - 4
      ) {
        if (p.vx > 0) {
          p.x = plat.x - halfW;
          p.vx = 0;
        } else if (p.vx < 0) {
          p.x = plat.x + plat.w + halfW;
          p.vx = 0;
        }
      }
    }
  }

  private resolvePlayerVerticalCollisions() {
    const p = this.player;
    const halfW = p.w / 2;

    for (const plat of this.platforms) {
      if (plat.isCrumbled) continue;

      const pLeft = p.x - halfW + 4;
      const pRight = p.x + halfW - 4;
      const pTop = p.y - p.h;
      const pBottom = p.y;

      // Falling down onto platform top
      if (
        p.vy >= 0 &&
        pRight > plat.x &&
        pLeft < plat.x + plat.w &&
        pBottom >= plat.y &&
        pBottom - p.vy * 0.05 <= plat.y + 12
      ) {
        p.y = plat.y;
        p.vy = 0;
        p.isGrounded = true;

        // If riding a moving platform, carry motion
        if (plat.type === 'moving' && plat.moveAxis === 'x') {
          p.x += Math.cos(performance.now() * 0.001 * (plat.moveSpeed || 1)) * (plat.moveRange || 1) * 0.015;
        }
      }
      // Jumping up into platform bottom (solid only)
      else if (
        p.vy < 0 &&
        plat.type === 'solid' &&
        pRight > plat.x &&
        pLeft < plat.x + plat.w &&
        pTop <= plat.y + plat.h &&
        pTop - p.vy * 0.05 >= plat.y + plat.h - 16
      ) {
        p.y = plat.y + plat.h + p.h;
        p.vy = 20;
      }
    }
  }

  private updatePlayerAnimation(dt: number) {
    const p = this.player;
    let nextAnim: AnimationName = 'idle';

    if (p.isWaving) {
      nextAnim = 'wave';
    } else if (!p.isGrounded) {
      nextAnim = 'jump';
    } else if (p.isCrouching) {
      nextAnim = 'crouch';
    } else if (Math.abs(p.vx) > 190) {
      nextAnim = 'run';
    } else if (Math.abs(p.vx) > 15) {
      nextAnim = 'walk';
    } else {
      nextAnim = 'idle';
    }

    if (p.anim !== nextAnim) {
      p.anim = nextAnim;
      p.animFrame = 0;
      p.animTimer = 0;
    }

    // Frame rate based on movement
    let frameRate = 10;
    if (p.anim === 'run') frameRate = 14;
    else if (p.anim === 'walk') frameRate = 10;
    else if (p.anim === 'jump') frameRate = 9;
    else if (p.anim === 'idle') frameRate = 6;
    else if (p.anim === 'wave') frameRate = 10;
    else if (p.anim === 'crouch') frameRate = 6;

    p.animTimer += dt;
    if (p.animTimer >= 1 / frameRate) {
      p.animTimer = 0;
      const count = spriteAtlas.getFrameCount(p.anim);

      if (p.anim === 'jump') {
        // Map jump velocity to jump frames for authentic athletic pose
        if (p.vy < -300) p.animFrame = 1;
        else if (p.vy < -100) p.animFrame = 2;
        else if (p.vy < 100) p.animFrame = 3;
        else if (p.vy < 300) p.animFrame = 4;
        else p.animFrame = 5;
      } else if (p.anim === 'crouch') {
        // Crouch smoothly settles at deep squat (frame 4)
        if (p.animFrame < 4) p.animFrame++;
      } else {
        p.animFrame = (p.animFrame + 1) % count;
      }
    }
  }

  private updateMovingPlatforms(dt: number) {
    const time = performance.now() * 0.001;
    for (const plat of this.platforms) {
      if (plat.type === 'moving' && plat.startX !== undefined && plat.startY !== undefined) {
        const speed = plat.moveSpeed || 1.5;
        const range = plat.moveRange || 100;
        const offset = Math.sin(time * speed) * range;

        if (plat.moveAxis === 'x') {
          plat.x = plat.startX + offset;
        } else {
          plat.y = plat.startY + offset;
        }
      }
    }
  }

  private updateEnemies(dt: number) {
    const p = this.player;

    for (const enemy of this.enemies) {
      if (enemy.isDead) {
        enemy.squashTimer += dt;
        continue;
      }

      // Patrol movement
      enemy.x += enemy.vx * dt;
      if (enemy.x <= enemy.minX) {
        enemy.x = enemy.minX;
        enemy.vx = Math.abs(enemy.vx);
        enemy.facingLeft = false;
      } else if (enemy.x >= enemy.maxX) {
        enemy.x = enemy.maxX;
        enemy.vx = -Math.abs(enemy.vx);
        enemy.facingLeft = true;
      }

      // Check collision with player
      const halfW = p.w / 2;
      const pLeft = p.x - halfW;
      const pRight = p.x + halfW;
      const pTop = p.y - p.h;
      const pBottom = p.y;

      const eLeft = enemy.x;
      const eRight = enemy.x + enemy.w;
      const eTop = enemy.y;
      const eBottom = enemy.y + enemy.h;

      const isColliding =
        pRight > eLeft &&
        pLeft < eRight &&
        pBottom > eTop &&
        pTop < eBottom;

      if (isColliding) {
        // STOMP: if player is falling and player feet hit top 45% of enemy
        if (p.vy > 0 && pBottom - p.vy * dt <= eTop + enemy.h * 0.55) {
          // Defeat enemy!
          enemy.isDead = true;
          enemy.squashTimer = 0;

          // Bounce player upwards
          p.vy = -480;
          p.squashX = 1.4;
          p.squashY = 0.6;

          // Hitstop & camera shake
          this.hitstopTimer = 0.06;
          this.screenShake = 6;

          soundManager.playStomp();
          particleSystem.emitStomp(enemy.x + enemy.w / 2, enemy.y + enemy.h / 2);
          particleSystem.addFloatingText(enemy.x + enemy.w / 2, enemy.y - 10, '+500 STOMP!', '#f59e0b');

          this.stats.enemiesStomped++;
          this.stats.score += 500;
          this.notifyStats();
        } else {
          // Player hit by enemy!
          this.handlePlayerDamage(false);
        }
      }
    }
  }

  private handlePlayerDamage(isVoidFall: boolean) {
    const p = this.player;

    if (!isVoidFall && p.invulnerableTimer > 0) return;

    if (p.hasShield && !isVoidFall) {
      // Shield absorbs hit
      p.hasShield = false;
      p.invulnerableTimer = 1.4;
      this.screenShake = 8;
      soundManager.playHurt();
      particleSystem.addFloatingText(p.x, p.y - 45, 'SHIELD BROKEN!', '#38bdf8');
      particleSystem.emitCoinSparkles(p.x, p.y - 30, '#38bdf8');
      p.vy = -260;
      p.vx = p.facingLeft ? 200 : -200;
      return;
    }

    // Take HP damage
    p.hp--;
    this.screenShake = 12;
    soundManager.playHurt();
    particleSystem.emitStomp(p.x, p.y - 30);
    this.notifyStats();

    if (p.hp <= 0 || isVoidFall) {
      // Player down!
      if (p.hp <= 0) {
        soundManager.playGameOver();
        this.pause();
        if (this.onGameOver) this.onGameOver();
      } else {
        // Respawn at checkpoint with invulnerability
        p.x = p.checkpoint.x;
        p.y = p.checkpoint.y;
        p.vx = 0;
        p.vy = 0;
        p.invulnerableTimer = 1.8;
      }
    } else {
      // Knockback and invulnerability flash
      p.invulnerableTimer = 1.4;
      p.vy = -300;
      p.vx = p.facingLeft ? 240 : -240;
    }
  }

  private updateMechanics(dt: number) {
    const p = this.player;
    const halfW = p.w / 2;

    // Checkpoints
    for (let i = 0; i < this.level.checkpoints.length; i++) {
      const cp = this.level.checkpoints[i];
      if (
        this.activeCheckpointId !== i &&
        p.x > cp.x &&
        p.x < cp.x + cp.w &&
        p.y > cp.y &&
        p.y - p.h < cp.y + cp.h
      ) {
        this.activeCheckpointId = i;
        p.checkpoint = { x: cp.x + cp.w / 2, y: cp.y + cp.h };
        soundManager.playPowerup();
        particleSystem.emitCoinSparkles(cp.x + cp.w / 2, cp.y + 20, '#10b981');
        particleSystem.addFloatingText(cp.x + cp.w / 2, cp.y - 15, 'CHECKPOINT ACTIVE!', '#10b981');
      }
    }

    // Spring Pads
    for (const sp of this.springPads) {
      if (sp.compressed > 0) {
        sp.compressed = Math.max(0, sp.compressed - dt * 6);
      }

      if (
        p.vy > 0 &&
        p.x + halfW > sp.x &&
        p.x - halfW < sp.x + sp.w &&
        p.y >= sp.y &&
        p.y - p.vy * dt <= sp.y + 16
      ) {
        // Trigger high bounce!
        p.y = sp.y;
        p.vy = -sp.power;
        p.isGrounded = false;
        sp.compressed = 1;
        p.squashX = 0.6;
        p.squashY = 1.5;

        this.screenShake = 5;
        soundManager.playSpring();
        particleSystem.emitSpringStars(sp.x + sp.w / 2, sp.y);
        particleSystem.addFloatingText(sp.x + sp.w / 2, sp.y - 25, 'SUPER SPRING!', '#38bdf8');
      }
    }

    // Crates
    for (const crate of this.crates) {
      if (crate.broken) continue;

      if (crate.shakeTimer > 0) {
        crate.shakeTimer -= dt;
      }

      const pLeft = p.x - halfW;
      const pRight = p.x + halfW;
      const pTop = p.y - p.h;
      const pBottom = p.y;

      const cLeft = crate.x;
      const cRight = crate.x + crate.w;
      const cTop = crate.y;
      const cBottom = crate.y + crate.h;

      // Hit from below OR stomped from above
      const hitFromBelow =
        p.vy < 0 &&
        pRight > cLeft &&
        pLeft < cRight &&
        pTop <= cBottom &&
        pTop - p.vy * dt >= cBottom - 16;

      const hitFromAbove =
        p.vy > 0 &&
        pRight > cLeft &&
        pLeft < cRight &&
        pBottom >= cTop &&
        pBottom - p.vy * dt <= cTop + 16;

      if (hitFromBelow || hitFromAbove) {
        crate.broken = true;
        soundManager.playCrateBreak();
        particleSystem.emitCrateSplinters(crate.x + crate.w / 2, crate.y + crate.h / 2);

        if (hitFromAbove) {
          p.vy = -380;
        } else {
          p.vy = 40;
        }

        // Spawn dropped item
        this.spawnPowerup(crate.x + crate.w / 2, crate.y - 16, crate.drop);
      }
    }
  }

  private spawnPowerup(x: number, y: number, type: 'heart' | 'shield' | 'magnet' | 'speed' | 'coin') {
    this.collectibles.push({
      id: Math.random().toString(),
      x,
      y,
      type,
      collected: false,
      baseY: y,
      hoverOffset: 0,
      rotation: 0,
    });
  }

  private updateCollectibles(dt: number) {
    const p = this.player;
    const time = performance.now() * 0.004;

    for (const item of this.collectibles) {
      if (item.collected) continue;

      item.hoverOffset = Math.sin(time + item.x) * 4;
      item.rotation += dt * 3;

      // Magnet attraction
      if (p.hasMagnet && item.type === 'coin') {
        const dx = p.x - item.x;
        const dy = (p.y - 30) - (item.baseY + item.hoverOffset);
        const dist = Math.hypot(dx, dy);

        if (dist < 260 && dist > 1) {
          const speed = 400 * (1 - dist / 300) + 120;
          item.x += (dx / dist) * speed * dt;
          item.baseY += (dy / dist) * speed * dt;
        }
      }

      // Check pickup
      const itemY = item.baseY + item.hoverOffset;
      const dx = p.x - item.x;
      const dy = (p.y - p.h / 2) - itemY;
      const dist = Math.hypot(dx, dy);

      if (dist < 34) {
        item.collected = true;

        if (item.type === 'coin') {
          soundManager.playCoin();
          this.stats.coins++;
          this.stats.score += 100;
          particleSystem.emitCoinSparkles(item.x, itemY, '#facc15');
          particleSystem.addFloatingText(item.x, itemY - 10, '+100', '#facc15');
        } else if (item.type === 'gem') {
          soundManager.playGem();
          this.stats.gems++;
          this.stats.score += 500;
          particleSystem.emitCoinSparkles(item.x, itemY, '#38bdf8');
          particleSystem.addFloatingText(item.x, itemY - 10, '+500 GEM!', '#38bdf8');
        } else if (item.type === 'heart') {
          soundManager.playPowerup();
          p.hp = Math.min(p.maxHp, p.hp + 1);
          particleSystem.emitCoinSparkles(item.x, itemY, '#f43f5e');
          particleSystem.addFloatingText(item.x, itemY - 10, 'HEART +1 HP', '#f43f5e');
        } else if (item.type === 'shield') {
          soundManager.playPowerup();
          p.hasShield = true;
          particleSystem.emitCoinSparkles(item.x, itemY, '#38bdf8');
          particleSystem.addFloatingText(item.x, itemY - 10, 'ENERGY SHIELD!', '#38bdf8');
        } else if (item.type === 'magnet') {
          soundManager.playPowerup();
          p.hasMagnet = true;
          p.magnetTimer = 14;
          particleSystem.emitCoinSparkles(item.x, itemY, '#a855f7');
          particleSystem.addFloatingText(item.x, itemY - 10, 'COIN MAGNET 14s!', '#a855f7');
        } else if (item.type === 'speed') {
          soundManager.playPowerup();
          p.hasSpeedBoost = true;
          p.speedTimer = 12;
          particleSystem.emitCoinSparkles(item.x, itemY, '#f97316');
          particleSystem.addFloatingText(item.x, itemY - 10, 'SPEED BOOST 12s!', '#f97316');
        }

        this.notifyStats();
      }
    }
  }

  private updateCamera(dt: number) {
    const p = this.player;
    const viewW = this.canvas.width;
    const viewH = this.canvas.height;

    // Look ahead in facing direction
    const lookAhead = p.facingLeft ? -80 : 80;
    this.targetCameraX = p.x - viewW * 0.35 + lookAhead;
    this.targetCameraY = Math.max(0, p.y - viewH * 0.65);

    // Clamp camera within world bounds
    this.targetCameraX = Math.max(0, Math.min(this.level.worldWidth - viewW, this.targetCameraX));
    this.targetCameraY = Math.max(0, Math.min(this.level.worldHeight - viewH, this.targetCameraY));

    // Smooth lerp
    this.cameraX += (this.targetCameraX - this.cameraX) * Math.min(1, dt * 7);
    this.cameraY += (this.targetCameraY - this.cameraY) * Math.min(1, dt * 7);
  }

  private checkGoal() {
    const p = this.player;
    const goal = this.level.goal;

    if (
      p.x > goal.x &&
      p.x < goal.x + goal.w &&
      p.y > goal.y &&
      p.y - p.h < goal.y + goal.h
    ) {
      // Victory reached!
      soundManager.playVictory();
      particleSystem.emitConfetti(goal.x + goal.w / 2, goal.y + 40);

      // Compute final stars & score
      const timeBonus = Math.max(0, Math.floor(6000 - this.stats.timeSeconds * 40));
      this.stats.score += timeBonus;

      // 3 stars if gathered at least 70% of coins
      const totalCoinsInLevel = this.level.collectibles.filter(c => c.type === 'coin').length;
      if (this.stats.coins >= Math.floor(totalCoinsInLevel * 0.8) && this.player.hp >= 2) {
        this.stats.stageStars = 3;
      } else if (this.stats.coins >= Math.floor(totalCoinsInLevel * 0.4)) {
        this.stats.stageStars = 2;
      } else {
        this.stats.stageStars = 1;
      }

      this.pause();
      if (this.onVictory) {
        this.onVictory({ ...this.stats });
      }
    }
  }

  // ================= RENDERING =================
  private render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    // Apply screen shake
    const shakeX = (Math.random() - 0.5) * this.screenShake;
    const shakeY = (Math.random() - 0.5) * this.screenShake;

    ctx.save();
    ctx.translate(shakeX, shakeY);

    // 1. Draw Parallax Background
    this.renderParallaxBackground(ctx, w, h);

    // 2. Camera transform for world objects
    ctx.save();
    ctx.translate(-Math.floor(this.cameraX), -Math.floor(this.cameraY));

    // 3. Draw Checkpoints
    this.renderCheckpoints(ctx);

    // 4. Draw Platforms
    this.renderPlatforms(ctx);

    // 5. Draw Spring Pads & Crates
    this.renderMechanics(ctx);

    // 6. Draw Collectibles
    this.renderCollectibles(ctx);

    // 7. Draw Enemies
    this.renderEnemies(ctx);

    // 8. Draw Goal Portal / Arch
    this.renderGoal(ctx);

    // 9. Draw Player Character using SpriteAtlas
    this.renderPlayer(ctx);

    ctx.restore(); // Restore camera transform

    // 10. Draw Particles & Floating Texts
    particleSystem.render(ctx, Math.floor(this.cameraX), Math.floor(this.cameraY));

    // 11. Subtle ambient vignette
    this.renderVignette(ctx, w, h);

    ctx.restore(); // Restore shake
  }

  private renderParallaxBackground(ctx: CanvasRenderingContext2D, w: number, h: number) {
    const theme = this.level.theme;

    if (theme === 'emerald') {
      // Emerald Haven: Daylight sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      skyGrad.addColorStop(0, '#38bdf8');
      skyGrad.addColorStop(0.65, '#bae6fd');
      skyGrad.addColorStop(1, '#e0f2fe');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // Distant rolling mountains (parallax 0.15)
      ctx.fillStyle = '#93c5fd';
      ctx.beginPath();
      ctx.moveTo(0, h);
      const cam15 = this.cameraX * 0.15;
      for (let x = 0; x <= w + 40; x += 40) {
        const worldX = x + cam15;
        const my = h * 0.5 + Math.sin(worldX * 0.003) * 60 + Math.cos(worldX * 0.001) * 30;
        ctx.lineTo(x, my);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Midground lush hills (parallax 0.35)
      ctx.fillStyle = '#6ee7b7';
      ctx.beginPath();
      ctx.moveTo(0, h);
      const cam35 = this.cameraX * 0.35;
      for (let x = 0; x <= w + 30; x += 30) {
        const worldX = x + cam35;
        const my = h * 0.65 + Math.sin(worldX * 0.005) * 45 + Math.cos(worldX * 0.002) * 25;
        ctx.lineTo(x, my);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    } else if (theme === 'sunset') {
      // Sunset Terraces: Warm amber golden hour
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      skyGrad.addColorStop(0, '#f97316');
      skyGrad.addColorStop(0.45, '#fb923c');
      skyGrad.addColorStop(0.85, '#fdba74');
      skyGrad.addColorStop(1, '#fed7aa');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // Distant skyline silhouettes (parallax 0.2)
      ctx.fillStyle = '#c2410c';
      const cam2 = this.cameraX * 0.2;
      for (let i = 0; i < 20; i++) {
        const sx = ((i * 120 - cam2) % (w + 240)) - 100;
        const sh = 120 + (i * 37) % 100;
        ctx.fillRect(sx, h * 0.7 - sh, 80, sh + 200);
      }
    } else if (theme === 'citadel') {
      // Neon Citadel: Deep midnight cyber
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      skyGrad.addColorStop(0, '#090d16');
      skyGrad.addColorStop(0.7, '#0f172a');
      skyGrad.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // Glowing neon tower silhouettes
      ctx.fillStyle = '#1e293b';
      const cam15 = this.cameraX * 0.15;
      for (let i = 0; i < 24; i++) {
        const sx = ((i * 110 - cam15) % (w + 220)) - 80;
        const sh = 160 + (i * 41) % 180;
        ctx.fillRect(sx, h * 0.75 - sh, 70, sh + 200);

        // Tower antenna neon blinking light
        ctx.fillStyle = i % 2 === 0 ? '#38bdf8' : '#ec4899';
        ctx.fillRect(sx + 34, h * 0.75 - sh - 12, 3, 12);
        ctx.fillStyle = '#1e293b';
      }
    } else if (theme === 'caverns') {
      // Crystal Caverns: Bioluminescent deep amethyst grotto
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      skyGrad.addColorStop(0, '#090314');
      skyGrad.addColorStop(0.5, '#1e0b36');
      skyGrad.addColorStop(1, '#2e1065');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // Distant glowing stalactite & crystal formations
      ctx.fillStyle = '#3b0764';
      const cam15 = this.cameraX * 0.15;
      for (let i = 0; i < 16; i++) {
        const sx = ((i * 150 - cam15) % (w + 300)) - 100;
        ctx.beginPath();
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx + 40, 110 + (i * 19) % 60);
        ctx.lineTo(sx + 80, 0);
        ctx.closePath();
        ctx.fill();

        // Glowing crystal tip
        ctx.fillStyle = '#c084fc';
        ctx.fillRect(sx + 38, 105 + (i * 19) % 60, 4, 10);
        ctx.fillStyle = '#3b0764';
      }

      // Midground crystal pillars
      ctx.fillStyle = '#581c87';
      const cam35 = this.cameraX * 0.35;
      for (let i = 0; i < 12; i++) {
        const sx = ((i * 190 - cam35) % (w + 380)) - 120;
        ctx.fillRect(sx, h * 0.65 - 100, 50, h + 100);
      }
    } else if (theme === 'summit') {
      // Thunder Summit: Storm clouds with electric atmospheric gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      skyGrad.addColorStop(0, '#090d16');
      skyGrad.addColorStop(0.6, '#1e293b');
      skyGrad.addColorStop(1, '#334155');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // Jagged mountain peaks
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(0, h);
      const cam15 = this.cameraX * 0.15;
      for (let x = 0; x <= w + 60; x += 60) {
        const worldX = x + cam15;
        const my = h * 0.45 + Math.sin(worldX * 0.004) * 80 + Math.abs(Math.sin(worldX * 0.008)) * 60;
        ctx.lineTo(x, my);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Snowy peak highlights
      ctx.fillStyle = '#e2e8f0';
      for (let i = 0; i < 8; i++) {
        const sx = ((i * 240 - cam15) % (w + 300)) - 100;
        ctx.beginPath();
        ctx.moveTo(sx, h * 0.4);
        ctx.lineTo(sx + 30, h * 0.45);
        ctx.lineTo(sx - 30, h * 0.45);
        ctx.closePath();
        ctx.fill();
      }
    } else {
      // Solar Zenith: Radiant celestial golden twilight
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      skyGrad.addColorStop(0, '#451a03');
      skyGrad.addColorStop(0.5, '#78350f');
      skyGrad.addColorStop(1, '#b45309');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // Celestial cloud spires
      ctx.fillStyle = '#d97706';
      const cam15 = this.cameraX * 0.15;
      for (let i = 0; i < 18; i++) {
        const sx = ((i * 130 - cam15) % (w + 260)) - 100;
        const sh = 140 + (i * 29) % 120;
        ctx.fillRect(sx, h * 0.7 - sh, 70, sh + 200);

        // Golden beacon
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(sx + 35, h * 0.7 - sh, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#d97706';
      }
    }
  }

  private renderPlatforms(ctx: CanvasRenderingContext2D) {
    const theme = this.level.theme;

    for (const plat of this.platforms) {
      if (plat.isCrumbled) continue;

      if (theme === 'emerald') {
        // Ground top: vibrant grass strip
        ctx.fillStyle = '#10b981';
        ctx.fillRect(plat.x, plat.y, plat.w, 8);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(plat.x, plat.y + 8, plat.w, plat.h - 8);
        ctx.fillStyle = '#34d399';
        ctx.fillRect(plat.x, plat.y, plat.w, 2);
      } else if (theme === 'sunset') {
        // Sandstone / terracotta
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(plat.x, plat.y, plat.w, 6);
        ctx.fillStyle = '#292524';
        ctx.fillRect(plat.x, plat.y + 6, plat.w, plat.h - 6);
        ctx.fillStyle = '#fb923c';
        ctx.fillRect(plat.x, plat.y, plat.w, 2);
      } else if (theme === 'citadel') {
        // Neon crystal ledge
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(plat.x, plat.y, plat.w, 4);
        ctx.fillStyle = '#020617';
        ctx.fillRect(plat.x, plat.y + 4, plat.w, plat.h - 4);
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 1;
        ctx.strokeRect(plat.x, plat.y, plat.w, plat.h);
      } else if (theme === 'caverns') {
        // Bioluminescent amethyst ledge
        ctx.fillStyle = '#c084fc';
        ctx.fillRect(plat.x, plat.y, plat.w, 6);
        ctx.fillStyle = '#2e1065';
        ctx.fillRect(plat.x, plat.y + 6, plat.w, plat.h - 6);
        ctx.fillStyle = '#e9d5ff';
        ctx.fillRect(plat.x, plat.y, plat.w, 2);
      } else if (theme === 'summit') {
        // Cold snowy stone crag
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(plat.x, plat.y, plat.w, 6);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(plat.x, plat.y + 6, plat.w, plat.h - 6);
        ctx.fillStyle = '#e0f2fe';
        ctx.fillRect(plat.x, plat.y, plat.w, 2);
      } else {
        // Solar Zenith: Golden marble monolith
        ctx.fillStyle = '#facc15';
        ctx.fillRect(plat.x, plat.y, plat.w, 6);
        ctx.fillStyle = '#1e1b4b';
        ctx.fillRect(plat.x, plat.y + 6, plat.w, plat.h - 6);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(plat.x, plat.y, plat.w, 2);
      }

      // Moving platform indicators
      if (plat.type === 'moving') {
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(plat.x + 12, plat.y + plat.h / 2, 4, 0, Math.PI * 2);
        ctx.arc(plat.x + plat.w - 12, plat.y + plat.h / 2, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  private renderCheckpoints(ctx: CanvasRenderingContext2D) {
    for (let i = 0; i < this.level.checkpoints.length; i++) {
      const cp = this.level.checkpoints[i];
      const isActive = this.activeCheckpointId === i;

      // Pole
      ctx.fillStyle = '#64748b';
      ctx.fillRect(cp.x + 4, cp.y, 4, cp.h);

      // Flag banner
      ctx.fillStyle = isActive ? '#10b981' : '#cbd5e1';
      ctx.beginPath();
      ctx.moveTo(cp.x + 8, cp.y + 4);
      ctx.lineTo(cp.x + 28, cp.y + 16);
      ctx.lineTo(cp.x + 8, cp.y + 28);
      ctx.closePath();
      ctx.fill();

      if (isActive) {
        ctx.save();
        ctx.shadowColor = '#10b981';
        ctx.shadowBlur = 12;
        ctx.fillStyle = '#34d399';
        ctx.fillRect(cp.x + 2, cp.y, 8, 4);
        ctx.restore();
      }
    }
  }

  private renderMechanics(ctx: CanvasRenderingContext2D) {
    // Spring pads
    for (const sp of this.springPads) {
      const compH = sp.compressed * 6;
      ctx.fillStyle = '#334155';
      ctx.fillRect(sp.x, sp.y + compH + 8, sp.w, sp.h - compH - 8);

      // Spring coil
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(sp.x + 6, sp.y + compH + 4, sp.w - 12, 4);

      // Top pad
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(sp.x + 2, sp.y + compH, sp.w - 4, 6);
    }

    // Crates
    for (const crate of this.crates) {
      if (crate.broken) continue;

      ctx.save();
      const shake = crate.shakeTimer > 0 ? (Math.random() - 0.5) * 4 : 0;
      ctx.translate(crate.x + shake, crate.y);

      // Crate body
      ctx.fillStyle = '#b45309';
      ctx.fillRect(0, 0, crate.w, crate.h);
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2;
      ctx.strokeRect(0, 0, crate.w, crate.h);

      // Cross braces
      ctx.beginPath();
      ctx.moveTo(4, 4);
      ctx.lineTo(crate.w - 4, crate.h - 4);
      ctx.moveTo(crate.w - 4, 4);
      ctx.lineTo(4, crate.h - 4);
      ctx.stroke();

      // Question mark badge
      ctx.fillStyle = '#fef3c7';
      ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('?', crate.w / 2, crate.h * 0.7);

      ctx.restore();
    }
  }

  private renderCollectibles(ctx: CanvasRenderingContext2D) {
    for (const item of this.collectibles) {
      if (item.collected) continue;

      const y = item.baseY + item.hoverOffset;

      ctx.save();
      ctx.translate(item.x, y);

      if (item.type === 'coin') {
        // Spinning Gold Coin
        const scaleX = Math.cos(item.rotation);
        ctx.scale(scaleX, 1);

        ctx.fillStyle = '#eab308';
        ctx.beginPath();
        ctx.arc(0, 0, 9, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(0, 0, 6, 0, Math.PI * 2);
        ctx.fill();
      } else if (item.type === 'gem') {
        // Sparkling Diamond
        ctx.rotate(item.rotation * 0.5);
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.moveTo(0, -12);
        ctx.lineTo(9, 0);
        ctx.lineTo(0, 12);
        ctx.lineTo(-9, 0);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath();
        ctx.moveTo(0, -7);
        ctx.lineTo(5, 0);
        ctx.lineTo(0, 7);
        ctx.lineTo(-5, 0);
        ctx.closePath();
        ctx.fill();
      } else if (item.type === 'heart') {
        // Heart powerup
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(-4, -3, 6, 0, Math.PI * 2);
        ctx.arc(4, -3, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-10, -2);
        ctx.lineTo(10, -2);
        ctx.lineTo(0, 10);
        ctx.closePath();
        ctx.fill();
      } else if (item.type === 'shield') {
        // Shield powerup
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(0, 0, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('S', 0, 4);
      } else if (item.type === 'magnet') {
        // Magnet powerup
        ctx.fillStyle = '#a855f7';
        ctx.beginPath();
        ctx.arc(0, 0, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('M', 0, 4);
      } else if (item.type === 'speed') {
        // Speed wings powerup
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.arc(0, 0, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('⚡', 0, 4);
      }

      ctx.restore();
    }
  }

  private renderEnemies(ctx: CanvasRenderingContext2D) {
    for (const enemy of this.enemies) {
      if (enemy.isDead && enemy.squashTimer > 0.4) continue;

      ctx.save();
      ctx.translate(enemy.x + enemy.w / 2, enemy.y + enemy.h / 2);

      if (enemy.isDead) {
        // Squashed flat upon stomp
        ctx.scale(1.5, 0.2);
        ctx.fillStyle = '#ef4444';
      } else {
        if (enemy.facingLeft) {
          ctx.scale(-1, 1);
        }

        if (enemy.type === 'patrol') {
          // Wandering clockwork beetle
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath();
          ctx.ellipse(0, 0, enemy.w / 2, enemy.h / 2, 0, 0, Math.PI * 2);
          ctx.fill();

          // Shell rim
          ctx.fillStyle = '#b45309';
          ctx.fillRect(-enemy.w * 0.4, -2, enemy.w * 0.8, 4);

          // Eye
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(enemy.w * 0.28, -4, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.arc(enemy.w * 0.32, -4, 1.5, 0, Math.PI * 2);
          ctx.fill();
        } else if (enemy.type === 'drone') {
          // Flying patrol drone
          const bob = Math.sin(performance.now() * 0.008 + enemy.x) * 4;
          ctx.translate(0, bob);

          ctx.fillStyle = '#64748b';
          ctx.beginPath();
          ctx.arc(0, 0, enemy.w / 2, 0, Math.PI * 2);
          ctx.fill();

          // Red visor sensor
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(-2, -3, enemy.w / 2 + 2, 6);

          // Rotor propeller
          ctx.fillStyle = '#cbd5e1';
          const rW = Math.sin(performance.now() * 0.03) * 16;
          ctx.fillRect(-rW / 2, -enemy.h / 2 - 4, rW, 3);
        }
      }

      ctx.restore();
    }
  }

  private renderGoal(ctx: CanvasRenderingContext2D) {
    const goal = this.level.goal;
    const time = performance.now() * 0.003;

    // Glowing Archway / Triumph Portal
    ctx.save();
    ctx.translate(goal.x + goal.w / 2, goal.y + goal.h);

    // Pillars
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(-goal.w / 2, -goal.h, 12, goal.h);
    ctx.fillRect(goal.w / 2 - 12, -goal.h, 12, goal.h);

    // Top beam
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(-goal.w / 2 - 6, -goal.h - 10, goal.w + 12, 14);

    // Swirling portal vortex in the middle
    const vortexGrad = ctx.createRadialGradient(0, -goal.h / 2, 4, 0, -goal.h / 2, goal.w / 2);
    vortexGrad.addColorStop(0, '#fef08a');
    vortexGrad.addColorStop(0.5, '#38bdf8');
    vortexGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');

    ctx.save();
    ctx.fillStyle = vortexGrad;
    ctx.beginPath();
    ctx.arc(0, -goal.h / 2, (goal.w / 2 - 2) * (0.85 + Math.sin(time * 3) * 0.1), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Floating Golden Star Trophy above portal
    ctx.fillStyle = '#facc15';
    ctx.font = '24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⭐', 0, -goal.h - 18 + Math.sin(time * 4) * 5);

    ctx.restore();
  }

  private renderPlayer(ctx: CanvasRenderingContext2D) {
    const p = this.player;

    // Invulnerability blink (flash white/transparent)
    if (p.invulnerableTimer > 0 && Math.floor(p.invulnerableTimer * 20) % 2 === 0) {
      return;
    }

    // Aura color for active powerups
    let auraColor: string | undefined = undefined;
    if (p.hasShield) auraColor = '#38bdf8';
    else if (p.hasSpeedBoost) auraColor = '#f97316';
    else if (p.hasMagnet) auraColor = '#a855f7';

    // Draw sprite using the extracted pixel-perfect frames!
    // Ground anchor is at (p.x, p.y)
    spriteAtlas.draw(
      ctx,
      p.anim,
      p.animFrame,
      p.x,
      p.y,
      p.facingLeft,
      0.65, // Scale
      p.squashX,
      p.squashY,
      1,
      auraColor
    );
  }

  private renderVignette(ctx: CanvasRenderingContext2D, w: number, h: number) {
    const grad = ctx.createRadialGradient(w / 2, h / 2, w * 0.4, w / 2, h / 2, w * 0.75);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.35)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }
}
