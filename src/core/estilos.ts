import type Phaser from 'phaser';

const FUENTE = '"Arial Black", Impact, "Helvetica Neue", sans-serif';

export function estiloTexto(
  tamano: number,
  color = '#ffffff',
): Phaser.Types.GameObjects.Text.TextStyle {
  return {
    fontFamily: FUENTE,
    fontSize: `${tamano}px`,
    color,
    stroke: '#000000',
    strokeThickness: Math.max(4, Math.round(tamano / 8)),
    align: 'center',
  };
}

/** Para emojis: sin contorno, solo tamaño. */
export function estiloEmoji(tamano: number): Phaser.Types.GameObjects.Text.TextStyle {
  return { fontSize: `${tamano}px` };
}
