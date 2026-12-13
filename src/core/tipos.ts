import type Phaser from 'phaser';

/**
 * Lo que el juego principal le da a cada minijuego al arrancar.
 */
export interface ContextoMicro {
  escena: Phaser.Scene;
  /** Empieza en 1 y sube cada 5 puntos. Úsalo para hacer todo más rápido o difícil. */
  dificultad: number;
  ancho: number;
  alto: number;
  /** Llama esto cuando el jugador gane. Solo cuenta la primera llamada. */
  ganar(): void;
  /** Llama esto cuando el jugador pierda. Solo cuenta la primera llamada. */
  perder(): void;
}

/**
 * Lo que devuelve un minijuego al crearse (todo opcional).
 */
export interface InstanciaMinijuego {
  /** Se llama cada frame mientras el minijuego sigue en juego. dt en segundos. */
  actualizar?(dt: number): void;
}

/**
 * El contrato que cumple cada minijuego. Un archivo = un minijuego.
 */
export interface DefinicionMinijuego {
  id: string;
  titulo: string;
  /** Texto corto que aparece antes de jugar: "¡ESQUIVA!" */
  instruccion: string;
  /** Duración base en segundos (se acorta con la dificultad). */
  duracion: number;
  /** Qué pasa si se acaba el tiempo: sobrevivir = 'ganar', no lograrlo a tiempo = 'perder'. */
  alAcabarTiempo: 'ganar' | 'perder';
  /** Dibuja todo y registra controles. Los objetos y timers se limpian solos al salir. */
  crear(ctx: ContextoMicro): InstanciaMinijuego;
}

export type Resultado = 'gano' | 'perdio';
