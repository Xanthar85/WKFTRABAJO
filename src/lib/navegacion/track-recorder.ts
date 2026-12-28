// src/lib/navegacion/track-recorder.ts
// WKF — Grabador de tracks en vivo durante la navegación.
// Arquitectura de dueño único: NO abre su propio watcher GPS.
// Recibe cada PosicionGPS desde el único watcher de NavegarScreen mediante registrarPosicion().

import type { PosicionGPS } from './gps.ts';
import type { PuntoTrack } from '../../db/tracks-repo.ts';
import { distanciaHaversine } from './bearing.ts';

export type EstadoRecorder = 'idle' | 'recording' | 'paused' | 'stopped';

export interface OpcionesTrackRecorder {
  onPunto?: (punto: PuntoTrack) => void;
  onAutoguardado?: () => void;
  /** Distancia mínima en metros entre puntos consecutivos (por defecto 3m) */
  minDistanciaM?: number;
}

export interface TrackRecorder {
  arrancar: () => void;
  pausar: () => void;
  reanudar: () => void;
  parar: () => void;
  registrarPosicion: (pos: PosicionGPS) => void;
  estado: () => EstadoRecorder;
  estaGrabando: () => boolean;
  obtenerPuntos: () => PuntoTrack[];
}

export function crearTrackRecorder(
  opciones: OpcionesTrackRecorder = {}
): TrackRecorder {
  const { onPunto, onAutoguardado, minDistanciaM = 3 } = opciones;

  let estadoActual: EstadoRecorder = 'idle';
  const puntos: PuntoTrack[] = [];
  let ultimoPunto: PuntoTrack | null = null;
  let contadorPuntos = 0;

  const registrarPosicion = (pos: PosicionGPS) => {
    if (estadoActual !== 'recording') return;

    if (ultimoPunto) {
      const d = distanciaHaversine(
        ultimoPunto.lat,
        ultimoPunto.lon,
        pos.lat,
        pos.lon
      );
      if (d < minDistanciaM) {
        return;
      }
    }

    const nuevoPunto: PuntoTrack = {
      lat: pos.lat,
      lon: pos.lon,
      ts: pos.timestamp || Date.now(),
    };

    ultimoPunto = nuevoPunto;
    puntos.push(nuevoPunto);
    contadorPuntos++;

    onPunto?.(nuevoPunto);

    // Disparar autoguardado periódico cada 10 puntos grabados
    if (contadorPuntos % 10 === 0) {
      onAutoguardado?.();
    }
  };

  return {
    arrancar() {
      if (estadoActual === 'recording') return;
      estadoActual = 'recording';
    },

    pausar() {
      if (estadoActual !== 'recording') return;
      estadoActual = 'paused';
    },

    reanudar() {
      if (estadoActual !== 'paused') return;
      estadoActual = 'recording';
    },

    parar() {
      estadoActual = 'stopped';
    },

    registrarPosicion,

    estado() {
      return estadoActual;
    },

    estaGrabando() {
      return estadoActual === 'recording';
    },

    obtenerPuntos() {
      return [...puntos];
    },
  };
}
