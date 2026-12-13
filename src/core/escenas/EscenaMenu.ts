import Phaser from 'phaser';
import { estado, leerRecord } from '../estado';
import { estiloTexto, estiloEmoji } from '../estilos';

export class EscenaMenu extends Phaser.Scene {
  constructor() {
    super('menu');
  }

  create(): void {
    const { width, height } = this.scale;
    this.cameras.main.setBackgroundColor('#f4e04d');

    this.add.text(width / 2, 200, '🌮🩴🚌', estiloEmoji(64)).setOrigin(0.5);
    this.add.text(width / 2, 320, 'CHAMBEANDO', estiloTexto(64, '#ff3b3b')).setOrigin(0.5);
    this.add
      .text(width / 2, 400, 'Minijuegos absurdos\nhechos en Latinoamérica', estiloTexto(24))
      .setOrigin(0.5);

    const record = leerRecord();
    if (record > 0) {
      this.add.text(width / 2, 500, `Récord: ${record}`, estiloTexto(28, '#ffe600')).setOrigin(0.5);
    }

    const toca = this.add.text(width / 2, height - 160, 'Toca para chambear', estiloTexto(30)).setOrigin(0.5);
    this.tweens.add({ targets: toca, alpha: 0.2, duration: 500, yoyo: true, repeat: -1 });

    const empezar = () => {
      estado.reiniciar();
      this.scene.start('transicion', {});
    };
    this.input.once('pointerdown', empezar);
    this.input.keyboard?.once('keydown', empezar);
  }
}
