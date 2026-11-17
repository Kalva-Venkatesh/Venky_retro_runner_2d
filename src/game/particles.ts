import { FloatingText, Particle } from '../types/game';

export class ParticleSystem {
  private particles: Particle[] = [];
  private floatingTexts: FloatingText[] = [];

  public emitDust(x: number, y: number, count: number = 3, dir: number = 0) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y - Math.random() * 4,
        vx: dir * (Math.random() * 40 + 20) + (Math.random() - 0.5) * 20,
        vy: -Math.random() * 30 - 10,
        life: 0,
        maxLife: 0.25 + Math.random() * 0.15,
        size: 3 + Math.random() * 3,
        color: '#e2e8f0',
        alpha: 0.6,
        shape: 'smoke',
      });
    }
  }

  public emitLand(x: number, y: number) {
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI / 8) * i;
      this.particles.push({
        x: x + (Math.random() - 0.5) * 16,
        y: y,
        vx: Math.cos(angle) * (60 + Math.random() * 40) * (i < 4 ? -1 : 1),
        vy: -Math.sin(angle) * 30 - 10,
        life: 0,
        maxLife: 0.35,
        size: 4 + Math.random() * 3,
        color: '#cbd5e1',
        alpha: 0.7,
        shape: 'smoke',
      });
    }
  }

  public emitCoinSparkles(x: number, y: number, color: string = '#facc15') {
    for (let i = 0; i < 7; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 40 + Math.random() * 70;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 0.4 + Math.random() * 0.2,
        size: 3 + Math.random() * 3,
        color,
        alpha: 1,
        shape: 'star',
      });
    }
  }

  public emitStomp(x: number, y: number) {
    for (let i = 0; i < 12; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 70 + Math.random() * 100;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 0.4,
        size: 3 + Math.random() * 4,
        color: Math.random() > 0.5 ? '#f59e0b' : '#ef4444',
        alpha: 1,
        shape: 'spark',
      });
    }
  }

  public emitSpringStars(x: number, y: number) {
    for (let i = 0; i < 8; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.2;
      const speed = 100 + Math.random() * 120;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 0.5,
        size: 4 + Math.random() * 4,
        color: '#38bdf8',
        alpha: 1,
        shape: 'star',
      });
    }
  }

  public emitCrateSplinters(x: number, y: number) {
    for (let i = 0; i < 10; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 50 + Math.random() * 90;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 40,
        life: 0,
        maxLife: 0.45,
        size: 4 + Math.random() * 3,
        color: '#d97706',
        alpha: 1,
        shape: 'spark',
      });
    }
  }

  public emitConfetti(x: number, y: number) {
    const colors = ['#f43f5e', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
    for (let i = 0; i < 40; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI;
      const speed = 120 + Math.random() * 220;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 1.2 + Math.random() * 0.8,
        size: 4 + Math.random() * 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        shape: 'confetti',
      });
    }
  }

  public addFloatingText(x: number, y: number, text: string, color: string = '#facc15') {
    this.floatingTexts.push({
      id: Math.random().toString(),
      x,
      y,
      text,
      color,
      life: 0,
      maxLife: 0.8,
    });
  }

  public update(dt: number) {
    // Update particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      // Gravity on sparks/confetti
      if (p.shape === 'spark' || p.shape === 'confetti') {
        p.vy += 260 * dt;
      }
      p.alpha = 1 - p.life / p.maxLife;
    }

    // Update floating texts
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const t = this.floatingTexts[i];
      t.life += dt;
      t.y -= 45 * dt;
      if (t.life >= t.maxLife) {
        this.floatingTexts.splice(i, 1);
      }
    }
  }

  public render(ctx: CanvasRenderingContext2D, cameraX: number, cameraY: number) {
    ctx.save();
    ctx.translate(-cameraX, -cameraY);

    // Draw particles
    for (const p of this.particles) {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;

      if (p.shape === 'star') {
        // Draw little 4-point diamond star
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - p.size);
        ctx.lineTo(p.x + p.size * 0.5, p.y);
        ctx.lineTo(p.x, p.y + p.size);
        ctx.lineTo(p.x - p.size * 0.5, p.y);
        ctx.closePath();
        ctx.fill();
      } else if (p.shape === 'confetti') {
        ctx.fillRect(p.x, p.y, p.size, p.size * 1.6);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Draw floating texts
    ctx.font = 'bold 14px "Space Mono", monospace';
    ctx.textAlign = 'center';
    for (const t of this.floatingTexts) {
      const alpha = 1 - t.life / t.maxLife;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#0f172a';
      ctx.fillText(t.text, t.x + 1, t.y + 1);
      ctx.fillStyle = t.color;
      ctx.fillText(t.text, t.x, t.y);
      ctx.restore();
    }

    ctx.restore();
  }

  public clear() {
    this.particles = [];
    this.floatingTexts = [];
  }
}

export const particleSystem = new ParticleSystem();
