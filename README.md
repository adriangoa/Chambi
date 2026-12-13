# Chambeando 🌮🩴🚌

Minijuegos absurdos de pocos segundos, inspirados en Work Time Fun / WarioWare, con sabor latinoamericano. Hecho con Phaser 3 + TypeScript + Vite.

## Correrlo

```bash
npm install
npm run dev
```

Abre la URL que muestra la terminal. Gracias a `--host` también puedes abrirlo desde tu celular si está en la misma red.

Para publicar: `npm run build` genera la carpeta `dist/`, que puedes subir a itch.io, Netlify o GitHub Pages.

## Cómo está organizado

```
src/
  main.ts              → configura Phaser
  registro.ts          → LISTA DE MINIJUEGOS ACTIVOS
  core/
    tipos.ts           → el contrato que cumple cada minijuego
    estado.ts          → vidas, puntos, dificultad, récord
    estilos.ts         → estilos de texto compartidos
    escenas/
      EscenaMenu.ts
      EscenaTransicion.ts  → marcador entre juegos + carga el siguiente
      EscenaMicro.ts       → hospeda el minijuego, lleva el tiempo
      EscenaFin.ts
  minijuegos/
    chancla/           → esquiva las chanclas de mamá
    salsa/             → échale salsa al taco, pero poquita
```

## Agregar un minijuego nuevo

1. Copia la carpeta `src/minijuegos/chancla` con otro nombre, por ejemplo `pesero`.
2. Cambia `id`, `titulo`, `instruccion`, `duracion` y `alAcabarTiempo`.
3. Escribe tu lógica en `crear()` y, si la necesitas, en `actualizar(dt)`.
4. Llama `ganar()` o `perder()` cuando toque.
5. Añade una línea en `src/registro.ts`:

```ts
{ id: 'pesero', cargar: () => import('./minijuegos/pesero') },
```

Reglas:

- `alAcabarTiempo: 'ganar'` → juegos de aguantar (esquivar, sobrevivir).
- `alAcabarTiempo: 'perder'` → juegos de lograr algo antes de que acabe el tiempo.
- Usa `dificultad` (empieza en 1 y sube cada 5 puntos) para acelerar las cosas.
- Un solo gesto por minijuego (tocar, mantener o arrastrar) para que funcione bien en celular.
- Lo que dibujas con `escena.add...` y los timers de `escena.time` se limpian solos. Los listeners que pongas en teclas con `addKey` tienes que quitarlos tú (mira `salsa`).

## Ideas pendientes

- 🚌 Súbete al pesero/micro/colectivo sin que se detenga
- 🐕 Pásale al perro callejero sin que te ladre
- 📺 Pégale a la tele para que agarre señal
- 🧓 Contesta "¿y la novia?" en la cena familiar
- 🌽 Desgrana el elote antes de que pase el camión
- 💡 Mueve la antena / el cable hasta que llegue el Wi-Fi
- 🛒 Llega a la caja del súper antes que la señora
