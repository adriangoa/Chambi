import Phaser from 'phaser';
import { estado } from '../estado';
import { estiloTexto } from '../estilos';
import type { ContextoMicro, DefinicionMinijuego, InstanciaMinijuego, Resultado } from '../tipos';

/**
 * Escena que "hospeda" cualquier minijuego: le da el contexto,
 * lleva el tiempo y decide cuándo termina.
 */
export class EscenaMicro extends Phaser.Scene {
  private def!: DefinicionMinijuego;
  private instancia: InstanciaMinijuego = {};
  private resuelto = false;
  private tiempoTotal = 0;
  private tiempoRestante = 0;
  private barra!: Phaser.GameObjects.Rectangle;

  constructor() {
    super('micro');
  }

  init(data: { def: DefinicionMinijuego }): void {
    this.def = data.def;
    this.resuelto = false;
  }

  create(): void {
    const { width, height } = this.scale;
    const dificultad = estado.dificultad;

    // Con cada nivel, menos tiempo (mínimo la mitad).
    this.tiempoTotal = this.def.duracion * Math.max(0.5, 1 - 0.06 * (dificultad - 1));
    this.tiempoRestante = this.tiempoTotal;

    const ctx: ContextoMicro = {
      escena: this,
      dificultad,
      ancho: width,
      alto: height,
      ganar: () => this.resolver('gano'),
      perder: () => this.resolver('perdio'),
    };
    this.instancia = this.def.crear(ctx) ?? {};

    // Barra de tiempo arriba
    this.add.rectangle(0, 0, width, 18, 0x000000, 0.35).setOrigin(0).setDepth(1000);
    this.barra = this.add.rectangle(0, 0, width, 18, 0xff3b3b).setOrigin(0).setDepth(1001);

    // La instrucción parpadea al inicio
    const texto = this.add.text(width / 2, height / 2, this.def.instruccion, estiloTexto(56)).setOrigin(0.5).setDepth(1002);
    this.tweens.add({
      targets: texto,
      alpha: 0,
      scale: 1.6,
      delay: 450,
      duration: 300,
      onComplete: () => texto.destroy(),
    });
  }

  update(_tiempo: number, deltaMs: number): void {
    if (this.resuelto) return;
    const dt = deltaMs / 1000;

    this.tiempoRestante -= dt;
    this.barra.scaleX = Math.max(0, this.tiempoRestante / this.tiempoTotal);

    if (this.tiempoRestante <= 0) {
      this.resolver(this.def.alAcabarTiempo === 'ganar' ? 'gano' : 'perdio');
      return;
    }

    this.instancia.actualizar?.(dt);
  }

  private resolver(resultado: Resultado): void {
    if (this.resuelto) return;
    this.resuelto = true;

    const { width, height } = this.scale;
    const gano = resultado === 'gano';
    if (!gano) this.cameras.main.shake(250, 0.015);

    const t = this.add
      .text(width / 2, height / 2, gano ? '¡BIEN!' : '¡NOOO!', estiloTexto(80, gano ? '#4cff4c' : '#ff3b3b'))
      .setOrigin(0.5)
      .setDepth(1003);
    this.tweens.add({ targets: t, scale: { from: 0.4, to: 1 }, duration: 220, ease: 'Back.out' });

    this.time.delayedCall(750, () => this.scene.start('transicion', { resultado }));
  }
}
