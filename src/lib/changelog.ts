// src/lib/changelog.ts

export interface VersionChangelog {
  version: string;
  date: string;
  title: string;
  features?: string[];
  improvements?: string[];
  fixes?: string[];
}

export const CHANGELOG_DATA: VersionChangelog[] = [
  {
    version: '2.0.5',
    date: '28 de Diciembre de 2026',
    title: 'Grabación GPS Fluida y Asistente Nativo de Permisos',
    features: [
      'Asistente interactivo de permisos GPS y batería en Ajustes con accesos directos a las ventanas nativas de Android (ubicación precisa, segundo plano, notificaciones, batería sin restricciones y ajustes por fabricante).',
      'Plugin nativo WkfPermissionsPlugin con detección real de estado y evento appStateChange.',
    ],
    improvements: [
      'Arquitectura de dueño único del GPS: NavegarScreen alimenta al grabador de tracks sin duplicar watchers en segundo plano.',
      'Captura de todos los puntos GPS entregados en lote (getLocations) para evitar saltos en línea recta.',
      'Aviso previo al pulsar Grabar si faltan permisos críticos de segundo plano o batería.',
    ],
    fixes: [
      'Corrección del ciclo de vida y fallback en gps.ts y del timeout/limpieza en leerPosicionPuntual.',
      'Eliminado código muerto en Ajustes (SeccionGPSBateria, OPCIONES_DENSIDAD, setDensidadWaypointsTrack).',
    ],
  },
  {
    version: '2.0.4',
    date: '1 de Diciembre de 2026',
    title: 'Sincronización y Mejoras de Capas y Rendimiento',
    features: [
      'Flujo dinámico de movimiento de archivos y capas por lotes estilo Google Drive.',
      'Soporte para elementos de fondo no interactivos (🔒 Fondo) en mapas tácticos.',
    ],
    improvements: [
      'Optimización de encabezados responsivos en tablas móviles.',
    ],
    fixes: [
      'Corrección de selección de waypoints dentro de polígonos grandes.',
    ],
  },
  {
    version: '2.0.3',
    date: '1 de Diciembre de 2026',
    title: 'Actualización de Estabilidad y Historial de Mejoras',
    features: [
      'Incorporación del Historial de Mejoras (Changelog) en Configuración y Modal de Novedades.',
    ],
    improvements: [
      'Optimización del rendimiento general y renderizado del mapa táctico.',
      'Mejora en la gestión de copias de seguridad de navegación.',
    ],
    fixes: [
      'Corrección de pequeños detalles de diseño responsivo en pantallas móviles.',
    ],
  },
  {
    version: '2.0.2',
    date: '15 de Noviembre de 2026',
    title: 'Mejoras de Navegación y Waypoints',
    features: [
      'Selector de densidad de waypoints para la grabación de tracks.',
    ],
    improvements: [
      'Soporte ampliado para importación de archivos GPX/KML complejos.',
    ],
    fixes: [
      'Estabilización de permisos GPS en dispositivos Android.',
    ],
  },
  {
    version: '2.0.1',
    date: '1 de Noviembre de 2026',
    title: 'Lanzamiento Inicial v2.0',
    features: [
      'Nueva interfaz moderna con soporte para temas personalizables.',
      'Módulos avanzados de meteorología, mareas, sol y luna.',
      'Gestión offline con IndexedDB para rutas, waypoints y capas.',
    ],
    improvements: [
      'Diseño adaptado para PWA y APK nativo con Capacitor.',
    ],
    fixes: [
      'Resolución de incidencias de caché en navegadores móviles.',
    ],
  },
];
