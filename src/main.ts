import Phaser from 'phaser';
import { EscenaMenu } from './core/escenas/EscenaMenu';
import { EscenaTransicion } from './core/escenas/EscenaTransicion';
import { EscenaMicro } from './core/escenas/EscenaMicro';
import { EscenaFin } from './core/escenas/EscenaFin';

// Formato vertical pensado para celular; en PC se escala y centra.
new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'juego',
  backgroundColor: '#f4e04d',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 480,
    height: 800,
  },
  scene: [EscenaMenu, EscenaTransicion, EscenaMicro, EscenaFin],
});
