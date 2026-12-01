// src/components/ChangelogModal.tsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { CHANGELOG_DATA } from '../lib/changelog.ts';
import { APP_VERSION } from '../lib/version.ts';

interface ChangelogModalProps {
  isOpen: boolean;
  onClose: () => void;
  isWhatsNew?: boolean;
}

export const ChangelogModal: React.FC<ChangelogModalProps> = ({
  isOpen,
  onClose,
  isWhatsNew = false,
}) => {
  const { t } = useTranslation();

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
    >
      <div
        style={{
          backgroundColor: 'var(--card-bg, #1a1a1a)',
          color: 'var(--text-main, #fff)',
          borderRadius: 16,
          width: '100%',
          maxWidth: 520,
          maxHeight: '85vh',
          display: 'flex',
          flexDirection: 'column',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
          overflow: 'hidden',
        }}
      >
        {/* Cabecera */}
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  letterSpacing: '-0.5px',
                }}
              >
                {isWhatsNew ? t('changelog.whatsNew') : t('changelog.history')}
              </span>
              <span
                style={{
                  backgroundColor: 'var(--accent, #3b82f6)',
                  color: '#000',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: 6,
                }}
              >
                v{APP_VERSION}
              </span>
            </div>
            <p
              style={{
                margin: '4px 0 0 0',
                fontSize: '0.85rem',
                color: 'var(--text-muted, #aaa)',
              }}
            >
              {isWhatsNew
                ? t('changelog.whatsNewSub')
                : t('changelog.historySub')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-muted, #aaa)',
              fontSize: '1.5rem',
              cursor: 'pointer',
              padding: 4,
              lineHeight: 1,
            }}
          >
            &times;
          </button>
        </div>

        {/* Contenido scrolleable */}
        <div
          style={{
            padding: 24,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          {CHANGELOG_DATA.map((item, index) => {
            const isCurrent = item.version === APP_VERSION;
            return (
              <div
                key={item.version}
                style={{
                  borderLeft: isCurrent
                    ? '3px solid var(--accent, #3b82f6)'
                    : '3px solid rgba(255, 255, 255, 0.2)',
                  paddingLeft: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span
                      style={{
                        fontWeight: 700,
                        fontSize: '1rem',
                        color: isCurrent ? 'var(--accent, #3b82f6)' : '#fff',
                      }}
                    >
                      v{item.version}
                    </span>
                    {index === 0 && (
                      <span
                        style={{
                          backgroundColor: 'rgba(59, 130, 246, 0.15)',
                          color: 'var(--accent, #3b82f6)',
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          padding: '1px 6px',
                          borderRadius: 4,
                        }}
                      >
                        {t('changelog.actual')}
                      </span>
                    )}
                  </div>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--text-muted, #888)',
                    }}
                  >
                    {item.date}
                  </span>
                </div>

                <div
                  style={{
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: 'var(--text-main, #ddd)',
                  }}
                >
                  {item.title}
                </div>

                {/* Nuevas funciones */}
                {item.features && item.features.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 4 }}>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        color: '#10b981',
                        letterSpacing: '0.5px',
                      }}
                    >
                      {t('changelog.features')}
                    </span>
                    <ul style={{ margin: 0, paddingLeft: 16, fontSize: '0.85rem', color: 'var(--text-muted, #ccc)' }}>
                      {item.features.map((feat, i) => (
                        <li key={i}>{feat}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Mejoras */}
                {item.improvements && item.improvements.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 4 }}>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        color: '#3b82f6',
                        letterSpacing: '0.5px',
                      }}
                    >
                      {t('changelog.improvements')}
                    </span>
                    <ul style={{ margin: 0, paddingLeft: 16, fontSize: '0.85rem', color: 'var(--text-muted, #ccc)' }}>
                      {item.improvements.map((imp, i) => (
                        <li key={i}>{imp}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Correcciones */}
                {item.fixes && item.fixes.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 4 }}>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        color: '#f59e0b',
                        letterSpacing: '0.5px',
                      }}
                    >
                      {t('changelog.fixes')}
                    </span>
                    <ul style={{ margin: 0, paddingLeft: 16, fontSize: '0.85rem', color: 'var(--text-muted, #ccc)' }}>
                      {item.fixes.map((fix, i) => (
                        <li key={i}>{fix}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Pie */}
        <div
          style={{
            padding: '16px 24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <button
            type="button"
            onClick={onClose}
            style={{
              backgroundColor: 'var(--accent, #3b82f6)',
              color: '#000',
              border: 'none',
              padding: '10px 20px',
              borderRadius: 8,
              fontSize: '0.85rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {t('changelog.entendido')}
          </button>
        </div>
      </div>
    </div>
  );
};
