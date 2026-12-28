// src/components/AsistentePermisosGPS.tsx
// WKF — Asistente interactivo de permisos GPS y optimización de batería (Android nativo).

import React, { useCallback, useEffect, useState } from 'react';
import {
  esAndroidNativo,
  esFabricanteRestriccionesBateria,
  obtenerEstadoPermisosNativos,
  solicitarUbicacionYNotificaciones,
  solicitarNotificacionesNativas,
  solicitarUbicacionSegundoPlano,
  solicitarExencionBateria,
  abrirAjustesUbicacionSistema,
  abrirAjustesApp,
  abrirAjustesBateriaFabricante,
  escucharCambioEstadoApp,
  type EstadoPermisosNativos,
} from '../lib/navegacion/permisos-nativos.ts';

interface FilaPermisoProps {
  titulo: string;
  descripcion: string;
  activo: boolean;
  deshabilitado?: boolean;
  etiquetaBoton: string;
  etiquetaActivo?: string;
  onAccion: () => void;
}

const FilaPermiso: React.FC<FilaPermisoProps> = ({
  titulo,
  descripcion,
  activo,
  deshabilitado = false,
  etiquetaBoton,
  etiquetaActivo = 'Activo',
  onAccion,
}) => (
  <div
    style={{
      padding: '10px 12px',
      borderRadius: 8,
      border: `1px solid ${activo ? 'rgba(0, 229, 106, 0.35)' : 'var(--border)'}`,
      backgroundColor: activo ? 'rgba(0, 229, 106, 0.06)' : 'var(--bg)',
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
      <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>
        {activo ? '🟢 ' : '🟠 '}
        {titulo}
      </span>
      <span
        style={{
          fontSize: '0.7rem',
          fontWeight: 700,
          padding: '2px 7px',
          borderRadius: 999,
          backgroundColor: activo ? 'rgba(0, 229, 106, 0.16)' : 'rgba(245, 158, 11, 0.18)',
          color: activo ? 'var(--accent)' : '#f59e0b',
          whiteSpace: 'nowrap',
        }}
      >
        {activo ? etiquetaActivo : 'Pendiente'}
      </span>
    </div>
    <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', lineHeight: 1.38 }}>
      {descripcion}
    </div>
    {!activo && (
      <button
        type="button"
        disabled={deshabilitado}
        onClick={onAccion}
        style={{
          marginTop: 2,
          width: '100%',
          padding: '8px 10px',
          borderRadius: 7,
          border: '1px solid var(--accent)',
          backgroundColor: deshabilitado ? 'transparent' : 'rgba(0, 229, 106, 0.12)',
          color: deshabilitado ? 'var(--text-dim)' : 'var(--accent)',
          fontSize: '0.78rem',
          fontWeight: 600,
          cursor: deshabilitado ? 'not-allowed' : 'pointer',
          opacity: deshabilitado ? 0.55 : 1,
        }}
      >
        {etiquetaBoton}
      </button>
    )}
  </div>
);

function formatearFabricante(m: string): string {
  if (!m) return 'tu dispositivo';
  return m.charAt(0).toUpperCase() + m.slice(1);
}

export const AsistentePermisosGPS: React.FC = () => {
  const nativo = esAndroidNativo();
  const [estado, setEstado] = useState<EstadoPermisosNativos | null>(null);
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState<string | null>(null);

  const refrescar = useCallback(async () => {
    if (!nativo) return;
    setCargando(true);
    const res = await obtenerEstadoPermisosNativos();
    setEstado(res);
    setCargando(false);
  }, [nativo]);

  useEffect(() => {
    if (!nativo) return;
    void refrescar();
    const dejar = escucharCambioEstadoApp((isActive) => {
      if (isActive) {
        void refrescar();
      }
    });
    return dejar;
  }, [nativo, refrescar]);

  if (!nativo) {
    return (
      <div
        style={{
          marginTop: 16,
          paddingTop: 14,
          borderTop: '1px solid var(--border)',
        }}
      >
        <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 4 }}>
          Optimizador de Batería y GPS
        </div>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.4, margin: 0 }}>
          En versión web/PWA permite el acceso a la ubicación en el navegador y mantén la pantalla encendida durante la grabación. Los accesos directos a los ajustes nativos del teléfono están disponibles en la app Android (APK).
        </p>
      </div>
    );
  }

  const pasosCriticos = estado
    ? [
        estado.locationEnabled,
        estado.fineLocation,
        estado.backgroundLocation,
        estado.notifications,
        estado.ignoringBatteryOptimizations,
      ]
    : [];
  const completados = pasosCriticos.filter(Boolean).length;
  const total = pasosCriticos.length || 5;
  const todoOk = estado !== null && completados === total;
  const esOem = estado ? esFabricanteRestriccionesBateria(estado.manufacturer) : false;

  const ejecutar = async (fn: () => Promise<unknown>, nota?: string) => {
    setMensaje(null);
    await fn();
    if (nota) setMensaje(nota);
    await refrescar();
  };

  return (
    <div
      style={{
        marginTop: 16,
        paddingTop: 14,
        borderTop: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text)' }}>
          Optimizador de Batería y GPS
        </div>
        {estado && (
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              color: todoOk ? 'var(--accent)' : '#f59e0b',
            }}
          >
            {todoOk ? `Listo (${completados}/${total})` : `${completados}/${total} activos`}
          </span>
        )}
      </div>

      <p style={{ fontSize: '0.74rem', color: 'var(--text-muted)', lineHeight: 1.4, margin: 0 }}>
        Completa estos pasos para que WKF grabe tracks fluidos aunque apagues la pantalla, recibas llamadas o cambies de aplicación.
      </p>

      {estado && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <FilaPermiso
            titulo="1. GPS del dispositivo activado"
            descripcion="La ubicación global del teléfono debe estar encendida."
            activo={estado.locationEnabled}
            etiquetaBoton="Abrir ubicación del sistema"
            onAccion={() =>
              void ejecutar(
                abrirAjustesUbicacionSistema,
                'Activa la ubicación y vuelve a WKF.'
              )
            }
          />

          <FilaPermiso
            titulo="2. Ubicación precisa en primer plano"
            descripcion="Permite leer la señal GPS exacta de tu posición."
            activo={estado.fineLocation}
            etiquetaBoton="Activar ubicación precisa"
            onAccion={() =>
              void ejecutar(async () => {
                const r = await solicitarUbicacionYNotificaciones();
                if (r && !r.fineLocation) {
                  setMensaje('Si el sistema no muestra el diálogo, abre "Ajustes de la app" abajo y concede Ubicación precisa.');
                }
              })
            }
          />

          <FilaPermiso
            titulo='3. Ubicación "Permitir todo el tiempo"'
            descripcion={
              estado.fineLocation
                ? 'En Android 11+, el sistema abrirá la pantalla de permisos: selecciona "Permitir todo el tiempo".'
                : 'Primero activa el paso 2 (Ubicación precisa).'
            }
            activo={estado.backgroundLocation}
            deshabilitado={!estado.fineLocation}
            etiquetaBoton="Abrir permiso de segundo plano"
            onAccion={() =>
              void ejecutar(async () => {
                const r = await solicitarUbicacionSegundoPlano();
                if (r && !r.backgroundLocation) {
                  setMensaje('En la pantalla de Ubicación de Android elige "Permitir todo el tiempo" y vuelve a WKF.');
                }
              })
            }
          />

          <FilaPermiso
            titulo="4. Notificaciones de servicio activo"
            descripcion="Android 13+ exige una notificación fija ('Grabando track') para no cortar el GPS en segundo plano."
            activo={estado.notifications}
            etiquetaBoton="Permitir notificaciones"
            onAccion={() =>
              void ejecutar(async () => {
                const r = await solicitarNotificacionesNativas();
                if (r && !r.notifications) {
                  setMensaje('Si se denegó antes, actívalo manualmente desde "Ajustes de la app".');
                }
              })
            }
          />

          <FilaPermiso
            titulo='5. Batería "Sin restricciones"'
            descripcion="Evita que Android congele WKF en modo Doze durante salidas largas."
            activo={estado.ignoringBatteryOptimizations}
            etiquetaBoton="Desactivar ahorro de batería"
            onAccion={() =>
              void ejecutar(
                solicitarExencionBateria,
                'Selecciona "Permitir" o "Sin restricciones" y vuelve a WKF.'
              )
            }
          />

          {esOem && (
            <div
              style={{
                padding: '10px 12px',
                borderRadius: 8,
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg)',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text)' }}>
                Ajuste adicional ({formatearFabricante(estado.manufacturer)})
              </div>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', lineHeight: 1.38 }}>
                Este fabricante suele cerrar apps en segundo plano. Activa el inicio automático o excluye a WKF del ahorro agresivo.
              </div>
              <button
                type="button"
                onClick={() =>
                  void ejecutar(
                    abrirAjustesBateriaFabricante,
                    `Revisa el inicio automático o ahorro de batería en ${formatearFabricante(estado.manufacturer)}.`
                  )
                }
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 7,
                  border: '1px solid var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--text)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Abrir ajustes de {formatearFabricante(estado.manufacturer)}
              </button>
            </div>
          )}
        </div>
      )}

      {mensaje && (
        <div
          style={{
            fontSize: '0.73rem',
            color: 'var(--text)',
            backgroundColor: 'rgba(245, 158, 11, 0.12)',
            border: '1px solid rgba(245, 158, 11, 0.35)',
            borderRadius: 7,
            padding: '7px 10px',
            lineHeight: 1.35,
          }}
        >
          {mensaje}
        </div>
      )}

      <div style={{ display: 'flex', gap: 8 }}>
        <button
          type="button"
          onClick={() => void refrescar()}
          disabled={cargando}
          style={{
            flex: 1,
            padding: '8px 10px',
            borderRadius: 7,
            border: '1px solid var(--border)',
            backgroundColor: 'var(--bg)',
            color: 'var(--text)',
            fontSize: '0.76rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          {cargando ? 'Comprobando…' : 'Reverificar'}
        </button>
        <button
          type="button"
          onClick={() => void abrirAjustesApp()}
          style={{
            flex: 1,
            padding: '8px 10px',
            borderRadius: 7,
            border: '1px solid var(--border)',
            backgroundColor: 'var(--bg)',
            color: 'var(--text)',
            fontSize: '0.76rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Ajustes de la app
        </button>
      </div>
    </div>
  );
};
