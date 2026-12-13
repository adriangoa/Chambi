import Phaser from 'phaser';
import { estado, VIDAS_INICIALES, PUNTOS_POR_NIVEL } from '../estado';
import { estiloTexto, estiloEmoji } from '../estilos';
import { elegirSiguiente } from '../../registro';
import type { Resultado } from '../tipos';

/**
 * Pantalla entre minijuegos: suma puntos o quita vidas, muestra el marcador
 * y carga el siguiente minijuego.
 */
export class EscenaTransicion extends Phaser.Scene {
  constructor() {
    super('transicion');
  }

  create(data: { resultado?: Resultado }): void {
    const { width, height } = this.scale;

    if (data.resultado === 'gano') estado.puntos++;
    if (data.resultado === 'perdio') estado.vidas--;

    if (estado.vidas <= 0) {
      this.scene.start('fin');
      return;
    }

    const colorFondo = data.resultado === 'perdio' ? '#5b2a86' : '#f4e04d';
    this.cameras.main.setBackgroundColor(colorFondo);

    const mensaje =
      data.resultado === 'gano' ? '¡Eso!' : data.resultado === 'perdio' ? '¡Ay, no!' : '¡A chambear!';
    this.add.text(width / 2, 120, mensaje, estiloTexto(48)).setOrigin(0.5);

    const marcador = this.add.text(width / 2, 260, String(estado.puntos), estiloTexto(120, '#ff3b3b')).setOrigin(0.5);
    if (data.resultado === 'gano') {
      this.tweens.add({ targets: marcador, scale: { from: 1.5, to: 1 }, duration: 300, ease: 'Back.out' });
    }

    const corazones = '❤️'.repeat(estado.vidas) + '🖤'.repeat(VIDAS_INICIALES - estado.vidas);
    this.add.text(width / 2, 390, corazones, estiloEmoji(48)).setOrigin(0.5);

    const subioNivel = data.resultado === 'gano' && estado.puntos % PUNTOS_POR_NIVEL === 0;
    if (subioNivel) {
      const t = this.add.text(width / 2, 470, '¡MÁS RÁPIDO!', estiloTexto(36, '#ffe600')).setOrigin(0.5);
      this.tweens.add({ targets: t, angle: { from: -6, to: 6 }, duration: 120, yoyo: true, repeat: -1 });
    }

    // Empezamos a cargar el siguiente desde ya para que no haya espera.
    const entrada = elegirSiguiente(estado.ultimoId);
    estado.ultimoId = entrada.id;
    const carga = entrada.cargar();

    const instruccion = this.add.text(width / 2, height - 200, '', estiloTexto(52)).setOrigin(0.5);

    this.time.delayedCall(subioNivel ? 1400 : 900, async () => {
      const def = (await carga).default;
      if (!this.scene.isActive()) return;
      instruccion.setText(def.instruccion);
      this.tweens.add({ targets: instruccion, scale: { from: 0.3, to: 1 }, duration: 200, ease: 'Back.out' });
      this.time.delayedCall(700, () => this.scene.start('micro', { def }));
    });
  }
}
