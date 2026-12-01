// src/App.tsx
// WKF — Componente raíz.

import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Capacitor } from '@capacitor/core';
import { SplashScreen } from '@capacitor/splash-screen';
import { Analytics } from '@vercel/analytics/react';
import { useAppStore } from './state/store.ts';
import { useNavegacionStore } from './state/navegacion-store.ts';
import { FirstRun } from './screens/FirstRun.tsx';
import { Home } from './screens/Home.tsx';
import { Logo } from './components/Logo.tsx';
import { APP_VERSION } from './lib/version.ts';
import { ChangelogModal } from './components/ChangelogModal.tsx';

export const App: React.FC = () => {
  const { i18n } = useTranslation();
  const firstRunDone = useAppStore((state) => state.firstRunDone);
  const theme = useAppStore((state) => state.theme);
  const language = useAppStore((state) => state.language);
  const cargadoNavegacion = useNavegacionStore((state) => state.cargado);
  const cargarNavegacion = useNavegacionStore((state) => state.cargar);
  const [minimoSplashPasado, setMinimoSplashPasado] = React.useState(false);
  const [showWhatsNew, setShowWhatsNew] = React.useState(false);

  useEffect(() => {
    if (!firstRunDone) return;
    const lastSeen = window.localStorage.getItem('wkf_last_seen_version');
    if (lastSeen !== APP_VERSION) {
      setShowWhatsNew(true);
    }
  }, [firstRunDone]);

  const handleCloseWhatsNew = () => {
    window.localStorage.setItem('wkf_last_seen_version', APP_VERSION);
    setShowWhatsNew(false);
  };

  useEffect(() => {
    if (Capacitor.isNativePlatform()) return;
    const el = document.documentElement;
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (i18n.language !== language) {
      void i18n.changeLanguage(language);
    }
  }, [language, i18n]);

  useEffect(() => {
    if (!cargadoNavegacion) {
      void cargarNavegacion();
    }
    const timer = window.setTimeout(() => {
      setMinimoSplashPasado(true);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [cargadoNavegacion, cargarNavegacion]);

  // WKF1.085: retiramos el splash nativo cuando la app ya está
  // lista para pintar (cargadoNavegacion + mínimo de 1.2 s). Así
  // la GPU del móvil tiene tiempo de montar la superficie del
  // WebView antes de que arranquen las animaciones de la barra
  // inferior, y deja de quejarse con GPUAUX Null anb.
  const mostrandoCarga = !cargadoNavegacion || !minimoSplashPasado;

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    if (!mostrandoCarga) {
      SplashScreen.hide().catch(() => {});
    }
  }, [mostrandoCarga]);

  if (mostrandoCarga) {
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          backgroundColor: 'var(--bg, #0A0A0A)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '40px 20px calc(24px + env(safe-area-inset-bottom))',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ flex: 1 }} />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 28,
            maxWidth: '100%',
          }}
        >
          <Logo size={120} animated={true} />
          <div
            style={{
              width: 200,
              height: 4,
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              borderRadius: 4,
              overflow: 'hidden',
              border: '1px solid var(--border)',
            }}
          >
            <div
              style={{
                height: '100%',
                backgroundColor: 'var(--accent)',
                borderRadius: 4,
                animation: 'wkf-splash-bar 1.8s ease-in-out infinite',
              }}
            />
          </div>
        </div>
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              color: 'var(--text-dim)',
              fontSize: '0.8rem',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              userSelect: 'none',
            }}
          >
            <span style={{ fontSize: '0.9rem' }}>↓</span>
            <span>Desliza hacia abajo para refrescar</span>
          </div>
        </div>
        <style>{`
          @keyframes wkf-splash-bar {
            0% { width: 0%; }
            100% { width: 100%; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <>
      <Analytics />
      {firstRunDone ? <Home /> : <FirstRun />}
      <ChangelogModal
        isOpen={showWhatsNew}
        onClose={handleCloseWhatsNew}
        isWhatsNew={true}
      />
    </>
  );
};

export default App;
// src/App.tsx