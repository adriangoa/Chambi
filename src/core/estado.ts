export const VIDAS_INICIALES = 4;
export const PUNTOS_POR_NIVEL = 5;

class EstadoPartida {
  vidas = VIDAS_INICIALES;
  puntos = 0;
  ultimoId = '';

  get dificultad(): number {
    return 1 + Math.floor(this.puntos / PUNTOS_POR_NIVEL);
  }

  reiniciar(): void {
    this.vidas = VIDAS_INICIALES;
    this.puntos = 0;
    this.ultimoId = '';
  }
}

export const estado = new EstadoPartida();

const CLAVE_RECORD = 'chambeando-record';

export function leerRecord(): number {
  try {
    return Number(localStorage.getItem(CLAVE_RECORD)) || 0;
  } catch {
    return 0;
  }
}

export function guardarRecord(puntos: number): void {
  try {
    if (puntos > leerRecord()) localStorage.setItem(CLAVE_RECORD, String(puntos));
  } catch {
    /* sin almacenamiento disponible, no pasa nada */
  }
}
