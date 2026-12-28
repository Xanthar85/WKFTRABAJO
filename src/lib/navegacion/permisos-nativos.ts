// src/lib/navegacion/permisos-nativos.ts
// WKF — Wrapper tipado del plugin nativo Android WkfPermissions + lifecycle appStateChange.

import { Capacitor, registerPlugin, type PluginListenerHandle } from '@capacitor/core';

export interface EstadoPermisosNativos {
  fineLocation: boolean;
  backgroundLocation: boolean;
  notifications: boolean;
  ignoringBatteryOptimizations: boolean;
  locationEnabled: boolean;
  manufacturer: string;
  model: string;
  sdkInt: number;
}

export interface ResultadoAccionPermiso extends EstadoPermisosNativos {
  openedSettings?: boolean;
  needsFineLocation?: boolean;
}

interface WkfPermissionsPluginInterface {
  getStatus: () => Promise<EstadoPermisosNativos>;
  requestFineAndNotifications: () => Promise<EstadoPermisosNativos>;
  requestNotifications: () => Promise<EstadoPermisosNativos>;
  requestBackgroundLocation: () => Promise<ResultadoAccionPermiso>;
  requestIgnoreBatteryOptimization: () => Promise<ResultadoAccionPermiso>;
  openLocationSystemSettings: () => Promise<{ opened: boolean }>;
  openAppSettings: () => Promise<{ opened: boolean }>;
  openOemBatterySettings: () => Promise<{ openedOem: boolean; manufacturer: string }>;
  addListener: (
    eventName: 'appStateChange',
    listenerFunc: (state: { isActive: boolean }) => void
  ) => Promise<PluginListenerHandle>;
}

const WkfPermissions = registerPlugin<WkfPermissionsPluginInterface>('WkfPermissions');

const FABRICANTES_AGRESIVOS = [
  'xiaomi',
  'redmi',
  'poco',
  'huawei',
  'honor',
  'samsung',
  'oppo',
  'realme',
  'oneplus',
  'vivo',
];

export function esAndroidNativo(): boolean {
  return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
}

export function esFabricanteRestriccionesBateria(manufacturer: string): boolean {
  const m = manufacturer.trim().toLowerCase();
  return FABRICANTES_AGRESIVOS.some((f) => m.includes(f));
}

export function faltanPermisosCriticos(estado: EstadoPermisosNativos | null): boolean {
  if (!estado) return false;
  return (
    !estado.locationEnabled ||
    !estado.fineLocation ||
    !estado.backgroundLocation ||
    !estado.notifications ||
    !estado.ignoringBatteryOptimizations
  );
}

export async function obtenerEstadoPermisosNativos(): Promise<EstadoPermisosNativos | null> {
  if (!esAndroidNativo()) return null;
  try {
    return await WkfPermissions.getStatus();
  } catch {
    return null;
  }
}

export async function solicitarUbicacionYNotificaciones(): Promise<EstadoPermisosNativos | null> {
  if (!esAndroidNativo()) return null;
  try {
    return await WkfPermissions.requestFineAndNotifications();
  } catch {
    return null;
  }
}

export async function solicitarNotificacionesNativas(): Promise<EstadoPermisosNativos | null> {
  if (!esAndroidNativo()) return null;
  try {
    return await WkfPermissions.requestNotifications();
  } catch {
    return null;
  }
}

export async function solicitarUbicacionSegundoPlano(): Promise<ResultadoAccionPermiso | null> {
  if (!esAndroidNativo()) return null;
  try {
    return await WkfPermissions.requestBackgroundLocation();
  } catch {
    return null;
  }
}

export async function solicitarExencionBateria(): Promise<ResultadoAccionPermiso | null> {
  if (!esAndroidNativo()) return null;
  try {
    return await WkfPermissions.requestIgnoreBatteryOptimization();
  } catch {
    return null;
  }
}

export async function abrirAjustesUbicacionSistema(): Promise<void> {
  if (!esAndroidNativo()) return;
  try {
    await WkfPermissions.openLocationSystemSettings();
  } catch {
    // Silencioso si el dispositivo no soporta el intent
  }
}

export async function abrirAjustesApp(): Promise<void> {
  if (!esAndroidNativo()) return;
  try {
    await WkfPermissions.openAppSettings();
  } catch {
    // Silencioso si el dispositivo no soporta el intent
  }
}

export async function abrirAjustesBateriaFabricante(): Promise<{
  openedOem: boolean;
  manufacturer: string;
} | null> {
  if (!esAndroidNativo()) return null;
  try {
    return await WkfPermissions.openOemBatterySettings();
  } catch {
    return null;
  }
}

/**
 * Escucha cuándo la app vuelve a primer plano o pasa a segundo plano.
 * En Android nativo combina el evento nativo `appStateChange` de WkfPermissions
 * con `document.visibilitychange` (deduplicando transiciones repetidas).
 */
export function escucharCambioEstadoApp(
  callback: (isActive: boolean) => void
): () => void {
  let ultimoEstado: boolean | null =
    typeof document !== 'undefined' ? document.visibilityState === 'visible' : null;
  let desmontado = false;
  let nativeHandle: PluginListenerHandle | null = null;

  const emitir = (activo: boolean) => {
    if (desmontado) return;
    if (ultimoEstado === activo) return;
    ultimoEstado = activo;
    callback(activo);
  };

  const onVisibility = () => {
    emitir(document.visibilityState === 'visible');
  };

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', onVisibility);
  }

  if (esAndroidNativo()) {
    void WkfPermissions.addListener('appStateChange', ({ isActive }) => {
      emitir(isActive);
    })
      .then((handle) => {
        if (desmontado) {
          void handle.remove();
        } else {
          nativeHandle = handle;
        }
      })
      .catch(() => {
        // Fallback silencioso a visibilitychange
      });
  }

  return () => {
    desmontado = true;
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', onVisibility);
    }
    if (nativeHandle) {
      void nativeHandle.remove();
      nativeHandle = null;
    }
  };
}
