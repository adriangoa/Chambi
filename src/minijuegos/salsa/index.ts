import Phaser from 'phaser';
import type { DefinicionMinijuego } from '../../core/tipos';
import { estiloEmoji, estiloTexto } from '../../core/estilos';

/**
 * ÉCHALE SALSA (PERO POQUITA)
 * Mantén presionado para echarle salsa al taco y suelta justo en la zona verde.
 * Si te pasas, te enchilas. Si te quedas corto o no sueltas a tiempo, pierdes.
 * Control: mantener presionado la pantalla o la barra espaciadora.
 */
const salsa: DefinicionMinijuego = {
  id: 'salsa',
  titulo: 'Échale salsa',
  instruccion: '¡NI MÁS\nNI MENOS!',
  duracion: 5,
  alAcabarTiempo: 'perder',

  crear({ escena, dificultad, ancho, alto, ganar, perder }) {
    escena.cameras.main.setBackgroundColor('#ffb347');

    const taco = escena.add.text(ancho / 2 - 50, alto / 2 + 120, '🌮', estiloEmoji(140)).setOrigin(0.5);
    const botella = escena.add.text(ancho / 2 - 50, alto / 2 - 150, '🌶️', estiloEmoji(90)).setOrigin(0.5);
    escena.add.text(ancho / 2 - 50, alto - 90, 'Mantén presionado', estiloTexto(26)).setOrigin(0.5);

    // Medidor de picor
    const medX = ancho - 60;
    const medAlto = 420;
    const medBase = alto / 2 + 210;
    const medTope = medBase - medAlto;
    escena.add.rectangle(medX, medBase, 50, medAlto, 0x000000, 0.4).setOrigin(0.5, 1);

    // Zona objetivo: más chica y en posición aleatoria según dificultad
    const tamZona = Math.max(0.08, 0.24 - dificultad * 0.025);
    const zonaMin = Phaser.Math.FloatBetween(0.3, 0.85 - tamZona);
    const zonaMax = zonaMin + tamZona;
    escena.add
      .rectangle(medX, medBase - zonaMin * medAlto, 64, tamZona * medAlto, 0x4cff4c, 0.55)
      .setOrigin(0.5, 1)
      .setStrokeStyle(3, 0x000000);

    const relleno = escena.add.rectangle(medX, medBase, 40, medAlto, 0xd62828).setOrigin(0.5, 1);
    relleno.scaleY = 0;
    escena.add.text(medX, medTope - 30, '🔥', estiloEmoji(36)).setOrigin(0.5);

    const velocidad = 0.3 + dificultad * 0.07; // fracción del medidor por segundo
    let nivel = 0;
    let echando = false;
    let terminado = false;
    let goteo = 0;

    const empezar = () => {
      if (terminado) return;
      echando = true;
      botella.setAngle(160);
    };

    const soltar = () => {
      if (!echando || terminado) return;
      echando = false;
      botella.setAngle(0);
      if (nivel < 0.02) return; // fue un toque accidental, no cuenta
      terminado = true;
      if (nivel >= zonaMin && nivel <= zonaMax) {
        taco.setText('😋');
        ganar();
      } else {
        taco.setText('😐');
        perder();
      }
    };

    escena.input.on('pointerdown', empezar);
    escena.input.on('pointerup', soltar);
    const espacio = escena.input.keyboard?.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    espacio?.on('down', empezar);
    espacio?.on('up', soltar);
    // Las teclas sobreviven entre partidas; quitamos sus listeners al salir.
    escena.events.once('shutdown', () => espacio?.removeAllListeners());

    return {
      actualizar(dt) {
        if (!echando || terminado) return;

        nivel += velocidad * dt;
        relleno.scaleY = Math.min(1, nivel);

        // Gotitas de salsa cayendo al taco
        goteo -= dt;
        if (goteo <= 0) {
          goteo = 0.05;
          const gota = escena.add.circle(botella.x + Phaser.Math.Between(-10, 10), botella.y + 40, 7, 0xd62828);
          escena.tweens.add({ targets: gota, y: taco.y - 30, duration: 250, onComplete: () => gota.destroy() });
        }

        if (nivel >= 1) {
          terminado = true;
          echando = false;
          taco.setText('🥵');
          perder();
        }
      },
    };
  },
};

export default salsa;
