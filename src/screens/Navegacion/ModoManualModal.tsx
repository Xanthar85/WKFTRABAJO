// src/screens/Navegacion/ModoManualModal.tsx
// WKF — Modal de modo manual con detección automática de coordenadas o rumbo (F7).

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { parsearCoords } from '../../lib/coords';

export interface DatosModoManual {
  tipo: 'rumbo' | 'coordenada';
  rumboGrados?: number;
  proaCardinal?: string;
  coords?: { lat: number; lon: number };
  nombreWaypoint?: string;
}

export interface ModoManualModalProps {
  rumboInicial?: number;
  proaInicial?: string;
  pedirProa?: boolean;
  onAplicar: (datos: DatosModoManual) => void;
  onGuardarCoords?: (coords: { lat: number; lon: number }, nombre: string) => void;
  onCancelar: () => void;
}

const CARDINALES = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];

export const ModoManualModal: React.FC<ModoManualModalProps> = ({
  rumboInicial = 0,
  proaInicial = 'N',
  pedirProa = true,
  onAplicar,
  onGuardarCoords,
  onCancelar,
}) => {
  const { t } = useTranslation();
  const [textoEntrada, setTextoEntrada] = useState<string>(
    rumboInicial !== undefined ? String(rumboInicial) : ''
  );
  const [proa, setProa] = useState<string>(proaInicial);
  const [nombreWaypoint, setNombreWaypoint] = useState<string>('Waypoint manual');

  // Detección automática en tiempo real
  const analizarEntrada = (val: string) => {
    const limpio = val.trim();
    if (!limpio) return { tipo: 'vacio' as const };

    // 1. ¿Es coordenada? (contiene comas, punto y coma, múltiples números con espacios/letras cardinales)
    if (/[,;]|\s+[\d\-]|([NSEOWnseow°'′"″])/.test(limpio)) {
      const coords = parsearCoords(limpio);
      if (coords && coords.lat >= -90 && coords.lat <= 90 && coords.lon >= -180 && coords.lon <= 180) {
        return { tipo: 'coordenada' as const, coords };
      }
    }

    // 2. ¿Es rumbo numérico simple (0-360)?
    const num = parseFloat(limpio.replace(/[°º]/g, ''));
    if (!isNaN(num)) {
      return { tipo: 'rumbo' as const, valor: Math.max(0, Math.min(360, num)) };
    }

    return { tipo: 'invalido' as const };
  };

  const resultado = analizarEntrada(textoEntrada);

  const aplicarRumbo = () => {
    if (resultado.tipo === 'rumbo') {
      onAplicar({
        tipo: 'rumbo',
        rumboGrados: resultado.valor,
        proaCardinal: proa,
      });
    } else if (resultado.tipo === 'coordenada') {
      onAplicar({
        tipo: 'coordenada',
        coords: resultado.coords,
        nombreWaypoint,
      });
    }
  };

  const guardarCoordenada = () => {
    if (resultado.tipo === 'coordenada' && onGuardarCoords) {
      onGuardarCoords(resultado.coords, nombreWaypoint || 'Waypoint manual');
      onAplicar({
        tipo: 'coordenada',
        coords: resultado.coords,
        nombreWaypoint,
      });
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px 12px',
    backgroundColor: 'var(--bg)',
    border: '1px solid var(--border)',
    borderRadius: 6,
    color: 'var(--text)',
    fontSize: '1rem',
    fontFamily: 'var(--font-mono, Fira Code, monospace)',
    boxSizing: 'border-box',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '0.8rem',
    fontWeight: 600,
    color: 'var(--text-muted)',
    marginBottom: 6,
    marginTop: 14,
  };

  return (
    <div
      onClick={onCancelar}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.75)',
        zIndex: 4000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--accent-2)',
          borderRadius: 12,
          padding: 20,
          maxWidth: 420,
          width: '100%',
          boxShadow: '0 12px 40px rgba(0,0,0,0.6)',
        }}
      >
        <h3
          style={{
            margin: '0 0 4px 0',
            fontSize: '1.05rem',
            fontWeight: 700,
            color: 'var(--accent-2)',
          }}
        >
          {t('navegacion.manual.titulo', { defaultValue: 'Modo manual / Coordenadas' })}
        </h3>
        <p
          style={{
            margin: '0 0 12px 0',
            fontSize: '0.8rem',
            color: 'var(--text-dim)',
            lineHeight: 1.45,
          }}
        >
          {t('navegacion.manual.intro', {
            defaultValue:
              'Introduce un rumbo (0-360°) o unas coordenadas (lat, lon). Si detecta coordenadas, podrás navegar hasta ellas o guardarlas.',
          })}
        </p>

        <label style={labelStyle}>
          {t('navegacion.manual.entrada', {
            defaultValue: 'Rumbo (grados) o Coordenadas (lat, lon)',
          })}
        </label>
        <input
          type="text"
          inputMode="text"
          value={textoEntrada}
          onChange={(e) => setTextoEntrada(e.target.value)}
          placeholder="Ej. 180 o 39.4699, -0.3763"
          style={inputStyle}
        />

        {/* Feedback visual en tiempo real */}
        <div
          style={{
            marginTop: 8,
            fontSize: '0.8rem',
            padding: '6px 10px',
            borderRadius: 6,
            backgroundColor:
              resultado.tipo === 'coordenada'
                ? 'rgba(0, 229, 106, 0.12)'
                : resultado.tipo === 'rumbo'
                ? 'rgba(59, 130, 246, 0.12)'
                : 'var(--bg)',
            color:
              resultado.tipo === 'coordenada'
                ? 'var(--accent)'
                : resultado.tipo === 'rumbo'
                ? '#3b82f6'
                : 'var(--text-muted)',
            border: `1px solid ${
              resultado.tipo === 'coordenada'
                ? 'var(--accent)'
                : resultado.tipo === 'rumbo'
                ? '#3b82f6'
                : 'var(--border)'
            }`,
          }}
        >
          {resultado.tipo === 'coordenada' &&
            `📍 Coordenada detectada: ${resultado.coords.lat.toFixed(5)}°, ${resultado.coords.lon.toFixed(5)}°`}
          {resultado.tipo === 'rumbo' && `🧭 Rumbo detectado: ${resultado.valor}°`}
          {resultado.tipo === 'vacio' && 'Introduce rumbo (0-360°) o coordenadas (lat, lon).'}
          {resultado.tipo === 'invalido' && '⚠️ Formato no reconocido. Usa 0-360 para rumbo o lat, lon para coordenadas.'}
        </div>

        {resultado.tipo === 'coordenada' && (
          <>
            <label style={labelStyle}>
              {t('navegacion.manual.nombreWaypoint', { defaultValue: 'Nombre del Waypoint' })}
            </label>
            <input
              type="text"
              value={nombreWaypoint}
              onChange={(e) => setNombreWaypoint(e.target.value)}
              placeholder="Waypoint manual"
              style={inputStyle}
            />
          </>
        )}

        {resultado.tipo === 'rumbo' && pedirProa && (
          <>
            <label style={labelStyle}>
              {t('navegacion.manual.proa', {
                defaultValue: 'Proa del kayak (punto cardinal)',
              })}
            </label>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: 6,
              }}
            >
              {CARDINALES.map((c) => {
                const activo = proa === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setProa(c)}
                    style={{
                      padding: '10px 6px',
                      borderRadius: 6,
                      border: `1px solid ${activo ? 'var(--accent)' : 'var(--border)'}`,
                      backgroundColor: activo
                        ? 'rgba(0, 229, 106, 0.15)'
                        : 'var(--bg)',
                      color: activo ? 'var(--accent)' : 'var(--text)',
                      fontSize: '0.9rem',
                      fontWeight: activo ? 700 : 500,
                      cursor: 'pointer',
                      fontFamily: 'var(--font-mono, Fira Code, monospace)',
                    }}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </>
        )}

        <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
          <button
            type="button"
            onClick={onCancelar}
            style={{
              flex: 1,
              padding: '10px 14px',
              borderRadius: 8,
              border: '1px solid var(--border)',
              backgroundColor: 'transparent',
              color: 'var(--text)',
              fontSize: '0.85rem',
              cursor: 'pointer',
            }}
          >
            {t('common.cancel', { defaultValue: 'Cancelar' })}
          </button>

          {resultado.tipo === 'coordenada' && onGuardarCoords && (
            <button
              type="button"
              onClick={guardarCoordenada}
              style={{
                flex: 1,
                padding: '10px 14px',
                borderRadius: 8,
                border: '1px solid var(--accent)',
                backgroundColor: 'transparent',
                color: 'var(--accent)',
                fontSize: '0.85rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {t('common.guardar', { defaultValue: 'Guardar' })}
            </button>
          )}

          <button
            type="button"
            onClick={aplicarRumbo}
            disabled={resultado.tipo === 'invalido' || resultado.tipo === 'vacio'}
            style={{
              flex: 1,
              padding: '10px 14px',
              borderRadius: 8,
              border: 'none',
              backgroundColor:
                resultado.tipo === 'invalido' || resultado.tipo === 'vacio'
                  ? 'var(--border)'
                  : 'var(--accent)',
              color: '#000',
              fontSize: '0.85rem',
              fontWeight: 700,
              cursor: resultado.tipo === 'invalido' || resultado.tipo === 'vacio' ? 'not-allowed' : 'pointer',
            }}
          >
            {resultado.tipo === 'coordenada'
              ? t('navegacion.manual.navegar', { defaultValue: 'Navegar' })
              : t('navegacion.manual.aplicar', { defaultValue: 'Aplicar' })}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModoManualModal;
