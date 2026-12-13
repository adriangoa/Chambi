import type { DefinicionMinijuego } from './core/tipos';

/**
 * Lista de minijuegos activos.
 * Para agregar uno nuevo: crea su carpeta en src/minijuegos/ y añade una línea aquí.
 * Cada uno se carga solo cuando le toca (import dinámico), así el juego no pesa aunque haya cientos.
 */
export interface EntradaRegistro {
  id: string;
  cargar: () => Promise<{ default: DefinicionMinijuego }>;
}

export const registro: EntradaRegistro[] = [
  { id: 'chancla', cargar: () => import('./minijuegos/chancla') },
  { id: 'salsa', cargar: () => import('./minijuegos/salsa') },
];

/** Elige uno al azar, evitando repetir el anterior si hay más de uno. */
export function elegirSiguiente(ultimoId: string): EntradaRegistro {
  const opciones = registro.length > 1 ? registro.filter((e) => e.id !== ultimoId) : registro;
  return opciones[Math.floor(Math.random() * opciones.length)];
}
