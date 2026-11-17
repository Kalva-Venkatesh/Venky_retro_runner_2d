import { AnimationName, SpriteData, SpriteFrame } from '../types/game';
import rawSpriteData from '../spriteData.json';

const spriteData = rawSpriteData as SpriteData;

export class SpriteAtlas {
  private image: HTMLImageElement | null = null;
  private isLoaded: boolean = false;
  private loadPromise: Promise<boolean>;

  constructor() {
    this.loadPromise = new Promise((resolve) => {
      const img = new Image();
      img.src = '/assets/aistudio/Indian_Man_Animation_Spritesheet_e0782f09.png';
      img.onload = () => {
        this.image = img;
        this.isLoaded = true;
        resolve(true);
      };
      img.onerror = () => {
        console.warn('Failed to load sprite sheet image');
        resolve(false);
      };
    });
  }

  public async ready(): Promise<boolean> {
    return this.loadPromise;
  }

  public getFrame(anim: AnimationName, frameIndex: number): SpriteFrame {
    const frames = spriteData[anim] || spriteData.idle;
    const index = Math.max(0, Math.min(frames.length - 1, frameIndex % frames.length));
    return frames[index];
  }

  public getFrameCount(anim: AnimationName): number {
    return (spriteData[anim] || spriteData.idle).length;
  }

  /**
   * Draw the animated character onto the canvas.
   * x, y: Position representing the ground center (where feet touch).
   * scale: Scale factor (e.g., 0.65 for crisp, natural 2D platformer size).
   */
  public draw(
    ctx: CanvasRenderingContext2D,
    anim: AnimationName,
    frameIndex: number,
    feetX: number,
    feetY: number,
    facingLeft: boolean,
    scale: number = 0.65,
    squashX: number = 1,
    squashY: number = 1,
    alpha: number = 1,
    auraColor?: string
  ) {
    if (!this.image || !this.isLoaded) {
      // Fallback silhouette if image is still loading
      ctx.save();
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(feetX - 16, feetY - 60, 32, 60);
      ctx.restore();
      return;
    }

    const frame = this.getFrame(anim, frameIndex);
    if (!frame) return;

    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

    // Move to ground contact point
    ctx.translate(feetX, feetY);

    // Flip horizontally if facing left
    if (facingLeft) {
      ctx.scale(-1, 1);
    }

    // Apply squash and stretch
    ctx.scale(squashX, squashY);

    // Compute drawing offsets so feet touch baseline
    // The man stands on rowEndY. The distance from frame.y to rowEndY is how high the character rises.
    const footOffset = frame.rowEndY - frame.y;
    const drawW = frame.w * scale;
    const drawH = frame.h * scale;

    const dx = -drawW / 2;
    // Anchor at the baseline of the row so feet remain grounded
    const dy = -footOffset * scale;

    // Draw aura if active (e.g., shield, speed)
    if (auraColor) {
      ctx.save();
      ctx.shadowColor = auraColor;
      ctx.shadowBlur = 14;
      ctx.drawImage(
        this.image,
        frame.x,
        frame.y,
        frame.w,
        frame.h,
        dx,
        dy,
        drawW,
        drawH
      );
      ctx.restore();
    }

    ctx.drawImage(
      this.image,
      frame.x,
      frame.y,
      frame.w,
      frame.h,
      dx,
      dy,
      drawW,
      drawH
    );

    ctx.restore();
  }
}

export const spriteAtlas = new SpriteAtlas();
