import ImageableSingleton from './imageable';

class Explosion {
  constructor() {
    let images = new ImageableSingleton();
    this.explosion = images.explosionImg;
    this.spriteIndex = 0;
    this.frameWidth = 64;
    this.frameHeight = 64;
    this.expFramesPerRow = Math.floor(this.explosion.width / this.frameWidth);
    this.rows = 4;
    this.cols = 4;
  }

  render(ctx, chopper) {
    const lastFrame = this.rows * this.cols - 1;
    const frame = Math.min(this.spriteIndex, lastFrame);
    const x = frame % this.cols * this.frameWidth;
    const y = Math.floor(frame / this.cols) * this.frameHeight;
    ctx.drawImage(this.explosion, x, y, this.frameWidth, this.frameHeight,
      chopper.XPos, chopper.YPos - chopper.height, 300, 300);
    if (this.spriteIndex < lastFrame) {
      this.spriteIndex++;
    }
  }
}

export default Explosion;
