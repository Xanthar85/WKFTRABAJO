// src/screens/Navegacion/PanelDatosNavegacion.tsx
// WKF — Panel de datos de navegación (Fase D + fix WKF1.050).
//
// Comportamiento (Opción A):
//   · La cinta gira con el RUMBO REAL en el centro.
//   · La flecha ▲ verde fija arriba es el RUMBO REAL.
//   · El punto ● azul marca dónde está el RUMBO A SEGUIR respecto
//     al rumbo real (izquierda si el destino queda a babor, derecha
//     si queda a estribor).
//   · Los nombres de la leyenda: ▲ Rumbo real · Rumbo a seguir ●.
// Solo se ha tocado lo necesario para que coincida con esto.

import React from 'react';
import { useAppStore } from '../../state/store.ts';
import {
  OPCIONES_DISTANCIA,
  SUFIJO_DISTANCIA,
  type UnidadDistancia,
} from '../../lib/unidades.ts';

export interface PanelDatosNavegacionProps {
  distanciaM: number | null;
  rumboASeguir: number | null;
  rumboReal: number | null;
  velocidadMs: number | null;
  velocidadTexto?: string | null;
  eta: string | null;
  modoManual?: boolean;
  rumboManual?: number | null;
  lat?: number | null;
  lon?: number | null;
}

type UnidadVelocidad = 'kt' | 'kmh' | 'mph' | 'ms';

const OPCIONES_VELOCIDAD: UnidadVelocidad[] = ['kt', 'kmh', 'mph', 'ms'];

const SUFIJO_VELOCIDAD: Record<UnidadVelocidad, string> = {
  kt: 'kt',
  kmh: 'km/h',
  mph: 'mph',
  ms: 'm/s',
};

function siguienteEnBucle<T>(opciones: readonly T[], actual: T): T {
  const idx = opciones.indexOf(actual);
  if (idx === -1) return opciones[0];
  return opciones[(idx + 1) % opciones.length];
}

function formatearDistancia(
  metros: number | null,
  unidad: UnidadDistancia
): { valor: string; sufijo: string } {
  if (metros == null || !Number.isFinite(metros) || metros < 0) {
    return { valor: '---', sufijo: SUFIJO_DISTANCIA[unidad] };
  }
  if (unidad === 'mi') {
    return { valor: (metros / 1609.344).toFixed(2), sufijo: SUFIJO_DISTANCIA.mi };
  }
  if (unidad === 'nmi') {
    return { valor: (metros / 1852).toFixed(2), sufijo: SUFIJO_DISTANCIA.nmi };
  }
  if (metros < 1000) {
    return { valor: Math.round(metros).toString(), sufijo: 'm' };
  }
  return { valor: (metros / 1000).toFixed(2), sufijo: SUFIJO_DISTANCIA.km };
}

function formatearVelocidad(
  ms: number | null,
  unidad: UnidadVelocidad
): { valor: string; sufijo: string } {
  const sufijo = SUFIJO_VELOCIDAD[unidad];
  if (ms == null || !Number.isFinite(ms) || ms < 0) {
    return { valor: '---', sufijo };
  }
  let valor = ms;
  if (unidad === 'kt') valor = ms * 1.9438444924406;
  else if (unidad === 'kmh') valor = ms * 3.6;
  else if (unidad === 'mph') valor = ms * 2.2369362920544;
  return { valor: valor.toFixed(1), sufijo };
}

const CARDINALES: Array<{ deg: number; label: string; esCardinal: boolean }> = [
  { deg: 0, label: 'N', esCardinal: true },
  { deg: 45, label: 'NE', esCardinal: false },
  { deg: 90, label: 'E', esCardinal: true },
  { deg: 135, label: 'SE', esCardinal: false },
  { deg: 180, label: 'S', esCardinal: true },
  { deg: 225, label: 'SO', esCardinal: false },
  { deg: 270, label: 'O', esCardinal: true },
  { deg: 315, label: 'NO', esCardinal: false },
];

function normalizar360(v: number): number {
  return ((v % 360) + 360) % 360;
}

function diffAngular(a: number, b: number): number {
  return ((b - a + 540) % 360) - 180;
}

