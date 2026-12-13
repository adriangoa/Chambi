import Phaser from 'phaser';
import type { DefinicionMinijuego } from '../../core/tipos';
import { estiloEmoji } from '../../core/estilos';

/**
 * LA CHANCLA DE MAMÁ
 * Mamá lanza chanclas desde arriba. Sobrevive hasta que se acabe el tiempo.
 * Control: toca/arrastra hacia donde quieres moverte, o flechas izquierda/derecha.
 */
const chancla: DefinicionMinijuego = {
  id: 'chancla',
  titulo: 'La chancla de mamá',
  instruccion: '¡ESQUIVA!',
  duracion: 5,
  alAcabarTiempo: 'ganar',

  crear({ escena, dificultad, ancho, alto, perder }) {
    escena.cameras.main.setBackgroundColor('#8fd3ff');
    escena.add.rectangle(0, alto - 70, ancho, 70, 0x6ab04c).setOrigin(0);

    const mama = escena.add.text(ancho / 2, 90, '😡', estiloEmoji(72)).setOrigin(0.5);
    escena.tweens.add({ targets: mama, x: { from: 80, to: ancho - 80 }, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.inOut' });

    const jugador = escena.add.text(ancho / 2, alto - 120, '🧒', estiloEmoji(64)).setOrigin(0.5);
    const velJugador = 650;
    let objetivoX = jugador.x;
    let golpeado = false;

    escena.input.on('pointerdown', (p: Phaser.Input.Pointer) => (objetivoX = p.x));
    escena.input.on('pointermove', (p: Phaser.Input.Pointer) => {
      if (p.isDown) objetivoX = p.x;
    });
    const teclas = escena.input.keyboard?.createCursorKeys();

    type Chancla = { obj: Phaser.GameObjects.Text; vy: number; giro: number };
    const chanclas: Chancla[] = [];

    const lanzar = () => {
      const obj = escena.add.text(mama.x, 120, '🩴', estiloEmoji(48)).setOrigin(0.5);
      // Las chanclas apuntan más o menos hacia donde estás (mamá tiene buena puntería)
      const desvio = Phaser.Math.Between(-140, 140);
      escena.tweens.add({ targets: obj, x: Phaser.Math.Clamp(jugador.x + desvio, 30, ancho - 30), duration: 900 });
      chanclas.push({ obj, vy: 380 + dificultad * 70 + Math.random() * 120, giro: Phaser.Math.FloatBetween(-10, 10) });
    };

    escena.time.addEvent({ delay: Math.max(220, 650 - dificultad * 70), loop: true, callback: lanzar });
    lanzar();

    return {
      actualizar(dt) {
        if (golpeado) return;

        if (teclas?.left.isDown) objetivoX = jugador.x - velJugador * dt * 2;
        if (teclas?.right.isDown) objetivoX = jugador.x + velJugador * dt * 2;

        const paso = Phaser.Math.Clamp(objetivoX - jugador.x, -velJugador * dt, velJugador * dt);
        jugador.x = Phaser.Math.Clamp(jugador.x + paso, 32, ancho - 32);

        for (let i = chanclas.length - 1; i >= 0; i--) {
          const c = chanclas[i];
          c.obj.y += c.vy * dt;
          c.obj.rotation += c.giro * dt;

          if (Phaser.Math.Distance.Between(c.obj.x, c.obj.y, jugador.x, jugador.y) < 48) {
            golpeado = true;
            jugador.setText('😵');
            perder();
            return;
          }
          if (c.obj.y > alto + 50) {
            c.obj.destroy();
            chanclas.splice(i, 1);
          }
        }
      },
    };
  },
};

export default chancla;
