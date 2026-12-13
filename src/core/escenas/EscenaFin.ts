import Phaser from 'phaser';
import { estado, guardarRecord, leerRecord } from '../estado';
import { estiloTexto, estiloEmoji } from '../estilos';

export class EscenaFin extends Phaser.Scene {
  constructor() {
    super('fin');
  }

  create(): void {
    const { width, height } = this.scale;
    this.cameras.main.setBackgroundColor('#222222');

    const recordAnterior = leerRecord();
    guardarRecord(estado.puntos);
    const nuevoRecord = estado.puntos > recordAnterior;

    this.add.text(width / 2, 180, '😩', estiloEmoji(96)).setOrigin(0.5);
    this.add.text(width / 2, 300, 'Se acabó\nla chamba', estiloTexto(52)).setOrigin(0.5);
    this.add.text(width / 2, 430, `${estado.puntos} puntos`, estiloTexto(44, '#ffe600')).setOrigin(0.5);

    if (nuevoRecord) {
      const r = this.add.text(width / 2, 500, '¡NUEVO RÉCORD!', estiloTexto(32, '#4cff4c')).setOrigin(0.5);
      this.tweens.add({ targets: r, scale: 1.15, duration: 300, yoyo: true, repeat: -1 });
    }

    const toca = this.add.text(width / 2, height - 160, 'Toca para volver', estiloTexto(28)).setOrigin(0.5).setAlpha(0);

    // Pequeña espera para que un toque accidental no salte la pantalla
    this.time.delayedCall(900, () => {
      toca.setAlpha(1);
      const volver = () => this.scene.start('menu');
      this.input.once('pointerdown', volver);
      this.input.keyboard?.once('keydown', volver);
    });
  }
}
