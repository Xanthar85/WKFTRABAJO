// src/i18n/strings.es.ts
// WKF — Strings en español.
// Fase 21: añadidas claves de densidad de waypoints del track,
// mover waypoint, navegar a polígono/línea, aviso de track vacío.

export const stringsEs = {
  app: {
    name: 'WKF',
    tagline: 'World Kayak Fishing',
    salir: '¿Quieres salir de WKF?',
  },

  common: {
    cancel: 'Cancelar',
    save: 'Guardar',
    delete: 'Borrar',
    edit: 'Editar',
    close: 'Cerrar',
    back: 'Volver',
    add: 'Añadir',
    loading: 'Cargando…',
    refresh: 'Refrescar',
    retry: 'Reintentar',
    copy: 'Copiar',
    copied: 'Copiado',
    yes: 'Sí',
    no: 'No',
    ok: 'OK',
    error: 'Error',
    search: 'Buscar',
    searching: 'Buscando…',
    unnamed: 'Sin nombre',
    optional: 'opcional',
    all: 'Todas',
  },

  firstrun: {
    welcome: 'Bienvenido a WKF',
    intro:
      'Tu cuaderno de pesca en kayak y desde costa. Sin cuentas, sin nubes, sin líos. Todo se queda en tu dispositivo.',
    addFirstSpot: 'Añade tu primer punto',
    step1Title: 'Paso 1 — Idioma',
    step1Body:
      'Elige el idioma en que quieres usar WKF. Podrás cambiarlo después desde Ajustes.',
    step2Title: 'Paso 2 — Unidades',
    step2Body:
      'Elige la unidad con la que quieres ver cada dato. Podrás cambiarlo después desde Ajustes.',
    step3Title: 'Paso 3 — Tu kayak (opcional)',
    step3Body:
      'Si quieres, selecciona el kayak que usas. Si no, WKF usará uno por defecto y podrás cambiarlo cuando quieras.',
    step4Title: 'Paso 4 — Punto de pesca',
    step4Body:
      'Marca en el mapa tu primer punto de pesca. Podrás añadir más desde la pestaña Puntos.',
    step4Skip: 'Ahora no',
    step4Add: 'Elegir en el mapa',
    start: 'Empezar',
    next: 'Siguiente',
    back: 'Atrás',
    skip: 'Saltar',
    progress: '{{step}} / {{total}}',
  },

  unidades: {
    title: 'Unidades',
    viento1: 'Viento',
    ola: 'Ola',
    temperatura: 'Temperatura',
    presion: 'Presión',
    corriente: 'Corriente',
    distancia: 'Distancia',
    visibilidad: 'Visibilidad',
    precipitacion: 'Precipitación',
    kmh: 'Kilómetros por hora (km/h)',
    kt: 'Nudos (kt)',
    mph: 'Millas por hora (mph)',
    ms: 'Metros por segundo (m/s)',
    m: 'Metros (m)',
    ft: 'Pies (ft)',
    celsius: 'Celsius (°C)',
    fahrenheit: 'Fahrenheit (°F)',
    hpa: 'Hectopascales (hPa)',
    inhg: 'Pulgadas de mercurio (inHg)',
    mbar: 'Milibares (mbar)',
    km: 'Kilómetros (km)',
    mi: 'Millas (mi)',
    nmi: 'Millas náuticas (nmi)',
    mm: 'Milímetros (mm)',
    in: 'Pulgadas (in)',
    note: 'La ficha técnica de los kayaks siempre se muestra en métrico.',
  },

  home: {
    counter: '{{count}} / {{max}}',
    activeSpots: 'Puntos activos {{count}}/{{max}}',
    empty: {
      title: 'Sin puntos todavía',
      subtitle: 'Cuando añadas tu primer punto, aparecerá aquí.',
    },
    noSpots: 'Sin puntos todavía',
    addSpot: 'Añadir punto',
    limitReached: 'Límite de 6 puntos alcanzado',
    today: 'Hoy',
    tomorrow: 'Mañana',
    dayAfter: 'Pasado',
    dayN: 'Día +{{n}}',
    card: {
      noData: 'Sin datos',
      stale: 'Datos caducados',
      updatedAgo: 'Actualizado hace {{min}} min',
      updatedNow: 'Actualizado ahora',
      refresh: 'Refrescar',
      loading: 'Cargando…',
      error: 'Error al cargar',
      staleWarning: '⚠️ Datos de hace {{min}} min. Refresca cuando puedas.',
    },
  },

  prevision: {
    noSpots: 'Añade un punto para ver la previsión.',
    maxWave: 'Ola máx.',
    maxWind: 'Viento máx.',
    clima: 'Clima',
    marCruzada: 'Aviso',
    legendWaves: '— Ola',
    legendWind: '┄ Viento',
    legendDrift: '┈ Deriva',
    legendActivity: '▮ Actividad',
    legendSun: '│ Sol',
    legendMoon: '│ Luna',
    legendTwilight: '│ Crepúsculo civil',
  },

  map: {
    newSpot: 'NUEVO PUNTO',
    editSpot: 'EDITAR PUNTO',
    spotName: 'Nombre del punto',
    spotNamePlaceholder: 'Ponle un nombre',
    searching: 'Buscando…',
    unnamed: 'Sin nombre',
    tapToPlace: 'Toca el mapa para colocar el punto',
    coordinates: 'Coordenadas',
  },

  verdict: {
    favorable: 'Favorable',
    acceptable: 'Aceptable',
    demanding: 'Exigente',
    advisedAgainst: 'Desaconsejado',
    triggeringFactor: 'Factor disparador',
    seeAllFactors: 'Ver todos los factores',
    appliedThreshold: 'Umbral: {{kayak}} · {{zone}}',
    appliedThresholdPrefix: 'Umbral:',
    launch: {
      title: 'Salida / entrada',
      safe: 'Segura',
      watch: 'Vigilar',
      hard: 'Difícil',
      noGo: 'No salir',
    },
  },

  factors: {
    waveHeight: 'Altura de ola',
    waveHeightTotal: 'Alt. total',
    waveHeightWind: 'Alt. viento',
    waveHeightSwell: 'Alt. fondo',
    olaFondo: 'OlaF',
    olaViento: 'OlaV',
    deriva: 'Deriva',
    racha: 'Racha',
    clima: 'Clima',
    wavePeriod: 'Periodo',
    waveDirection: 'Dirección de ola',
    windSpeed: 'Viento',
    windSpeedKn: 'Viento (kt)',
    windSpeedKmh: 'Viento (km/h)',
    windGusts: 'Rachas',
    windGustsKn: 'Rachas (kt)',
    windGustsKmh: 'Rachas (km/h)',
    windDirection: 'Dirección del viento',
    temperature: 'Temperatura',
    apparentTemperature: 'Sensación',
    seaTemperature: 'Temperatura del agua',
    seaTemperature10m: 'Agua a 10 m',
    seaTemperatureBottom: 'Agua en fondo',
    precipitation: 'Precipitación',
    precipitationProbability: 'Prob. precip.',
    cloudCover: 'Nubosidad',
    visibility: 'Visibilidad',
    weatherCode: 'Estado',
    pressure: 'Presión',
    pressureTrend: 'Tendencia',
    seaLevel: 'Marea',
    seaLevelTrend: 'Tendencia',
    current: 'Corriente',
    currentKn: 'Corriente (kn)',
    currentKmh: 'Corriente (km/h)',
    currentDirection: 'Dirección',
    fishActivity: 'Actividad peces',
    date: 'Fecha',
    sunrise: 'Orto',
    solarNoon: 'Mediodía',
    sunset: 'Ocaso',
    twilightAstro: 'Crep. astr.',
    twilightNautical: 'Crep. naut.',
    twilightCivil: 'Crep. civil',
    moonPhase: 'Fase',
    moonAge: 'Edad',
    moonIllum: 'Ilum.',
    moonrise: 'Orto',
    moonTransit: 'Tránsito',
    moonset: 'Ocaso',
    periodoSeco: 'P. Seco',
    ciclo: 'Ciclo',
    sets: 'Sets',
    olasPorSet: 'Olas/Set',
  },

  tabs: {
    spots: 'Puntos',
    forecast: 'Previsión',
    settings: 'Ajustes',
    waves: 'Oleaje',
    wind: 'Viento',
    weather: 'Tiempo',
    air: 'Temperaturas',
    barometer: 'Barómetro',
    activity: 'Actividad',
    sun: 'Sol',
    moon: 'Luna',
    tides: 'Mareas',
  },

  tabsHelp: {
    show: 'Cómo leer esta tabla',
    waves:
      'ALT. TOTAL es la altura significativa de la ola (media del tercio más alto). ALT. VIENTO es la parte generada por el viento local, corta y empinada. ALT. FONDO es la parte generada por tormentas lejanas, larga y tendida. El PERIODO es el tiempo entre olas: menos de 5 s son olas empinadas y rompen fácil, más de 8 s son olas tendidas y navegables. La DIRECCIÓN indica desde dónde viene la ola. Mar de viento y mar de fondo pueden venir de direcciones distintas y sumarse en olas cruzadas, lo más incómodo para un kayak.',
    wind:
      'El viento se muestra en nudos (kt) y en km/h (km/h). Los nudos son la unidad marina estándar. Las RACHAS son subidas puntuales del viento, pueden ser un 50 % más fuertes que la media y son las que vuelcan kayaks. Cuando una racha supera 30 km/h aparece marcada en rojo neón. La DIRECCIÓN es de dónde sopla el viento, no hacia dónde va. Un viento de tierra (offshore) empuja mar adentro y es el más peligroso. Un viento de mar (onshore) empuja hacia la costa. Un viento paralelo a la costa (cross-shore) dificulta la navegación lateral.',
    weather:
      'El icono resume el estado del cielo según el código WMO. La NUBOSIDAD es el porcentaje de cielo cubierto. La PRECIPITACIÓN es lluvia en mm por hora y la PROBABILIDAD es el porcentaje de que llueva. La VISIBILIDAD es la distancia a la que se ve un objeto: por debajo de 2 km es niebla, se pierde orientación y rescate. Por debajo de 0,5 km no se debe salir.',
    air:
      'La TEMPERATURA es la del aire a 2 m. La SENSACIÓN es la temperatura que siente el cuerpo sumando viento y humedad: con viento fuerte puede ser muchos grados menos. La TEMPERATURA DEL AGUA (SST) es la que determina el tiempo de supervivencia en caso de vuelco. Por debajo de 15 °C la hipotermia es un riesgo real en menos de una hora. Por debajo de 10 °C hace falta traje seco.',
    barometer:
      'La PRESIÓN atmosférica en hPa mide el peso del aire. Los valores normales al nivel del mar están entre 1013 y 1020 hPa. La TENDENCIA es la variación de las últimas 3 h. Una caída brusca (más de 2.5 hPa en 3 h) se marca en rojo y suele anunciar borrasca rápida, viento fuerte y lluvia. Una subida rápida anuncia mejora. Presión estable y alta es buena señal.',
    activity:
      'La CORRIENTE es la velocidad del agua en nudos y su dirección. Con menos de 0,4 kn el agua está casi parada y los peces se mueven menos. Entre 0,4 y 1,4 kn hay un rango correcto para pescar a deriva o al curricán. Por encima de 1,4 kn la deriva es rápida y complica mantener la posición. La ACTIVIDAD DE PECES va de 0 a 10 y combina luna, orto/ocaso y presión: valores altos indican franjas horarias con más probabilidad de picada.',
    sun:
      'El ORTO es la salida del sol y el OCASO la puesta. El MEDIODÍA SOLAR es el momento en que el sol está más alto, no coincide con las 12:00 del reloj. Los CREPÚSCULOS son los periodos de luz tenue antes del orto y tras el ocaso. El civil va hasta -6° del sol: todavía hay luz. El náutico hasta -12°: se ve el horizonte. El astronómico hasta -18°: oscuridad completa. Los crepúsculos son franjas de actividad alta para muchas especies.',
    moon:
      'La FASE indica la forma visible de la luna. La EDAD es el número de días desde la luna nueva. La ILUMINACIÓN es el porcentaje de disco iluminado. Luna nueva y luna llena producen las mareas más grandes (mareas vivas) y suelen coincidir con más actividad de peces. El ORTO y el OCASO lunar marcan cuándo aparece y desaparece, y el TRÁNSITO es el momento en que está más alta. Estos momentos son franjas solunares importantes.',
    tides:
      'La MAREA es la variación del nivel del mar. En el Mediterráneo el rango es de 20-40 cm y casi no se nota. En el Atlántico y el Cantábrico puede ser de 3-4 m, y en Bretaña de 6-12 m. La TENDENCIA indica cuánto sube o baja la marea en una hora. Una variación de más de 0,08 m en una hora se marca en rojo porque indica corriente de marea notable, que puede afectar a la deriva del kayak. En zonas de marea grande la corriente de marea puede superar los 3 nudos.',
  },

  settings: {
    title: 'Ajustes',
    unitsSection: 'Unidades',
    unitsSectionDesc: 'Elige la unidad con la que quieres ver cada dato.',
    language: 'Idioma',
    languageEs: 'Español',
    languageEn: 'English',
    theme: 'Tema',
    themeDark: 'Oscuro',
    themeLight: 'Claro',
    kayak: 'Mi kayak',
    kayakCategory: 'Categoría de kayak',
    kayakCategoryA: 'A — Alta mar, condiciones exigentes',
    kayakCategoryB: 'B — Costero avanzado',
    kayakCategoryC: 'C — Costero estándar',
    kayakCategoryD: 'D — Aguas protegidas',
    kayakCategoryAssumed:
      'Sin categoría configurada. Se aplica C por defecto.',
    zones: 'Zona',
    zoneMed: 'Mediterráneo',
    zoneAtlantic: 'Atlántico',
    zonePacific: 'Pacífico',
    zoneOther: 'Otra',
    tabsVisibility: 'Subpestañas visibles',
    tabLocked: 'Fija',
    tutorial: 'Tutorial',
    tutorialRestart: 'Volver a ver el tutorial',
    tutorialExtended: 'Tutorial completo',
    data: 'Datos',
    exportJson: 'Exportar datos (JSON)',
    importJson: 'Importar datos (JSON)',
    clearAll: 'Borrar todos los datos',
    clearAllConfirm: '¿Seguro? Esta acción no se puede deshacer.',
    importNavConfirm:
      'El archivo incluye waypoints, rutas, tracks, capas y carpetas de Navegación.\n\nPulsa Aceptar para SUSTITUIR toda la navegación del móvil por la del archivo.\nPulsa Cancelar para FUSIONAR: se añade lo del archivo sin borrar lo que ya tienes.',
    importNavFailed:
      'La copia de Puntos y Ajustes se ha aplicado, pero la navegación ha fallado. Revisa que el archivo no esté dañado.',
    about: 'Acerca de',
    aboutText:
      'World Kayak Fishing (WKF). Webapp gratuita de pesca en kayak y desde costa. Sin cuentas, sin nubes. Todo se queda en tu dispositivo.',
    behindTitle: 'Detrás de WKF',
    behindText:
      'WKF no corre en un gran servidor. Corre en un Intel Pentium G3240 de 2014, dos núcleos, sin gráfica dedicada. Ni nube, ni cluster, ni equipo de DevOps. Solo un señor con un ordenador viejo y ganas de que la app te sirva.\n\nSi te sirve, invítame a un café. Ayuda a pagar la luz.',
    donate: 'Invitar a un café',
    donateShort: 'Ko-fi',
    donateText:
      'WKF es gratis y sin anuncios. No hay cuentas, no hay nube, no hay empresas detrás. Hay una persona, un ordenador modesto y muchas horas. Si la app te sirve, invítame a un café. Se agradece de verdad.',
    version: 'Versión',
    colorTabla: 'Color de tabla',
    colorTablaDesc:
      'Pinta el NÚMERO de cada celda según el veredicto del dato en esa hora. Elige el nivel de coloración.',
    colorTablaNinguno: 'Ninguno (números en blanco)',
    colorTablaRojos: 'Solo rojos',
    colorTablaRN: 'Rojos y naranjas',
    colorTablaRNA: 'Rojos, naranjas y amarillos',
    colorTablaTodo: 'Todos los colores (incluye verdes)',
    filtroFranja: 'Filtrar tabla por franja activa',
    filtroFranjaDesc:
      'Cuando pulsas una franja, la tabla muestra solo las horas de esa franja. Botón "Todas" para volver.',
    mapaSection: 'Mapa',
    mapaDesc: 'Elige el aspecto del mapa base.',
    mapaFiltro: 'Filtro de mapa',
    mapaFiltroDesc:
      'Elige cómo se colorea el mapa. El botón 🗺️ de cada mapa cicla entre todos los modos.',
    mapaFiltroTactico: 'Mapa táctico',
    mapaFiltroTacticoDesc:
      'Fondo negro, tierra en verde neón. Aspecto de instrumento marino.',
    mapaFiltroOsm: 'OSM estándar',
    mapaFiltroOsmDesc: 'El mapa de siempre, con sus colores originales.',
    mapaFiltroAzul1: 'WKF Azul 1',
    mapaFiltroAzul1Desc: 'OSM recoloreado en azul cian neón.',
    mapaFiltroAzul2: 'WKF Azul 2',
    mapaFiltroAzul2Desc: 'OSM en azul más profundo, contraste medio.',
    mapaFiltroGranate1: 'WKF Granate 1',
    mapaFiltroGranate1Desc: 'OSM en tonos granate cálidos.',
    mapaFiltroGranate2: 'WKF Granate 2',
    mapaFiltroGranate2Desc: 'OSM granate saturado, más oscuro.',
    mapaFiltroOscuro: 'WKF Oscuro',
    mapaFiltroOscuroDesc: 'OSM en blanco y negro, alto contraste.',
    estiloWaypoints: 'Estilo de waypoints',
    estiloWaypointsDesc:
      'Elige cómo quieres ver tus waypoints guardados en el mapa.',
    estiloWaypointsChincheta: 'Chincheta WKF',
    estiloWaypointsPunto: 'Punto neón',
    densidadTrack: 'Densidad de waypoints de tracks',
    densidadTrackDesc:
      'Distancia mínima entre waypoints consecutivos al convertir un track en ruta. Afecta también a la navegación por track.',
    densidadTrackPreciso: 'Preciso (25 m)',
    densidadTrackFino: 'Fino (50 m)',
    densidadTrackNormal: 'Normal (100 m)',
    densidadTrackAncho: 'Ancho (200 m)',
    densidadTrackLargo: 'Largo (500 m)',
    densidadTrackMuyLargo: 'Muy largo (1000 m)',
  },

  import: {
    confirmReplace:
      'Vas a importar un archivo de datos. Esto sustituirá TODOS tus puntos y ajustes actuales. ¿Continuar?',
    success: 'Importación correcta. {{count}} puntos cargados.',
    error: 'No se ha podido importar el archivo:',
    errors: {
      notObject: 'el archivo no tiene el formato esperado.',
      wrongVersion:
        'la versión del archivo no es compatible con esta versión de WKF.',
      spotsNotArray:
        'la lista de puntos está dañada o tiene demasiados puntos.',
      spotMalformed: 'algún punto tiene datos incoherentes.',
      settingsMalformed: 'los ajustes tienen un formato no reconocido.',
      slotsMalformed: 'las franjas horarias del archivo no son válidas.',
      profileMalformed: 'el perfil de kayakista del archivo no es válido.',
    },
  },

  tutorial: {
    title: 'Tutorial',
    intro:
      'WKF te ayuda a decidir si merece la pena salir a pescar y en qué franja del día. Te contamos cómo funciona, sin rodeos.',
    step1Title: '1. Añade tus puntos',
    step1Body:
      'Un punto es una zona de pesca. Puedes tener hasta 6. Al crearlo, marcas en el mapa el sitio exacto y le pones nombre. También puedes añadir su punto de acceso a tierra, que usamos para avisarte sobre la salida y la entrada al mar.',
    step2Title: '2. Mira el veredicto',
    step2Body:
      'Para cada punto, WKF resume las condiciones en un veredicto por franja del día: Favorable, Aceptable, Exigente o Desaconsejado. Si es Exigente o Desaconsejado, te decimos qué factor ha disparado el aviso. Manda siempre el peor factor, no la media.',
    step3Title: '3. Entra al detalle',
    step3Body:
      'Dentro de un punto tienes subpestañas con los datos en crudo: oleaje, viento, tiempo, temperaturas, barómetro, corriente, sol, luna y mareas. Tablas de 7 días con números grandes, datos completos por hora, colores según veredicto.',
    step4Title: '4. Aviso de salida',
    step4Body:
      'Si has configurado el punto de acceso, WKF añade un aviso específico de salida y entrada al mar: Segura, Vigilar, Difícil o No salir. Tiene en cuenta el tipo de acceso, la ola corregida en costa, el viento y la marea.',
    step5Title: '5. Sin cuentas, sin nubes',
    step5Body:
      'WKF no te pide registrarte y no manda tus puntos a ningún servidor. Todo vive en tu dispositivo. La copia de seguridad (Ajustes → Datos → Exportar datos) es un archivo JSON que incluye puntos de pesca, ajustes, kayaks propios, waypoints, rutas, tracks, capas importadas y carpetas. Puedes volver a importarlo en otro móvil u ordenador. Al importar, si el archivo trae navegación, WKF te preguntará si quieres sustituir la que ya tienes o fusionarla.',
    step6Title: '6. Aviso importante',
    step6Body:
      'WKF es una ayuda, no un sustituto de tu criterio. Los datos vienen de modelos meteorológicos abiertos, con precisión limitada en costa. No es una herramienta de navegación. Antes de salir al mar, valora siempre las condiciones reales y tu propia experiencia.',
    step7Title: '7. Navegación GPS',
    step7Body:
      'En la pestaña Navegación puedes guardar waypoints, crear rutas con varios puntos y navegar hacia ellos con el GPS del móvil. También puedes grabar el track de tu recorrido para repetirlo otro día. Si el GPS falla o el permiso se deniega, la app pasa a modo manual: introduces rumbo y velocidad a mano y la aguja sigue funcionando.',
    step8Title: '8. Modelo de previsión',
    step8Body:
      'En la pantalla de Previsión puedes elegir entre varios modelos meteorológicos: ECMWF, GFS, ICON y Harmonie. Por defecto se usa el Automático, que elige el mejor modelo según la zona de tu punto. Si el modelo elegido no tiene cobertura en esa zona, la app se queda con el que había. Si falla al cargar, pasa a ECMWF sin que tengas que hacer nada.',
    step9Title: '9. Trenes de olas y periodo seco',
    step9Body:
      'En la tabla de oleaje verás cuatro columnas al final: P. Seco, Ciclo, Sets y Olas/Set. El "P. Seco" es la cantidad de segundos de calma entre un grupo de olas fuertes y el siguiente. Los "Sets" son cuántos grupos de olas grandes entran en un ciclo, y "Olas/Set" cuántas olas tiene cada grupo. Un "P. Seco" bajo (ej. 5 segundos) significa que el mar va seguido y no hay descanso entre series: es el peor escenario para entrar o salir de la playa, porque el agua no te da tregua. Un "P. Seco" alto (ej. 60 segundos) significa que hay huecos amplios de calma entre los trenes: esos son los momentos seguros para cruzar la rompiente. Usa esta información junto con la altura de ola y tu experiencia para elegir la ventana exacta de entrada al agua.',
    step10Title: '10. Consejo de seguridad: la salida',
    step10Body:
      'La mayoría de vuelcos en kayak ocurren en la orilla, no mar adentro. Antes de lanzarte, observa la playa durante al menos 10 minutos. Cuenta los segundos entre grupos de olas (los sets). Si ves que hay un hueco de 40-60 segundos de calma después de un grupo de olas grandes, ese es el momento de entrar. No te confíes si el mar parece plano; las olas grandes vienen en trenes. En la tabla, cuando veas que el "P. Seco" es corto y los "Sets" son muchos, significa que el mar está muy activo: piénsatelo dos veces antes de salir. Tu kayak y tu equipo valen mucho más que un día de pesca.',
    thresholdsTitle: 'Sistema de umbrales',
    thresholdsIntro:
      'Cada veredicto sale de cruzar la zona geográfica, la categoría del kayak, tu perfil de kayakista y las condiciones del momento. El factor más desfavorable manda: no se hace media. Si quieres una explicación detallada en lenguaje sencillo, copia el texto del botón y pégaselo a la IA que prefieras.',
    thresholdsCopyButton: 'Copiar texto para IA',
    thresholdsCopied: 'Texto copiado',
    thresholdsPromptIA: `Hola. Soy usuario de WKF (World Kayak Fishing), una webapp de pesca en kayak y desde costa. Necesito que me expliques con palabras sencillas cómo funciona el sistema de umbrales de seguridad que usa la app. Te paso el resumen:

VEREDICTOS (de mejor a peor):
- FAVORABLE: se puede salir con confianza.
- ACEPTABLE: se puede salir, pero con atención.
- EXIGENTE: solo kayakistas experimentados con equipo completo.
- DESACONSEJADO: no se debe salir.

CATEGORÍAS DE KAYAK (WKF):
- K1: ultra-ligero (< 3 m), sin compartimentos, estabilidad secundaria baja.
- K2: ligero (3-3.6 m), sin compartimentos.
- K3: medio (3.6-4.2 m), autovaciable, timón opcional.
- K4: pesado (4.2-4.8 m), con compartimentos estancos y timón.
- K5: kayak de mar (> 4.8 m), cerrado, con compartimentos y timón.

IMPORTANTE — SUFIJO "c":
La categoría WKF puede llevar una "c" al final (K4c en lugar de K4).
Esa "c" significa que el kayak tiene certificación oficial del
fabricante (CE, UKCA, o equivalente). Sin la "c", el kayak no tiene
certificación oficial confirmada y WKF aplica conservadurismo. La
"c" no cambia el número de categoría (K4 es K4), solo indica que
hay un papel oficial detrás.

FACTORES EVALUADOS:
- Viento (Beaufort).
- Ola (altura significativa, metros).
- Periodo de ola (segundos, cuanto más corto peor).
- Corriente (nudos).
- Marea (metros).

REGLA: el peor factor manda. Un solo factor desaconsejado tumba todo el veredicto.

ACCESOS AL MAR Y NIVELES DE SALIDA:
- Playa, roca, puerto-escollera, otro.
- Niveles: SEGURA, VIGILAR, DIFÍCIL, NO SALIR.

FUENTES: Directiva 2013/53/UE (categorías A/B/C/D de embarcaciones), British Canoeing, American Canoe Association (ACA), Federación Francesa de Canotaje (FFCK), Sea Kayak Italy.

Por favor, explícame todo esto como si tuviera poca experiencia técnica. Qué significa cada nivel, por qué el peor factor manda, y qué debería mirar antes de salir con mi kayak. Al final dame tres consejos prácticos para usar la app con cabeza.`,
  },

  winds: {
    med: {
      N: 'Tramontana',
      NNE: 'Greco-Tramontana',
      NE: 'Gregal',
      ENE: 'Greco-Levante',
      E: 'Levante',
      ESE: 'Siroco-Levante',
      SE: 'Siroco',
      SSE: 'Siroco-Ostro',
      S: 'Ostro',
      SSO: 'Ostro-Libeccio',
      SO: 'Lebeche',
      OSO: 'Poniente-Libeccio',
      O: 'Poniente',
      ONO: 'Poniente-Mistral',
      NO: 'Mistral',
      NNO: 'Tramontana-Mistral',
    },
    generic: {
      N: 'N',
      NNE: 'NNE',
      NE: 'NE',
      ENE: 'ENE',
      E: 'E',
      ESE: 'ESE',
      SE: 'SE',
      SSE: 'SSE',
      S: 'S',
      SSO: 'SSO',
      SO: 'SO',
      OSO: 'OSO',
      O: 'O',
      ONO: 'ONO',
      NO: 'NO',
      NNO: 'NNO',
    },
  },

  coords: {
    format: 'Formato de coordenadas',
    dd: 'Decimal (DD)',
    dms: 'Grados, minutos, segundos (DMS)',
    ddm: 'Grados, minutos decimales (DDM)',
  },

  zones: {
    mediterraneo_espanol: 'Mediterráneo español',
    mediterraneo_frances: 'Mediterráneo francés',
    mediterraneo_italiano: 'Mediterráneo italiano',
    mediterraneo_griego: 'Mediterráneo griego',
    mediterraneo_turco: 'Mediterráneo turco',
    mediterraneo_norteafricano: 'Mediterráneo norteafricano',
    mar_marmara: 'Mar de Mármara',
    mar_adriatico: 'Mar Adriático',
    mar_egeo: 'Mar Egeo',
    mar_negro: 'Mar Negro',
    atlantico_norte_espanol: 'Atlántico norte español',
    atlantico_portugues: 'Atlántico portugués',
    atlantico_frances_bretana: 'Atlántico francés (Bretaña)',
    canal_mancha: 'Canal de la Mancha',
    mar_irlanda: 'Mar de Irlanda',
    mar_celtico: 'Mar Céltico',
    atlantico_britanico: 'Atlántico británico',
    mar_noruega: 'Mar de Noruega',
    mar_barents_sur: 'Mar de Barents (sur)',
    mar_baltico: 'Mar Báltico',
    mar_del_norte: 'Mar del Norte',
    islandia: 'Islandia',
    azores: 'Azores',
    madeira: 'Madeira',
    canarias: 'Canarias',
    pacifico_americano: 'Pacífico americano',
    pacifico_washington: 'Pacífico Washington',
    columbia_britanica: 'Columbia Británica',
    alaska_sur: 'Alaska sur',
    atlantico_canadiense: 'Atlántico canadiense',
    atlantico_usa_maine_massachusetts: 'Atlántico USA (Maine, Massachusetts)',
    atlantico_usa_carolinas_florida: 'Atlántico USA (Carolinas, Florida)',
    golfo_mexico: 'Golfo de México',
    grandes_lagos: 'Grandes Lagos',
    chesapeake_long_island: 'Chesapeake, Long Island',
    pacifico_mexicano: 'Pacífico mexicano',
    golfo_california: 'Golfo de California',
    pacifico_centroamericano: 'Pacífico centroamericano',
    caribe_mexicano: 'Caribe mexicano',
    caribe_insular: 'Caribe insular',
    caribe_sur: 'Caribe sur',
    pacifico_sudamericano: 'Pacífico sudamericano',
    atlantico_sudamericano: 'Atlántico sudamericano',
    patagonia_pacifico: 'Patagonia Pacífico',
    patagonia_atlantico: 'Patagonia Atlántico',
    costa_este_australia: 'Costa este de Australia',
    costa_sur_australia: 'Costa sur de Australia',
    costa_oeste_australia: 'Costa oeste de Australia',
    costa_norte_australia: 'Costa norte de Australia',
    nueva_zelanda: 'Nueva Zelanda',
    papua_nueva_guinea: 'Papúa Nueva Guinea',
    fiyi: 'Fiyi',
    polinesia_francesa: 'Polinesia Francesa',
    japon_pacifico: 'Japón Pacífico',
    japon_mar_japon: 'Japón Mar de Japón',
    corea_sur: 'Corea del Sur',
    china_costera: 'China costera',
    taiwan: 'Taiwán',
    hong_kong: 'Hong Kong',
    vietnam: 'Vietnam',
    tailandia_golfo: 'Tailandia (Golfo)',
    tailandia_andaman: 'Tailandia (Andamán)',
    malasia_peninsular: 'Malasia peninsular',
    malasia_borneo: 'Malasia Borneo',
    indonesia_bali: 'Indonesia (Bali)',
    indonesia_java: 'Indonesia (Java)',
    indonesia_sumatra: 'Indonesia (Sumatra)',
    indonesia_sulawesi: 'Indonesia (Sulawesi)',
    indonesia_flores: 'Indonesia (Flores)',
    filipinas: 'Filipinas',
    india: 'India',
    sri_lanka: 'Sri Lanka',
    maldivas: 'Maldivas',
    emiratos_arabes_unidos: 'Emiratos Árabes Unidos',
    oman: 'Omán',
    mar_rojo: 'Mar Rojo',
    marruecos_atlantico: 'Marruecos atlántico',
    sahara_occidental: 'Sáhara Occidental',
    senegal: 'Senegal',
    costa_marfil: 'Costa de Marfil',
    ghana: 'Ghana',
    nigeria: 'Nigeria',
    camerun: 'Camerún',
    angola: 'Angola',
    namibia: 'Namibia',
    sudafrica_atlantico: 'Sudáfrica atlántico',
    sudafrica_indico: 'Sudáfrica índico',
    mozambique: 'Mozambique',
    tanzania: 'Tanzania',
    kenia: 'Kenia',
    somalia: 'Somalia',
    eritrea: 'Eritrea',
    mar_rojo_africano: 'Mar Rojo africano',
    madagascar: 'Madagascar',
    mauricio: 'Mauricio',
    reunion: 'Reunión',
    seychelles: 'Seychelles',
    mar_artico: 'Mar Ártico',
    groenlandia_sur: 'Groenlandia sur',
  },

  access: {
    title: 'Acceso al mar',
    playa: 'Playa',
    roca: 'Roca',
    puerto_escollera: 'Puerto / escollera',
    otro: 'Otro',
    add: 'Añadir acceso',
    none: 'Sin acceso configurado',
    proposed: 'Acceso propuesto automáticamente',
    dragToAdjust: 'Arrastra para ajustar',
  },

  kayak: {
    title: 'Kayak',
    sinKayakAviso: 'Sin kayak configurado · categoría C por defecto',
    sinKayakCorto: 'Sin kayak',
    myKayaks: 'Mis kayaks',
    select: 'Seleccionar kayak',
    search: 'Buscar kayak',
    searchPlaceholder: 'Marca o modelo',
    viewSpec: 'Ver ficha técnica',
    notFound: 'No encontrado en el catálogo',
    addCustom: 'Añadir kayak manualmente',
    certificado: 'Certificado',
    certificadoSiWkf: 'Sí (según informe técnico WKF)',
    certificadoNoWkf: 'No (según informe técnico WKF)',
    certNotaPie:
      'WKF no verifica las certificaciones de los kayaks una por una. La información proviene de un informe técnico interno del proyecto. Si tu kayak tiene datos diferentes en la placa del fabricante o en el manual, prevalecen siempre los del fabricante. La categoría WKF puede llevar una "c" al final (K4c). Esa "c" significa que el kayak tiene certificación oficial del fabricante (CE, UKCA o equivalente). Sin la "c", el kayak no tiene certificación oficial confirmada y WKF aplica conservadurismo.',
    verificado: 'Verificado',
    noCertificado: 'Sin certificar',
    brand: 'Marca',
    model: 'Modelo',
    length: 'Eslora (m)',
    beam: 'Manga (m)',
    volume: 'Volumen (L)',
    hull: 'Tipo de casco',
    sitOnTop: 'Autovaciable',
    rudder: 'Timón',
    bulkheads: 'Compartimentos estancos',
    capacity: 'Capacidad de carga (kg)',
    propulsion: 'Propulsión',
    propulsionPaddle: 'Pala',
    propulsionFin: 'Pedal de aletas',
    propulsionProp: 'Pedal de hélice',
    category: 'Categoría WKF',
    directiveCategory: 'Categoría Directiva 2013/53/UE',
    noCertNote: 'Modelo no certificado. WKF aplica conservadurismo.',
    assumptionNote: 'Categoría asumida por defecto: {{cat}}.',
    techoAbsoluto: 'Techo absoluto',
    sinTecho: 'Exento de Directiva (kayak a pala)',
    fuente: 'Fuente',
    peso: 'Peso',
    pesoFabricante: 'Fabricante',
    pesoDistribuidor: 'Distribuidor',
    pesoEstimado: 'Estimado',
    certificaciones: 'Certificaciones',
    certCE: 'CE (Directiva 2013/53/UE)',
    certUKCA: 'UKCA',
    certUSCG: 'USCG',
    certABYC: 'ABYC',
    certNMMA: 'NMMA',
    certASNZS: 'AS/NZS 4999',
    certJCI: 'JCI',
    certISO12217: 'ISO 12217',
    certISO14946: 'ISO 14946',
    certISO10087: 'ISO 10087',
    miKayakPropio: 'Mi kayak propio',
    addKayakPropio: 'Añadir kayak propio',
    editKayakPropio: 'Editar kayak propio',
    deleteKayakPropio: 'Borrar este kayak',
    editadoBadge: 'Editado',
    campoMarca: 'Marca',
    campoModelo: 'Modelo',
    campoEslora: 'Eslora (m)',
    campoManga: 'Manga (m)',
    campoCasco: 'Tipo de casco',
    campoAutovaciable: 'Autovaciable',
    campoTimon: 'Timón',
    campoCompartimentos: 'Compartimentos estancos',
    campoCapacidad: 'Capacidad de carga (kg)',
    campoPropulsion: 'Propulsión',
    campoPeso: 'Peso del kayak (kg)',
    campoPesoAyuda:
      'Opcional. Si lo dejas vacío, WKF estimará el peso por categoría ({{peso}} kg para tu kayak).',
    guardarKayakPropio: 'Guardar kayak',
    cancelar: 'Cancelar',
    limiteKayaksPropios: 'Límite de 2 kayaks propios alcanzado',
    categoriaDeducida: 'Categoría deducida automáticamente: {{cat}}',
    categoriaDeducidaAyuda:
      'WKF deduce la categoría a partir de las características. En caso de duda, aplica conservadurismo (categoría más baja).',
    kayakPropioNoCertificado:
      'Este kayak es propio. No está certificado oficialmente. WKF aplica conservadurismo.',
    manualTitulo: 'Cómo introducir tu kayak propio',
    manualPaso1:
      '1. Marca y modelo. Escribe lo que quieras. No hace falta que sea un modelo comercial. Si tu kayak es artesanal, escribe el nombre con el que lo conoces tú.',
    manualPaso2:
      '2. Eslora y manga. Mídelas en metros. Si no las sabes exactas, redondea al centímetro más cercano. La eslora se mide de proa a popa por el eje. La manga es la anchura máxima del casco.',
    manualPaso3:
      '3. Tipo de casco. V si la proa corta el agua con un ángulo marcado. U si es redondeado. Plano si el fondo es plano. En caso de duda, elige U.',
    manualPaso4:
      '4. Autovaciable. Marca Sí si tu kayak tiene orificios de drenaje y no se inunda al volcar. Marca No si es de bañera cerrada.',
    manualPaso5:
      '5. Timón. Marca Sí si tiene timón o quilla retráctil. Marca No si no lo tiene.',
    manualPaso6:
      '6. Compartimentos estancos. Marca Sí si tu kayak tiene cámaras selladas a proa, popa o ambas. Marca No si no tiene.',
    manualPaso7:
      '7. Capacidad de carga. El peso máximo recomendado por el fabricante. Si no lo sabes, deja 150 kg.',
    manualPaso8:
      '8. Propulsión. Pala, pedal de aletas o pedal de hélice. Elige la que uses.',
    manualCategoriaAviso:
      'WKF deduce automáticamente la categoría de tu kayak a partir de los datos que has introducido. Si en algún campo dudas, WKF aplica el criterio más conservador y te asigna una categoría inferior. Esto es por seguridad.',
    manualCerrar: 'Entendido',
    responsabilidadTitulo: 'Aviso de responsabilidad',
    responsabilidadTexto:
      'WKF es una herramienta de ayuda a la decisión. No sustituye tu criterio como patrón. La categoría de tu kayak propio la deduces tú a partir de las características que declaras. WKF no certifica ni verifica este kayak. La decisión de salir al mar es tuya y la responsabilidad también. Antes de salir, valora las condiciones reales y tu propia experiencia.',
    responsabilidadAceptar: 'He leído y entiendo',
  },

  perfil: {
    title: 'Mi perfil de kayakista',
    experience: 'Experiencia',
    experienceNovel: 'Novel (menos de 1 año)',
    experiencePrincipiante: 'Principiante (1-2 años)',
    experienceIntermedio: 'Intermedio (2-5 años)',
    experienceAvanzado: 'Avanzado (5-10 años)',
    experienceExperto: 'Experto (más de 10 años)',
    peso: 'Peso del kayakista',
    pesoAyuda:
      'Se usa para calcular la autonomía y el peso total del conjunto. Un kayakista más pesado obtiene menos velocidad y menos autonomía con el mismo motor y batería.',
    pesoEquipo: 'Peso del equipo',
    pesoEquipoAyuda:
      'Suma del equipo que llevas a bordo: cajas, cañas, motor fuera de borda, anclas, etc. Se usa para calcular la autonomía y el peso total del conjunto.',
    equipment: 'Equipo',
    equipmentVhf: 'VHF',
    equipmentRemoRepuesto: 'Remo de repuesto',
    equipmentRopaSeca: 'Ropa seca',
    equipmentCompartimentos: 'Compartimentos estancos',
    disclaimer:
      'WKF no puede verificar esta información. Solo podemos tomar tu palabra. La responsabilidad de la decisión es tuya.',
    motorTitulo: 'Motor eléctrico',
    motorDescripcion:
      'Si usas motor eléctrico en tu kayak, pato o canoa, elige el modelo. WKF calculará la autonomía y la velocidad de crucero.',
    motorSinMotor: 'Sin motor',
    motorDelCatalogo: 'Del catálogo',
    motorPersonalizado: 'Personalizado',
    motorCampoEmpuje: 'Empuje (lbs)',
    motorCampoVoltaje: 'Voltaje (V)',
    motorCampoAmperaje: 'Amperaje a crucero (A)',
    motorCampoAmperajeAyuda:
      'Si no lo sabes, déjalo en blanco. WKF lo estimará a partir del empuje.',
    motorBateriaTitulo: 'Batería',
    motorBateriaDescripcion:
      'Elige el tipo y las características de tu batería. La batería es tan importante como el motor para la autonomía.',
    motorBateriaQuimica: 'Química',
    motorBateriaLitio: 'Litio (LiFePO4)',
    motorBateriaAGM: 'Plomo-ácido (AGM)',
    motorBateriaGel: 'Gel',
    motorBateriaCapacidad: 'Capacidad (Ah)',
    motorBateriaPeso: 'Peso (kg)',
  },

  franjas: {
    title: 'Franjas del día',
    add: 'Añadir franja',
    name: 'Nombre',
    start: 'Inicio',
    end: 'Fin',
    default: 'Franja por defecto',
    personalized: 'Este punto usa franjas propias',
    useGlobal: 'Usar franjas generales',
    personalize: 'Personalizar para este punto',
    globalNotice: 'Este punto usa las franjas generales.',
  },

  detalle: {
    editSpot: 'Editar punto',
    coords: 'Coordenadas',
    coordsCopied: 'Coordenadas copiadas',
    depth: 'Profundidad',
    depthUnit: 'm',
    noDepth: 'Sin dato',
    copyCoords: 'Pulsar para copiar',
    editName: 'Editar nombre',
    saveName: 'Guardar nombre',
    filterBySlot: 'Filtrar por franja',
    showAll: 'Ver todas',
  },

  errores: {
    refreshFailed:
      'No se han podido actualizar los datos. Vuelve a intentarlo en unos minutos.',
    networkError: 'Sin conexión o servidor no responde.',
    apiError: 'La API ha devuelto un error.',
    apiQuota: 'Límite de la API alcanzado. Prueba más tarde.',
    unknown: 'Algo ha ido mal.',
    geocoder: 'No encontramos ese sitio. Prueba con otro nombre.',
    noAccess: 'Sin acceso al mar',
  },

  embarcacion: {
    selector: {
      titulo: 'Embarcación para este punto',
      subtitulo:
        'Elige con qué kayak o pato evaluar las condiciones de este punto.',
    },
    asignar: 'Asignar embarcación',
    cambiar: 'Cambiar embarcación',
  },

  privacidad: { note: 'Ningún dato personal sale de tu dispositivo.' },

  marcruzada: {
    titulo: 'MAR CRUZADA',
    intro:
      'Hay dos sistemas de ola viniendo de direcciones distintas. Eso se llama mar cruzada.',
    cuerpo1:
      'En mar cruzada, el kayak recibe golpes desde dos ángulos. Los picos de una ola y de la otra se suman de vez en cuando, y el kayak cabecea y balancea a la vez. Es incómodo, agota, y en un descuido puede volcar.',
    cuerpo2:
      'Si sales con mar cruzada, extrema la precaución. No te alejes de la costa. Mantén el kayak siempre con la proa a una de las dos olas. Y si el mar se pone peor, vuelve antes de que la situación se complique.',
    criterio:
      'Se avisa de mar cruzada cuando la ola de viento y la ola de fondo superan los 0,3 m cada una y vienen de direcciones separadas por más de 60°.',
  },

  autonomia: {
    tab: 'Autonomía',
    avisoExperimental:
      'Es una estimación experimental. La autonomía real depende del viento, la corriente, el peso, la eficiencia de la hélice, el estado de la batería y el estilo de conducción.',
    avisoCrucero:
      'La velocidad de crucero es la velocidad que puedes mantener de forma sostenida sin agotar la batería antes de lo previsto. No es la velocidad máxima del motor.',
    avisoLegal:
      'Esta calculadora es orientativa. WKF no se responsabiliza de las consecuencias de las decisiones tomadas a partir de sus estimaciones. Consulta siempre los datos del fabricante de tu motor y tu batería.',
    configuracion: 'Configuración actual',
    modoMaxima: 'Máxima autonomía',
    modoCrucero: 'Crucero',
    bloqueoTitulo: 'Faltan datos del kayak',
    bloqueoTexto:
      'El kayak activo no tiene eslora o manga registradas. La pestaña de autonomía necesita esos datos para calcular la velocidad de crucero. Edítalo en Ajustes → Mis kayaks y vuelve a intentarlo.',
  },

  modelos: {
    label: 'Modelo',
    ecmwf: 'ECMWF',
    gfs: 'GFS',
    icon: 'ICON',
    harmonie: 'Harmonie',
    auto: 'Automático',
    noDisponible: 'No disponible en esta zona',
    cambiadoAuto: 'Cambiado automáticamente a ECMWF por cobertura.',
    fallback: 'El modelo seleccionado no responde. Usando {{modelo}}.',
    tutorial:
      'Puedes cambiar el modelo meteorológico desde la pantalla de Previsión. Por defecto se usa el Automático, que elige el mejor modelo según la zona.',
  },

  navegacion: {
    tab: 'Navegación',
    addWaypoint: 'Waypoint',
    subtab: {
      waypoints: 'Waypoints',
      rutas: 'Rutas',
      navegar: 'Navegar',
      importar: 'Archivos',
    },
    vistas: {
      mapa: 'Mapa',
      lista: 'Lista',
    },
    vistaMapa: 'Mapa',
    vistaLista: 'Lista',
    cambiarMapa: 'Cambiar mapa',
    wip: 'En construcción. Esta pantalla estará disponible en las próximas fases.',
    empty: {
      waypoints:
        'Todavía no tienes waypoints. Pulsa "+ Waypoint" y toca el mapa para colocar el primero.',
      rutas:
        'Todavía no tienes rutas. Pulsa "+ Ruta" y toca los waypoints que quieras unir.',
      capas: 'Todavía no has importado ninguna capa.',
    },
    modocolocar: 'Toca el mapa para colocar el waypoint',
    creado: '{{nombre}} guardado',
    actualizado: '{{nombre}} actualizado',
    errorGuardar: 'Error al guardar el waypoint',
    errorUbicacion: 'No se pudo obtener tu ubicación para centrar el mapa.',
    acciones: {
      centrar: 'Centrar en el mapa',
      renombrar: 'Renombrar',
      compartir: 'Compartir',
      borrar: 'Borrar',
      navegar: 'Navegar a este waypoint',
      navegarRuta: 'Navegar esta ruta',
      navegarTrack: 'Navegar este track',
      navegarPoligono: 'Navegar a este polígono',
      navegarLinea: 'Navegar a esta línea',
      mover: 'Mover waypoint',
      asignarColor: 'Asignar color',
      opciones: 'Opciones',
    },
    renombrar: {
      titulo: 'Renombrar waypoint',
      label: 'Nombre',
      guardar: 'Guardar',
      cancelar: 'Cancelar',
    },
    compartir: {
      titulo: 'Compartir waypoint',
      intro: 'Elige el formato del archivo que quieres descargar.',
      json: 'JSON (WKF)',
      jsonDesc: 'Para volver a importarlo en WKF en otro dispositivo.',
      gpx: 'GPX (estándar)',
      gpxDesc: 'Para abrirlo en Google Earth, Garmin BaseCamp y otras apps.',
    },
    borrar: {
      confirmar: '¿Borrar este waypoint?',
      cancelar: 'Cancelar',
      borrar: 'Borrar',
    },
    lista: {
      vacia:
        'Todavía no tienes waypoints. Pulsa "+ Waypoint" y toca el mapa para colocar el primero.',
      cargando: 'Cargando…',
    },
    rutas: {
      addRuta: 'Ruta',
      prefijoNombre: 'Ruta',
      necesitaDosWaypoints:
        'Necesitas al menos 2 waypoints para crear una ruta.',
      modoSeleccion:
        'Toca los waypoints en el mapa para añadirlos a la ruta, en orden.',
      guardarRuta: 'Guardar ruta ({{count}})',
      creada: '{{nombre}} creada',
      errorGuardar: 'Error al guardar la ruta',
      waypointsCount: '{{count}} waypoints',
      lista: {
        vacia:
          'Todavía no tienes rutas. Pulsa "+ Ruta" y toca los waypoints que quieras unir.',
      },
      crear: {
        titulo: 'Guardar ruta',
        resumen: 'Vas a guardar una ruta con {{count}} waypoints.',
        nombreLabel: 'Nombre de la ruta',
        guardar: 'Guardar',
        cancelar: 'Cancelar',
        minimoDos: 'Necesitas al menos 2 waypoints para crear una ruta.',
      },
      renombrar: {
        titulo: 'Renombrar ruta',
        label: 'Nombre',
        guardar: 'Guardar',
        cancelar: 'Cancelar',
      },
      avisoBorrado: {
        titulo: 'Waypoint en uso',
        cuerpo:
          '"{{nombre}}" está en {{count}} ruta(s). Si lo borras, se quitará de esas rutas. Las rutas seguirán existiendo con los demás waypoints.',
        cancelar: 'Cancelar',
        confirmar: 'Borrar igual',
      },
    },
    tracks: {
      convertirEnRuta: 'Convertir en ruta',
      renombrar: {
        titulo: 'Renombrar track',
      },
    },
    importar: {
      elegirArchivo: 'Elegir archivo',
      procesando: 'Procesando…',
      formatosSoportados: 'Formatos soportados: GPX, KML, KMZ y JSON de WKF.',
      resumenWaypoints: '{{count}} waypoint(s) importado(s).',
      resumenRutas: '{{count}} ruta(s) importada(s).',
      resumenBloques: '{{count}} bloque(s) de capas importado(s).',
      descartados:
        '{{count}} elemento(s) descartado(s) por estar mal formados.',
      errorPrefijo: 'No se ha podido importar:',
      capasImportadas: 'Capas importadas',
      bloqueResumen: '{{capas}} capa(s) · {{elementos}} elemento(s)',
      bloqueDuplicado: 'Este archivo ya estaba importado. No se ha duplicado.',
      activarTodas: 'Activar todas',
      desactivarTodas: 'Desactivar todas',
    },
    settings: {
      title: 'Navegación',
      umbral: 'Umbral de llegada al waypoint',
      umbralAyuda:
        'Distancia a la que se considera que has llegado al waypoint actual y salta al siguiente. Entre 20 y 50 metros.',
      umbralMetros: 'metros',
      norteArriba: 'Norte arriba en el mapa',
      sonidoLlegada: 'Pitido al llegar',
      vibracionLlegada: 'Vibración al llegar',
    },
    cambiarDestino: 'Cambiar destino',
    centrar: 'Centrar mapa',
    parar: 'Parar',
    sinDestino:
      'No hay ningún waypoint o ruta seleccionada. Vuelve a la lista y pulsa «Navegar».',
    volverLista: 'Ir a waypoints',
    llegada: '¡Has llegado al waypoint!',
    estadoGPS: {
      activo: 'GPS activo',
      buscando: 'Buscando señal',
      error: 'GPS no disponible',
      inactivo: 'GPS inactivo',
    },
    gps: {
      permisoDenegado: 'GPS denegado. Navegando en modo manual.',
      noDisponible: 'GPS no disponible. Navegando en modo manual.',
      sinSenal: 'Sin señal de GPS tras 30 s. Puedes pasar a modo manual.',
    },
    manual: {
      titulo: 'Modo manual',
      intro:
        'Introduce tu rumbo y velocidad a mano. La distancia al waypoint queda congelada.',
      rumbo: 'Rumbo verdadero (grados, 0-360)',
      velocidad: 'Velocidad (nudos)',
      proa: 'Proa del kayak (punto cardinal)',
      aplicar: 'Aplicar',
      boton: 'Modo manual',
    },
    track: {
      empezar: 'Empezar a grabar',
      pausar: 'Pausar track',
      reanudar: 'Reanudar track',
      guardarTitulo: '¿Guardar el track?',
      guardarIntro:
        'Puedes guardarlo para repetir esta ruta otro día, o tirarlo si no te interesa.',
      nombreLabel: 'Nombre del track',
      guardar: 'Guardar track',
      tirar: 'Tirar track',
      guardado: 'Track guardado',
      errorGuardar: 'Error al guardar el track.',
    },
    guardarPosicion: {
      boton: 'Guardar posición actual',
      sinGps:
        'No se puede guardar la posición: sin GPS o con una sola lectura.',
      guardado: '{{nombre}} guardado',
      error: 'Error al guardar la posición.',
    },
    elemento: {
      poligono: 'Polígono',
      linea: 'Línea',
      punto: 'Punto',
      poligonoImportado: 'Polígono importado',
      lineaImportada: 'Línea importada',
    },
    destinoPoligono: 'Polígono',
    destinoLinea: 'Línea',
    etiquetaPoligono: 'Polígono',
    etiquetaLinea: 'Línea',
    poligonosImportados: 'Polígonos importados',
    trackVacioAviso: 'Este track está vacío. No se puede navegar.',
    moverAviso: 'Arrastra el waypoint a su nueva posición',
    colorActualizado: 'Color actualizado',
    verticeActualizado: 'Vértice actualizado',
    trackBorrado: 'Track borrado',
    errorConvertirTrack: 'No se pudo convertir el track en ruta',
    carpetas: {
      titulo: 'Carpetas',
      crear: 'Nueva carpeta',
      renombrar: 'Renombrar carpeta',
      borrar: 'Borrar carpeta',
      borrarConfirmar: '¿Borrar la carpeta "{{nombre}}"? Los waypoints se moverán a "Sin carpeta".',
      sinCarpeta: 'Sin carpeta',
      moverA: 'Mover a carpeta',
      nombreLabel: 'Nombre de la carpeta',
      moverBoton: 'Mover a carpeta',
    },
    pwa: {
      instalar: 'Instalar',
      tituloInstalar: 'Instalar aplicación en tu dispositivo',
      tituloIos: 'Instalar en iPhone o iPad',
      tituloModalIos: 'Instalar en iPhone / iPad',
      instruccionesIos: '1. Toca el botón <strong>Compartir</strong> (icono de cuadrado con flecha hacia arriba) en la barra de Safari.<br /><br />2. Desplázate hacia abajo y selecciona <strong>Añadir a pantalla de inicio</strong>.',
      entendido: 'Entendido',
    },
    changelog: {
      whatsNew: '🚀 ¡Novedades en WKF!',
      history: '📜 Historial de Mejoras',
      whatsNewSub: 'Conoce las últimas mejoras añadidas en esta versión.',
      historySub: 'Registro completo de actualizaciones y cambios de la aplicación.',
      actual: 'Actual',
      features: '✨ Nuevas Funciones',
      improvements: '⚡ Mejoras',
      fixes: '🐛 Correcciones',
      entendido: 'Entendido',
    },
  },
};

export type StringsSchema = typeof stringsEs;
// src/i18n/strings.es.ts