export const PanelDatosNavegacion: React.FC<PanelDatosNavegacionProps> = ({
  distanciaM,
  rumboASeguir,
  rumboReal,
  velocidadMs,
  velocidadTexto,
  eta,
  modoManual = false,
  rumboManual = null,
  lat = null,
  lon = null,
}) => {
  const [copiadoCoords, setCopiadoCoords] = React.useState(false);

  const handleCopiarCoords = async () => {
    if (lat == null || lon == null || !Number.isFinite(lat) || !Number.isFinite(lon)) return;
    try {
      const texto = `${lat.toFixed(5)}, ${lon.toFixed(5)}`;
      await navigator.clipboard.writeText(texto);
      setCopiadoCoords(true);
      setTimeout(() => setCopiadoCoords(false), 1500);
    } catch {
      // ignore
    }
  };
  const unidadDistancia = useAppStore((s) => s.ajustes.unidades.distancia);
  const unidadVelocidad = useAppStore((s) => s.ajustes.unidadVelocidad ?? 'kt');
  const setUnidades = useAppStore((s) => s.setUnidades);
  const setUnidadVelocidad = useAppStore((s) => s.setUnidadVelocidad);

  const dist = formatearDistancia(distanciaM, unidadDistancia);
  const vel = formatearVelocidad(velocidadMs, unidadVelocidad);
  const usarTextoVelocidad =
    velocidadMs == null &&
    typeof velocidadTexto === 'string' &&
    velocidadTexto.trim() !== '';

  const rotarUnidadDistancia = () => {
    setUnidades({
      distancia: siguienteEnBucle(OPCIONES_DISTANCIA, unidadDistancia),
    });
  };

  const rotarUnidadVelocidad = () => {
    setUnidadVelocidad(siguienteEnBucle(OPCIONES_VELOCIDAD, unidadVelocidad));
  };

  const tieneASeguir = rumboASeguir != null && Number.isFinite(rumboASeguir);
  const tieneManual = rumboManual != null && Number.isFinite(rumboManual);
  const tieneReal = rumboReal != null && Number.isFinite(rumboReal);

  const rumboASeguirNorm = tieneASeguir
    ? normalizar360(rumboASeguir!)
    : tieneManual
    ? normalizar360(rumboManual!)
    : null;
  const rumboRealNorm = tieneReal ? normalizar360(rumboReal!) : null;

  // La cinta gira con el RUMBO REAL.
  const centroCinta = rumboRealNorm ?? 0;

  // Posición del rumbo a seguir en la cinta (relativa al rumbo real).
  const deltaASeguir =
    rumboASeguirNorm != null && rumboRealNorm != null
      ? diffAngular(rumboRealNorm, rumboASeguirNorm)
      : null;
  const pctASeguir = deltaASeguir != null ? 50 + (deltaASeguir / 180) * 50 : null;

  // Barra: va del centro (rumbo real) al punto azul (rumbo a seguir).
  let colorBarra = 'var(--accent)';
  if (deltaASeguir != null) {
    const abs = Math.abs(deltaASeguir);
    if (abs < 20) colorBarra = 'var(--accent)';
    else if (abs < 60) colorBarra = 'var(--verdict-aceptable)';
    else colorBarra = 'var(--verdict-desaconsejado)';
  }

  const marcasVisibles: Array<{ pct: number; label: string; esCardinal: boolean }> = [];
  const marcasPrecision: number[] = [];

  for (let repet = -1; repet <= 1; repet++) {
    for (const c of CARDINALES) {
      const deg = c.deg + repet * 360;
      const d = diffAngular(centroCinta, deg);
      if (d < -90 || d > 90) continue;
      const pct = ((d + 90) / 180) * 100;
      marcasVisibles.push({ pct, label: c.label, esCardinal: c.esCardinal });
    }
    for (let deg = 0; deg < 360; deg += 15) {
      if (deg % 45 === 0) continue;
      const d = diffAngular(centroCinta, deg + repet * 360);
      if (d < -90 || d > 90) continue;
      marcasPrecision.push(((d + 90) / 180) * 100);
    }
  }

  const barraRectaStyle: React.CSSProperties | null =
    pctASeguir != null && Math.abs(deltaASeguir ?? 0) >= 1
      ? {
          position: 'absolute',
          top: 13,
          left: `${Math.min(50, pctASeguir)}%`,
          width: `${Math.abs(pctASeguir - 50)}%`,
          height: 14,
          backgroundColor: colorBarra,
          borderRadius: 7,
          boxShadow: `0 0 6px ${colorBarra}, 0 0 12px ${colorBarra}`,
          pointerEvents: 'none',
          zIndex: 2,
          boxSizing: 'border-box',
        }
      : null;

  const cardStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    padding: '9px 6px',
    backgroundColor: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    flex: 1,
    minWidth: 0,
  };

  const cardLabelStyle: React.CSSProperties = {
    fontSize: '0.65rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: 'var(--text-dim)',
    textAlign: 'center',
    lineHeight: 1.2,
  };

  const cardValorStyle: React.CSSProperties = {
    fontSize: '1.45rem',
    fontWeight: 800,
    fontFamily: 'var(--font-mono, Fira Code, monospace)',
    color: 'var(--accent)',
    lineHeight: 1.1,
    whiteSpace: 'nowrap',
    display: 'flex',
    alignItems: 'baseline',
    gap: 3,
  };

  const cardUnidadStyle: React.CSSProperties = {
    fontSize: '0.75rem',
    fontWeight: 600,
    color: 'var(--text-dim)',
  };

  const cardButtonStyle: React.CSSProperties = {
    ...cardStyle,
    cursor: 'pointer',
    fontFamily: 'inherit',
    appearance: 'none',
    WebkitTapHighlightColor: 'transparent',
  };

  const sinDatos = rumboASeguirNorm == null && rumboRealNorm == null;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: '100%' }}>
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 80,
            backgroundColor: 'var(--bg)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            overflow: 'hidden',
            boxSizing: 'border-box',
          }}
        >
          {/* FILA 1: cardinales girando con el rumbo real + flecha fija. */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 40,
              borderBottom: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            {marcasPrecision.map((pct, idx) => (
              <div
                key={`prec-${idx}`}
                style={{
                  position: 'absolute',
                  left: `${pct}%`,
                  bottom: 0,
                  width: 1,
                  height: 6,
                  backgroundColor: 'var(--text-dim)',
                  opacity: 0.5,
                  pointerEvents: 'none',
                }}
              />
            ))}

            {marcasVisibles.map((m, idx) => (
              <div
                key={`marca-${idx}`}
                style={{
                  position: 'absolute',
                  left: `${m.pct}%`,
                  bottom: 4,
                  transform: 'translateX(-50%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  pointerEvents: 'none',
                  userSelect: 'none',
                }}
              >
                <div
                  style={{
                    width: m.esCardinal ? 2 : 1,
                    height: 8,
                    backgroundColor: m.esCardinal ? 'var(--text)' : 'var(--text-dim)',
                    opacity: 0.8,
                    marginBottom: 2,
                  }}
                />
                <div
                  style={{
                    fontSize: m.esCardinal ? '0.85rem' : '0.7rem',
                    fontFamily: 'var(--font-mono, Fira Code, monospace)',
                    fontWeight: m.esCardinal ? 800 : 600,
                    color: '#FFFFFF',
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {m.label}
                </div>
              </div>
            ))}

            {/* Flecha verde fija = RUMBO REAL. */}
            {rumboRealNorm != null && (
              <div
                title={`Rumbo real: ${Math.round(rumboRealNorm)}°`}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: 2,
                  transform: 'translateX(-50%)',
                  color: 'var(--accent)',
                  fontSize: '1.1rem',
                  lineHeight: 1,
                  filter: 'drop-shadow(0 0 5px var(--accent))',
                  pointerEvents: 'none',
                  userSelect: 'none',
                  zIndex: 10,
                }}
              >
                ▲
              </div>
            )}
          </div>

          {/* FILA 2: barra + punto azul = RUMBO A SEGUIR. */}
          <div style={{ position: 'absolute', top: 40, left: 0, right: 0, height: 40 }}>
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 19,
                height: 1,
                backgroundColor: 'var(--border)',
                opacity: 0.4,
                pointerEvents: 'none',
              }}
            />

            {barraRectaStyle && <div style={barraRectaStyle} />}

            {pctASeguir != null && (
              <div
                title={`Rumbo a seguir: ${Math.round(rumboASeguirNorm!)}°`}
                style={{
                  position: 'absolute',
                  left: `${pctASeguir}%`,
                  top: 13,
                  transform: 'translateX(-50%)',
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-2)',
                  border: '2px solid var(--bg)',
                  boxShadow: '0 0 6px var(--accent-2), 0 0 12px var(--accent-2)',
                  pointerEvents: 'none',
                  userSelect: 'none',
                  zIndex: 5,
                  boxSizing: 'border-box',
                }}
              />
            )}
          </div>

          {sinDatos && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-dim)',
                fontSize: '1rem',
                fontWeight: 700,
                pointerEvents: 'none',
                userSelect: 'none',
              }}
            >
              —
            </div>
          )}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.85rem',
            fontFamily: 'var(--font-mono, Fira Code, monospace)',
            color: 'var(--text)',
            padding: '0 4px',
            lineHeight: 1.2,
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span
              style={{
                color: 'var(--accent)',
                fontSize: '0.85rem',
                filter: 'drop-shadow(0 0 3px var(--accent))',
                lineHeight: 1,
              }}
            >
              ▲
            </span>
            <span style={{ color: 'var(--text-dim)', fontSize: '0.78rem' }}>
              Rumbo real
            </span>
            <span style={{ fontWeight: 700 }}>
              {rumboRealNorm != null ? `${Math.round(rumboRealNorm)}°` : '—'}
            </span>
          </span>

          <button
            type="button"
            onClick={() => void handleCopiarCoords()}
            disabled={lat == null || lon == null}
            title={copiadoCoords ? '¡Coordenadas copiadas!' : 'Copiar coordenadas actuales'}
            style={{
              background: 'none',
              border: 'none',
              cursor: lat != null && lon != null ? 'pointer' : 'default',
              padding: '2px 6px',
              fontFamily: 'var(--font-mono, Fira Code, monospace)',
              fontSize: '0.8rem',
              fontWeight: 700,
              color: copiadoCoords ? '#FFFFFF' : 'var(--accent)',
              backgroundColor: copiadoCoords ? 'var(--accent)' : 'transparent',
              borderRadius: 4,
              transition: 'all 0.2s ease',
              textShadow: copiadoCoords ? 'none' : '0 0 5px rgba(0,229,106,0.3)',
            }}
          >
            {lat != null && lon != null ? (copiadoCoords ? '¡Copiado!' : `${lat.toFixed(5)}, ${lon.toFixed(5)}`) : '—'}
          </button>

          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontWeight: 700 }}>
              {rumboASeguirNorm != null ? `${Math.round(rumboASeguirNorm)}°` : '—'}
            </span>
            <span style={{ color: 'var(--text-dim)', fontSize: '0.78rem' }}>
              Rumbo a seguir
            </span>
            <span
              style={{
                color: 'var(--accent-2)',
                fontSize: '0.85rem',
                filter: 'drop-shadow(0 0 3px var(--accent-2))',
                lineHeight: 1,
              }}
            >
              ●
            </span>
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 6, width: '100%' }}>
        <button
          type="button"
          onClick={rotarUnidadDistancia}
          title={`Cambiar unidad de distancia (${SUFIJO_DISTANCIA[unidadDistancia]})`}
          aria-label={`Cambiar unidad de distancia, actual ${SUFIJO_DISTANCIA[unidadDistancia]}`}
          style={cardButtonStyle}
        >
          <span style={cardLabelStyle}>Distancia ↻</span>
          <div style={cardValorStyle}>
            <span>{dist.valor}</span>
            {dist.sufijo && <span style={cardUnidadStyle}>{dist.sufijo}</span>}
          </div>
        </button>

        <button
          type="button"
          onClick={rotarUnidadVelocidad}
          title={`Cambiar unidad de velocidad (${SUFIJO_VELOCIDAD[unidadVelocidad]})`}
          aria-label={`Cambiar unidad de velocidad, actual ${SUFIJO_VELOCIDAD[unidadVelocidad]}`}
          style={cardButtonStyle}
        >
          <span style={cardLabelStyle}>Velocidad ↻</span>
          <div style={{ ...cardValorStyle, color: 'var(--text)' }}>
            {usarTextoVelocidad ? (
              <span>{velocidadTexto}</span>
            ) : (
              <>
                <span>{vel.valor}</span>
                {vel.sufijo && <span style={cardUnidadStyle}>{vel.sufijo}</span>}
              </>
            )}
          </div>
        </button>

        <div style={cardStyle}>
          <span style={cardLabelStyle}>ETA</span>
          <div style={{ ...cardValorStyle, color: 'var(--text)' }}>
            <span>{modoManual ? '---' : eta ?? '---'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PanelDatosNavegacion;
// src/screens/Navegacion/PanelDatosNavegacion.tsx