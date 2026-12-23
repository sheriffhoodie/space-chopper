import ImageableSingleton from './imageable';

class Rock {
  constructor(ctx) {
    let images = new ImageableSingleton();
    this.images = {
      asteroid2: images.rockImg,
      spaceship2: images.spaceshipImg,
      asteroid3: images.asteroid3Img
    };
    this.rock = this.images.asteroid2;
    this.rockList = [];
    this.rockCount = 0;
    this.rockVelocity = 4;
    this.rockInterval = 140;
  }

  setImage(name) {
    this.rock = this.images[name];
  }

}

export default Rock;
