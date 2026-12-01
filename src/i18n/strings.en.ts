// src/i18n/strings.en.ts
// WKF — Strings en inglés.
// Fase 21: mismas claves que el bloque ES.

import type { StringsSchema } from './strings.es.ts';

export const stringsEn: StringsSchema = {
  app: {
    name: 'WKF',
    tagline: 'World Kayak Fishing',
    salir: 'Do you want to exit WKF?',
  },

  common: {
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    close: 'Close',
    back: 'Back',
    add: 'Add',
    loading: 'Loading…',
    refresh: 'Refresh',
    retry: 'Retry',
    copy: 'Copy',
    copied: 'Copied',
    yes: 'Yes',
    no: 'No',
    ok: 'OK',
    error: 'Error',
    search: 'Search',
    searching: 'Searching…',
    unnamed: 'Unnamed',
    optional: 'optional',
    all: 'All',
  },

  firstrun: {
    welcome: 'Welcome to WKF',
    intro:
      'Your kayak and shore fishing logbook. No accounts, no cloud, no hassle. Everything stays on your device.',
    addFirstSpot: 'Add your first spot',
    step1Title: 'Step 1 — Language',
    step1Body:
      'Choose the language you want to use WKF in. You can change it later from Settings.',
    step2Title: 'Step 2 — Units',
    step2Body:
      'Choose the unit you want to see each value in. You can change it later from Settings.',
    step3Title: 'Step 3 — Your kayak (optional)',
    step3Body:
      'If you want, select the kayak you use. If not, WKF will use a default one and you can change it any time.',
    step4Title: 'Step 4 — Fishing spot',
    step4Body:
      'Mark your first fishing spot on the map. You can add more later from the Spots tab.',
    step4Skip: 'Not now',
    step4Add: 'Pick on map',
    start: 'Start',
    next: 'Next',
    back: 'Back',
    skip: 'Skip',
    progress: '{{step}} / {{total}}',
  },

  unidades: {
    title: 'Units',
    viento1: 'Wind',
    ola: 'Wave',
    temperatura: 'Temperature',
    presion: 'Pressure',
    corriente: 'Current',
    distancia: 'Distance',
    visibilidad: 'Visibility',
    precipitacion: 'Precipitation',
    kmh: 'Kilometres per hour (km/h)',
    kt: 'Knots (kt)',
    mph: 'Miles per hour (mph)',
    ms: 'Metres per second (m/s)',
    m: 'Metres (m)',
    ft: 'Feet (ft)',
    celsius: 'Celsius (°C)',
    fahrenheit: 'Fahrenheit (°F)',
    hpa: 'Hectopascals (hPa)',
    inhg: 'Inches of mercury (inHg)',
    mbar: 'Millibars (mbar)',
    km: 'Kilometres (km)',
    mi: 'Miles (mi)',
    nmi: 'Nautical miles (nmi)',
    mm: 'Millimetres (mm)',
    in: 'Inches (in)',
    note: 'Kayak spec sheets are always shown in metric.',
  },

  home: {
    counter: '{{count}} / {{max}}',
    activeSpots: 'Active spots {{count}}/{{max}}',
    empty: {
      title: 'No spots yet',
      subtitle: 'When you add your first spot, it will appear here.',
    },
    noSpots: 'No spots yet',
    addSpot: 'Add spot',
    limitReached: 'Limit of 6 spots reached',
    today: 'Today',
    tomorrow: 'Tomorrow',
    dayAfter: 'Day after',
    dayN: 'Day +{{n}}',
    card: {
      noData: 'No data',
      stale: 'Stale data',
      updatedAgo: 'Updated {{min}} min ago',
      updatedNow: 'Updated just now',
      refresh: 'Refresh',
      loading: 'Loading…',
      error: 'Load error',
      staleWarning: '⚠️ Data from {{min}} min ago. Refresh when you can.',
    },
  },

  prevision: {
    noSpots: 'Add a spot to see the forecast.',
    maxWave: 'Max wave',
    maxWind: 'Max wind',
    clima: 'Weather',
    marCruzada: 'Warning',
    legendWaves: '— Wave',
    legendWind: '┄ Wind',
    legendDrift: '┈ Drift',
    legendActivity: '▮ Activity',
    legendSun: '│ Sun',
    legendMoon: '│ Moon',
    legendTwilight: '│ Civil twilight',
  },

  map: {
    newSpot: 'NEW SPOT',
    editSpot: 'EDIT SPOT',
    spotName: 'Spot name',
    spotNamePlaceholder: 'Give it a name',
    searching: 'Searching…',
    unnamed: 'Unnamed',
    tapToPlace: 'Tap the map to place the spot',
    coordinates: 'Coordinates',
  },

  verdict: {
    favorable: 'Favorable',
    acceptable: 'Acceptable',
    demanding: 'Demanding',
    advisedAgainst: 'Advised against',
    triggeringFactor: 'Triggering factor',
    seeAllFactors: 'See all factors',
    appliedThreshold: 'Threshold: {{kayak}} · {{zone}}',
    appliedThresholdPrefix: 'Threshold:',
    launch: {
      title: 'Launch / landing',
      safe: 'Safe',
      watch: 'Watch',
      hard: 'Hard',
      noGo: 'No go',
    },
  },

  factors: {
    waveHeight: 'Wave height',
    waveHeightTotal: 'Total height',
    waveHeightWind: 'Wind wave',
    waveHeightSwell: 'Swell',
    olaFondo: 'Swell',
    olaViento: 'Wind wave',
    deriva: 'Drift',
    racha: 'Gust',
    clima: 'Weather',
    wavePeriod: 'Period',
    waveDirection: 'Wave direction',
    windSpeed: 'Wind',
    windSpeedKn: 'Wind (kt)',
    windSpeedKmh: 'Wind (km/h)',
    windGusts: 'Gusts',
    windGustsKn: 'Gusts (kt)',
    windGustsKmh: 'Gusts (km/h)',
    windDirection: 'Wind direction',
    temperature: 'Temperature',
    apparentTemperature: 'Feels like',
    seaTemperature: 'Sea temperature',
    seaTemperature10m: 'Water at 10 m',
    seaTemperatureBottom: 'Bottom water',
    precipitation: 'Precipitation',
    precipitationProbability: 'Precip. prob.',
    cloudCover: 'Cloud cover',
    visibility: 'Visibility',
    weatherCode: 'Condition',
    pressure: 'Pressure',
    pressureTrend: 'Trend',
    seaLevel: 'Tide',
    seaLevelTrend: 'Trend',
    current: 'Current',
    currentKn: 'Current (kn)',
    currentKmh: 'Current (km/h)',
    currentDirection: 'Direction',
    fishActivity: 'Fish activity',
    date: 'Date',
    sunrise: 'Sunrise',
    solarNoon: 'Solar noon',
    sunset: 'Sunset',
    twilightAstro: 'Astro tw.',
    twilightNautical: 'Naut. tw.',
    twilightCivil: 'Civil tw.',
    moonPhase: 'Phase',
    moonAge: 'Age',
    moonIllum: 'Illum.',
    moonrise: 'Moonrise',
    moonTransit: 'Transit',
    moonset: 'Moonset',
    periodoSeco: 'Dry Period',
    ciclo: 'Cycle',
    sets: 'Sets',
    olasPorSet: 'Waves/Set',
  },

  tabs: {
    spots: 'Spots',
    forecast: 'Forecast',
    settings: 'Settings',
    waves: 'Waves',
    wind: 'Wind',
    weather: 'Weather',
    air: 'Temperatures',
    barometer: 'Barometer',
    activity: 'Activity',
    sun: 'Sun',
    moon: 'Moon',
    tides: 'Tides',
  },

  tabsHelp: {
    show: 'How to read this table',
    waves:
      'TOTAL HEIGHT is the significant wave height (average of the highest one-third). WIND WAVE is generated by local wind, short and steep. SWELL is generated by distant storms, long and rolling. The PERIOD is the time between waves: less than 5 s means steep, easily breaking waves; over 8 s means gentle, navigable waves. DIRECTION indicates where the waves come from. Wind waves and swell can come from different directions and combine into cross seas, the most uncomfortable condition for a kayak.',
    wind:
      'Wind is shown in knots (kt) and km/h (km/h). Knots are the standard marine unit. GUSTS are sudden wind peaks; they can be 50% stronger than average and are what capsizes kayaks. When a gust exceeds 30 km/h it is highlighted in neon red. DIRECTION is where the wind blows from, not where it is going. An offshore wind blows out to sea and is the most dangerous. An onshore wind pushes toward shore. A cross-shore wind complicates lateral paddling.',
    weather:
      'The icon summarizes sky conditions based on WMO codes. CLOUD COVER is the percentage of sky covered. PRECIPITATION is rainfall in mm per hour and PROBABILITY is the chance of rain. VISIBILITY is the distance at which an object can be seen: below 2 km is fog, leading to disorientation and rescue difficulties. Below 0.5 km you should not launch.',
    air:
      'TEMPERATURE is air temperature at 2 m. APPARENT TEMP is what the body feels factoring in wind and humidity: with strong wind it can feel many degrees colder. SEA SURFACE TEMP (SST) determines survival time in the event of a capsize. Below 15 °C hypothermia is a real danger within an hour. Below 10 °C a drysuit is required.',
    barometer:
      'Atmospheric PRESSURE in hPa measures the weight of air. Normal sea-level values range between 1013 and 1020 hPa. TREND is the change over the last 3 hours. A sharp drop (over 2.5 hPa in 3 h) is highlighted in red and usually warns of a rapid storm system, strong winds, and rain. A fast rise signals improving conditions. High, steady pressure is a good sign.',
    activity:
      'CURRENT is water speed in knots and its direction. Under 0.4 kn the water is almost slack and fish move less. Between 0.4 and 1.4 kn is the ideal range for drifting or trolling. Above 1.4 kn drift is fast and makes holding position difficult. FISH ACTIVITY scales from 0 to 10 combining moon, sunrise/sunset, and pressure: higher values indicate time slots with greater strike likelihood.',
    sun:
      'SUNRISE and SUNSET mark the sun’s rising and setting. SOLAR NOON is the moment the sun reaches its highest point, which does not match 12:00 on the clock. TWILIGHTS are periods of dim light before sunrise and after sunset. Civil goes to -6° sun elevation: light is still visible. Nautical to -12°: the horizon is visible. Astronomical to -18°: complete darkness. Twilights are high-activity periods for many species.',
    moon:
      'PHASE indicates the visible shape of the moon. AGE is the number of days since the new moon. ILLUMINATION is the percentage of illuminated disk. New and full moons produce the largest tides (spring tides) and often coincide with peak fish activity. Moonrise and moonset mark appearance and disappearance, while TRANSIT is its highest point. These times are prime solunar periods.',
    tides:
      'TIDE is the change in sea level. In the Mediterranean the tidal range is only 20–40 cm and barely noticeable. In the Atlantic and Bay of Biscay it can reach 3–4 m, and in Brittany 6–12 m. TREND indicates how much the tide rises or falls in one hour. A change of over 0.08 m in an hour is highlighted in red because it indicates significant tidal current, affecting kayak drift. In large-tide areas tidal current can exceed 3 knots.',
  },

  settings: {
    title: 'Settings',
    unitsSection: 'Units',
    unitsSectionDesc: 'Choose the unit you want to see each value in.',
    language: 'Language',
    languageEs: 'Español',
    languageEn: 'English',
    theme: 'Theme',
    themeDark: 'Dark',
    themeLight: 'Light',
    kayak: 'My kayak',
    kayakCategory: 'Kayak category',
    kayakCategoryA: 'A — Offshore, demanding conditions',
    kayakCategoryB: 'B — Advanced coastal',
    kayakCategoryC: 'C — Standard coastal',
    kayakCategoryD: 'D — Sheltered waters',
    kayakCategoryAssumed: 'No category configured. C is applied by default.',
    zones: 'Zone',
    zoneMed: 'Mediterranean',
    zoneAtlantic: 'Atlantic',
    zonePacific: 'Pacific',
    zoneOther: 'Other',
    tabsVisibility: 'Visible tabs',
    tabLocked: 'Fixed',
    tutorial: 'Tutorial',
    tutorialRestart: 'Watch the tutorial again',
    tutorialExtended: 'Full tutorial',
    data: 'Data',
    exportJson: 'Export data (JSON)',
    importJson: 'Import data (JSON)',
    clearAll: 'Delete all data',
    clearAllConfirm: 'Are you sure? This cannot be undone.',
    importNavConfirm:
      'The file includes waypoints, routes, tracks, layers and folders from Navigation.\n\nPress OK to REPLACE all navigation on this device with the file\'s.\nPress Cancel to MERGE: the file\'s content is added without deleting what you already have.',
    importNavFailed:
      'The Spots and Settings part has been applied, but navigation failed. Check that the file is not damaged.',
    about: 'About',
    aboutText:
      'World Kayak Fishing (WKF). Free webapp for kayak and shore fishing. No accounts, no cloud. Everything stays on your device.',
    behindTitle: 'Behind WKF',
    behindText:
      "WKF doesn't run on a big server. It runs on a 2014 Intel Pentium G3240, two cores, no dedicated graphics. No cloud, no cluster, no DevOps team. Just one guy with an old computer and the will to make this app useful for you.\n\nIf it helps you, buy me a coffee. It helps pay the bills.",
    donate: 'Buy me a coffee',
    donateShort: 'Ko-fi',
    donateText:
      'WKF is free and ad-free. No accounts, no cloud, no companies behind it. Just one person, a modest computer, and many hours. If the app is useful to you, buy me a coffee. It is genuinely appreciated.',
    version: 'Version',
    colorTabla: 'Table colouring',
    colorTablaDesc:
      'Paints the NUMBER in each cell according to the verdict for that hour. Choose the level of colouring.',
    colorTablaNinguno: 'None (plain numbers)',
    colorTablaRojos: 'Red only',
    colorTablaRN: 'Red and orange',
    colorTablaRNA: 'Red, orange and yellow',
    colorTablaTodo: 'All colours (includes green)',
    filtroFranja: 'Filter table by active slot',
    filtroFranjaDesc:
      'When you tap a slot, the table shows only that slot\'s hours. "All" button to go back.',
    mapaSection: 'Map',
    mapaDesc: 'Choose the look of the base map.',
    mapaFiltro: 'Map filter',
    mapaFiltroDesc:
      'Choose how the map is coloured. The 🗺️ button on each map cycles through all modes.',
    mapaFiltroTactico: 'Tactical map',
    mapaFiltroTacticoDesc:
      'Black background, land in neon green. Marine instrument look.',
    mapaFiltroOsm: 'Standard OSM',
    mapaFiltroOsmDesc: 'The usual map, with its original colours.',
    mapaFiltroAzul1: 'WKF Blue 1',
    mapaFiltroAzul1Desc: 'OSM recoloured in neon cyan blue.',
    mapaFiltroAzul2: 'WKF Blue 2',
    mapaFiltroAzul2Desc: 'OSM in deeper blue, medium contrast.',
    mapaFiltroGranate1: 'WKF Garnet 1',
    mapaFiltroGranate1Desc: 'OSM in warm garnet tones.',
    mapaFiltroGranate2: 'WKF Garnet 2',
    mapaFiltroGranate2Desc: 'Saturated garnet OSM, darker.',
    mapaFiltroOscuro: 'WKF Dark',
    mapaFiltroOscuroDesc: 'Black and white OSM, high contrast.',
    estiloWaypoints: 'Waypoint style',
    estiloWaypointsDesc:
      'Choose how you want your saved waypoints to look on the map.',
    estiloWaypointsChincheta: 'WKF pin',
    estiloWaypointsPunto: 'Neon dot',
    densidadTrack: 'Track waypoint density',
    densidadTrackDesc:
      'Minimum distance between consecutive waypoints when converting a track to a route. Also affects track navigation.',
    densidadTrackPreciso: 'Precise (25 m)',
    densidadTrackFino: 'Fine (50 m)',
    densidadTrackNormal: 'Normal (100 m)',
    densidadTrackAncho: 'Wide (200 m)',
    densidadTrackLargo: 'Long (500 m)',
    densidadTrackMuyLargo: 'Very long (1000 m)',
  },

  import: {
    confirmReplace:
      'You are about to import a data file. This will REPLACE all your current spots and settings. Continue?',
    success: 'Import successful. {{count}} spots loaded.',
    error: 'The file could not be imported:',
    errors: {
      notObject: 'the file is not in the expected format.',
      wrongVersion:
        'the file version is not compatible with this WKF version.',
      spotsNotArray: 'the spot list is damaged or has too many spots.',
      spotMalformed: 'one or more spots have inconsistent data.',
      settingsMalformed: 'the settings have an unrecognised format.',
      slotsMalformed: 'the time slots in the file are not valid.',
      profileMalformed: 'the kayaker profile in the file is not valid.',
    },
  },

  tutorial: {
    title: 'Tutorial',
    intro:
      'WKF helps you decide whether it is worth going out fishing and in which part of the day. Here is how it works, no fluff.',
    step1Title: '1. Add your spots',
    step1Body:
      'A spot is a fishing area. You can have up to 6. When you create one, you mark the exact place on the map and give it a name. You can also add its shore access point, which we use to warn you about launch and landing.',
    step2Title: '2. Read the verdict',
    step2Body:
      'For each spot, WKF sums up the conditions in a per-slot verdict: Favorable, Acceptable, Demanding or Advised against. If it is Demanding or Advised against, we tell you which factor triggered the warning. The worst factor always wins, not the average.',
    step3Title: '3. Go into the detail',
    step3Body:
      'Inside a spot you have tabs with the raw data: waves, wind, weather, temperatures, barometer, current, sun, moon and tides. 7-day tables with big numbers, complete hourly data, colours according to verdict.',
    step4Title: '4. Launch warning',
    step4Body:
      'If you have configured the access point, WKF adds a specific launch and landing warning: Safe, Watch, Hard or No go. It takes into account the access type, the wave corrected at the shore, the wind and the tide.',
    step5Title: '5. No accounts, no cloud',
    step5Body:
      'WKF does not ask you to register and does not send your spots to any server. Everything lives on your device. The backup file (Settings → Data → Export data) is a JSON file that includes fishing spots, settings, your own kayaks, waypoints, routes, tracks, imported layers and folders. You can import it back on another phone or computer. When importing, if the file includes navigation, WKF will ask you whether to replace your current navigation or merge it.',
    step6Title: '6. Important warning',
    step6Body:
      'WKF is an aid, not a substitute for your judgement. Data comes from open weather models, with limited accuracy at the shore. It is not a navigation tool. Before going out to sea, always assess the real conditions and your own experience.',
    step7Title: '7. GPS navigation',
    step7Body:
      'In the Navigation tab you can save waypoints, create multi-point routes and navigate to them with your phone GPS. You can also record the track of your route to repeat it another day. If the GPS fails or permission is denied, the app switches to manual mode: you enter heading and speed by hand and the needle keeps working.',
    step8Title: '8. Forecast model',
    step8Body:
      'On the Forecast screen you can choose between several weather models: ECMWF, GFS, ICON and Harmonie. The default is Auto, which picks the best model for your spot\'s area. If the chosen model has no coverage in that area, the app stays with the previous one. If loading fails, it falls back to ECMWF without you having to do anything.',
    step9Title: '9. Wave trains and dry periods',
    step9Body:
      'At the end of the wave table you will see four columns: Dry Period, Cycle, Sets, and Waves/Set. The "Dry Period" is the number of seconds of calm between a group of strong waves and the next one. "Sets" is how many groups of big waves fit into a cycle, and "Waves/Set" is how many waves each group has. A low Dry Period (e.g. 5 seconds) means the sea is continuous and there is no rest between series: it is the worst scenario for entering or leaving the beach, because the water does not give you a break. A high Dry Period (e.g. 60 seconds) means there are wide calm gaps between trains: those are the safe moments to cross the break. Use this information together with wave height and your experience to choose the exact window to enter the water.',
    step10Title: '10. Safety tip: the launch',
    step10Body:
      'Most kayak capsizes happen at the shore, not out at sea. Before you launch, watch the beach for at least 10 minutes. Count the seconds between groups of waves (the sets). If you see a 40-60 second calm gap after a group of big waves, that is the moment to go. Do not trust it if the sea looks flat; big waves come in trains. In the table, when you see a short Dry Period and many Sets, it means the sea is very active: think twice before going out. Your kayak and your gear are worth much more than a fishing day.',
    thresholdsTitle: 'Threshold system',
    thresholdsIntro:
      'Each verdict is derived by cross-referencing your geographical zone, kayak category, kayaker profile, and current conditions. The most unfavorable factor rules: there is no averaging. If you want a detailed explanation in plain language, copy the text using the button and paste it into any AI of your choice.',
    thresholdsCopyButton: 'Copy prompt for AI',
    thresholdsCopied: 'Prompt copied',
    thresholdsPromptIA: `Hello. I am a user of WKF (World Kayak Fishing), a web app for kayak and shore fishing. I need you to explain in simple words how the safety threshold system used by the app works. Here is the summary:

VERDICTS (from best to worst):
- FAVORABLE: you can launch with confidence.
- ACCEPTABLE: you can launch, but stay alert.
- DEMANDING: experienced kayakers only with full safety gear.
- ADVISED AGAINST: you should not launch.

KAYAK CATEGORIES (WKF):
- K1: ultra-light (< 3 m), no bulkheads, low secondary stability.
- K2: light (3–3.6 m), no bulkheads.
- K3: medium (3.6–4.2 m), sit-on-top, optional rudder.
- K4: heavy (4.2–4.8 m), with watertight bulkheads and rudder.
- K5: sea kayak (> 4.8 m), closed cockpit, bulkheads and rudder.

IMPORTANT — "c" SUFFIX:
The WKF category may carry a "c" at the end (K4c instead of K4).
That "c" means the kayak has official manufacturer certification
(CE, UKCA, or equivalent). Without the "c", the kayak has no
confirmed official certification and WKF applies conservatism.
The "c" does not change the category number (K4 is K4), it only
indicates that there is an official document behind it.

EVALUATED FACTORS:
- Wind (Beaufort scale).
- Wave (significant wave height, meters).
- Wave period (seconds, shorter is worse).
- Current (knots).
- Tide (meters).

RULE: the worst factor rules. A single advised-against factor overrides the entire verdict.

SHORE ACCESS AND LAUNCH LEVELS:
- Beach, rocky shore, harbour/breakwater, other.
- Levels: SAFE, WATCH, HARD, NO GO.

SOURCES: Directive 2013/53/EU (boat categories A/B/C/D), British Canoeing, American Canoe Association (ACA), French Canoeing Federation (FFCK), Sea Kayak Italy.

Please explain all this to me as if I had little technical experience. What does each level mean, why the worst factor rules, and what should I check before launching my kayak. Finally, give me three practical tips for using the app wisely.`,
  },

  winds: {
    med: {
      N: 'Tramontana (Northerly)',
      NNE: 'Greco-Tramontana (NNE)',
      NE: 'Gregal (Northeasterly)',
      ENE: 'Greco-Levante (ENE)',
      E: 'Levante (Easterly)',
      ESE: 'Siroco-Levante (ESE)',
      SE: 'Siroco (Southeasterly)',
      SSE: 'Siroco-Ostro (SSE)',
      S: 'Ostro (Southerly)',
      SSO: 'Ostro-Libeccio (SSW)',
      SO: 'Lebeche (Southwesterly)',
      OSO: 'Poniente-Libeccio (WSW)',
      O: 'Poniente (Westerly)',
      ONO: 'Poniente-Mistral (WNW)',
      NO: 'Mistral (Northwesterly)',
      NNO: 'Tramontana-Mistral (NNW)',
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
    format: 'Coordinate format',
    dd: 'Decimal (DD)',
    dms: 'Degrees, minutes, seconds (DMS)',
    ddm: 'Degrees, decimal minutes (DDM)',
  },

  zones: {
    mediterraneo_espanol: 'Spanish Mediterranean',
    mediterraneo_frances: 'French Mediterranean',
    mediterraneo_italiano: 'Italian Mediterranean',
    mediterraneo_griego: 'Greek Mediterranean',
    mediterraneo_turco: 'Turkish Mediterranean',
    mediterraneo_norteafricano: 'North African Mediterranean',
    mar_marmara: 'Sea of Marmara',
    mar_adriatico: 'Adriatic Sea',
    mar_egeo: 'Aegean Sea',
    mar_negro: 'Black Sea',
    atlantico_norte_espanol: 'Spanish North Atlantic',
    atlantico_portugues: 'Portuguese Atlantic',
    atlantico_frances_bretana: 'French Atlantic (Brittany)',
    canal_mancha: 'English Channel',
    mar_irlanda: 'Irish Sea',
    mar_celtico: 'Celtic Sea',
    atlantico_britanico: 'British Atlantic',
    mar_noruega: 'Norwegian Sea',
    mar_barents_sur: 'Barents Sea (south)',
    mar_baltico: 'Baltic Sea',
    mar_del_norte: 'North Sea',
    islandia: 'Iceland',
    azores: 'Azores',
    madeira: 'Madeira',
    canarias: 'Canary Islands',
    pacifico_americano: 'American Pacific',
    pacifico_washington: 'Washington Pacific',
    columbia_britanica: 'British Columbia',
    alaska_sur: 'South Alaska',
    atlantico_canadiense: 'Canadian Atlantic',
    atlantico_usa_maine_massachusetts: 'US Atlantic (Maine, Massachusetts)',
    atlantico_usa_carolinas_florida: 'US Atlantic (Carolinas, Florida)',
    golfo_mexico: 'Gulf of Mexico',
    grandes_lagos: 'Great Lakes',
    chesapeake_long_island: 'Chesapeake, Long Island',
    pacifico_mexicano: 'Mexican Pacific',
    golfo_california: 'Gulf of California',
    pacifico_centroamericano: 'Central American Pacific',
    caribe_mexicano: 'Mexican Caribbean',
    caribe_insular: 'Insular Caribbean',
    caribe_sur: 'Southern Caribbean',
    pacifico_sudamericano: 'South American Pacific',
    atlantico_sudamericano: 'South American Atlantic',
    patagonia_pacifico: 'Patagonia Pacific',
    patagonia_atlantico: 'Patagonia Atlantic',
    costa_este_australia: 'East Coast Australia',
    costa_sur_australia: 'South Coast Australia',
    costa_oeste_australia: 'West Coast Australia',
    costa_norte_australia: 'North Coast Australia',
    nueva_zelanda: 'New Zealand',
    papua_nueva_guinea: 'Papua New Guinea',
    fiyi: 'Fiji',
    polinesia_francesa: 'French Polynesia',
    japon_pacifico: 'Japan Pacific',
    japon_mar_japon: 'Japan Sea of Japan',
    corea_sur: 'South Korea',
    china_costera: 'Coastal China',
    taiwan: 'Taiwan',
    hong_kong: 'Hong Kong',
    vietnam: 'Vietnam',
    tailandia_golfo: 'Thailand (Gulf)',
    tailandia_andaman: 'Thailand (Andaman)',
    malasia_peninsular: 'Peninsular Malaysia',
    malasia_borneo: 'Malaysian Borneo',
    indonesia_bali: 'Indonesia (Bali)',
    indonesia_java: 'Indonesia (Java)',
    indonesia_sumatra: 'Indonesia (Sumatra)',
    indonesia_sulawesi: 'Indonesia (Sulawesi)',
    indonesia_flores: 'Indonesia (Flores)',
    filipinas: 'Philippines',
    india: 'India',
    sri_lanka: 'Sri Lanka',
    maldivas: 'Maldives',
    emiratos_arabes_unidos: 'United Arab Emirates',
    oman: 'Oman',
    mar_rojo: 'Red Sea',
    marruecos_atlantico: 'Atlantic Morocco',
    sahara_occidental: 'Western Sahara',
    senegal: 'Senegal',
    costa_marfil: 'Ivory Coast',
    ghana: 'Ghana',
    nigeria: 'Nigeria',
    camerun: 'Cameroon',
    angola: 'Angola',
    namibia: 'Namibia',
    sudafrica_atlantico: 'South Africa Atlantic',
    sudafrica_indico: 'South Africa Indian',
    mozambique: 'Mozambique',
    tanzania: 'Tanzania',
    kenia: 'Kenya',
    somalia: 'Somalia',
    eritrea: 'Eritrea',
    mar_rojo_africano: 'African Red Sea',
    madagascar: 'Madagascar',
    mauricio: 'Mauritius',
    reunion: 'Réunion',
    seychelles: 'Seychelles',
    mar_artico: 'Arctic Sea',
    groenlandia_sur: 'South Greenland',
  },

  access: {
    title: 'Sea access',
    playa: 'Beach',
    roca: 'Rock',
    puerto_escollera: 'Harbour / breakwater',
    otro: 'Other',
    add: 'Add access',
    none: 'No access configured',
    proposed: 'Access proposed automatically',
    dragToAdjust: 'Drag to adjust',
  },

  kayak: {
    title: 'Kayak',
    sinKayakAviso: 'No kayak configured · category C by default',
    sinKayakCorto: 'No kayak',
    myKayaks: 'My kayaks',
    select: 'Select kayak',
    search: 'Search kayak',
    searchPlaceholder: 'Brand or model',
    viewSpec: 'View spec sheet',
    notFound: 'Not found in catalogue',
    addCustom: 'Add kayak manually',
    certificado: 'Certified',
    certificadoSiWkf: 'Yes (according to WKF technical report)',
    certificadoNoWkf: 'No (according to WKF technical report)',
    certNotaPie:
      'WKF does not verify kayak certifications individually. The information comes from an internal project technical report. If your kayak shows different data on the manufacturer plate or manual, manufacturer data always prevails. The WKF category may carry a "c" at the end (K4c). That "c" means the kayak has official manufacturer certification (CE, UKCA or equivalent). Without the "c", the kayak has no confirmed official certification and WKF applies conservatism.',
    verificado: 'Verified',
    noCertificado: 'Not certified',
    brand: 'Brand',
    model: 'Model',
    length: 'Length (m)',
    beam: 'Beam (m)',
    volume: 'Volume (L)',
    hull: 'Hull type',
    sitOnTop: 'Sit-on-top',
    rudder: 'Rudder',
    bulkheads: 'Bulkheads',
    capacity: 'Load capacity (kg)',
    propulsion: 'Propulsion',
    propulsionPaddle: 'Paddle',
    propulsionFin: 'Fin drive',
    propulsionProp: 'Propeller drive',
    category: 'WKF category',
    directiveCategory: 'Directive 2013/53/EU category',
    noCertNote: 'Not certified model. WKF applies conservatism.',
    assumptionNote: 'Assumed category: {{cat}}.',
    techoAbsoluto: 'Absolute ceiling',
    sinTecho: 'Exempt from Directive (paddle kayak)',
    fuente: 'Source',
    peso: 'Weight',
    pesoFabricante: 'Manufacturer',
    pesoDistribuidor: 'Distributor',
    pesoEstimado: 'Estimated',
    certificaciones: 'Certifications',
    certCE: 'CE (Directive 2013/53/EU)',
    certUKCA: 'UKCA',
    certUSCG: 'USCG',
    certABYC: 'ABYC',
    certNMMA: 'NMMA',
    certASNZS: 'AS/NZS 4999',
    certJCI: 'JCI',
    certISO12217: 'ISO 12217',
    certISO14946: 'ISO 14946',
    certISO10087: 'ISO 10087',
    miKayakPropio: 'My own kayak',
    addKayakPropio: 'Add own kayak',
    editKayakPropio: 'Edit own kayak',
    deleteKayakPropio: 'Delete this kayak',
    editadoBadge: 'Edited',
    campoMarca: 'Brand',
    campoModelo: 'Model',
    campoEslora: 'Length (m)',
    campoManga: 'Beam (m)',
    campoCasco: 'Hull type',
    campoAutovaciable: 'Sit-on-top',
    campoTimon: 'Rudder',
    campoCompartimentos: 'Bulkheads',
    campoCapacidad: 'Load capacity (kg)',
    campoPropulsion: 'Propulsion',
    campoPeso: 'Kayak weight (kg)',
    campoPesoAyuda:
      'Optional. If left blank, WKF will estimate the weight by category ({{peso}} kg for your kayak).',
    guardarKayakPropio: 'Save kayak',
    cancelar: 'Cancel',
    limiteKayaksPropios: 'Limit of 2 own kayaks reached',
    categoriaDeducida: 'Category deduced automatically: {{cat}}',
    categoriaDeducidaAyuda:
      'WKF deduces the category from the technical features. In case of doubt, it applies conservatism (lower category).',
    kayakPropioNoCertificado:
      'This is an own kayak. It is not officially certified. WKF applies conservatism.',
    manualTitulo: 'How to enter your own kayak',
    manualPaso1:
      '1. Brand and model. Write whatever you want. It does not have to be a commercial model. If your kayak is hand-made, write the name you know it by.',
    manualPaso2:
      '2. Length and beam. Measure in metres. If you do not know them exactly, round to the nearest centimetre. Length is measured bow to stern along the keel line. Beam is the maximum width of the hull.',
    manualPaso3:
      '3. Hull type. V if the bow cuts water at a marked angle. U if rounded. Flat if the bottom is flat. If in doubt, choose U.',
    manualPaso4:
      '4. Sit-on-top. Tick Yes if your kayak has scupper holes and does not flood when capsized. Tick No if it has a closed cockpit.',
    manualPaso5:
      '5. Rudder. Tick Yes if it has a rudder or retractable skeg. Tick No if it does not.',
    manualPaso6:
      '6. Bulkheads. Tick Yes if your kayak has sealed chambers at bow, stern or both. Tick No if it does not.',
    manualPaso7:
      '7. Load capacity. The maximum weight recommended by the manufacturer. If you do not know it, leave 150 kg.',
    manualPaso8:
      '8. Propulsion. Paddle, fin drive or propeller drive. Choose the one you use.',
    manualCategoriaAviso:
      'WKF automatically deduces your kayak category from the data you entered. If you are unsure about any field, WKF applies the most conservative criterion and assigns a lower category. This is for safety.',
    manualCerrar: 'Understood',
    responsabilidadTitulo: 'Liability notice',
    responsabilidadTexto:
      'WKF is a decision aid. It does not replace your judgement as skipper. The category of your own kayak is deduced by you from the characteristics you declare. WKF does not certify or verify this kayak. The decision to go out to sea is yours and so is the responsibility. Before launching, assess the real conditions and your own experience.',
    responsabilidadAceptar: 'I have read and understood',
  },

  perfil: {
    title: 'My kayaker profile',
    experience: 'Experience',
    experienceNovel: 'Novice (under 1 year)',
    experiencePrincipiante: 'Beginner (1-2 years)',
    experienceIntermedio: 'Intermediate (2-5 years)',
    experienceAvanzado: 'Advanced (5-10 years)',
    experienceExperto: 'Expert (over 10 years)',
    peso: 'Kayaker weight',
    pesoAyuda:
      'Used to calculate range and total weight of the setup. A heavier kayaker gets less speed and less range with the same motor and battery.',
    pesoEquipo: 'Equipment weight',
    pesoEquipoAyuda:
      'Total weight of the gear you carry on board: boxes, rods, outboard motor, anchors, etc. Used to calculate range and total weight of the setup.',
    equipment: 'Equipment',
    equipmentVhf: 'VHF radio',
    equipmentRemoRepuesto: 'Spare paddle',
    equipmentRopaSeca: 'Dry suit',
    equipmentCompartimentos: 'Bulkheads',
    disclaimer:
      'WKF cannot verify this information. We take your word for it. The decision is yours.',
    motorTitulo: 'Electric motor',
    motorDescripcion:
      'If you use an electric motor on your kayak, float tube or canoe, choose the model. WKF will estimate range and cruising speed.',
    motorSinMotor: 'No motor',
    motorDelCatalogo: 'From catalogue',
    motorPersonalizado: 'Custom',
    motorCampoEmpuje: 'Thrust (lbs)',
    motorCampoVoltaje: 'Voltage (V)',
    motorCampoAmperaje: 'Cruising amperage (A)',
    motorCampoAmperajeAyuda:
      'If you do not know, leave blank. WKF will estimate it from the thrust.',
    motorBateriaTitulo: 'Battery',
    motorBateriaDescripcion:
      'Choose the type and characteristics of your battery. The battery matters as much as the motor for range.',
    motorBateriaQuimica: 'Chemistry',
    motorBateriaLitio: 'Lithium (LiFePO4)',
    motorBateriaAGM: 'Lead-acid (AGM)',
    motorBateriaGel: 'Gel',
    motorBateriaCapacidad: 'Capacity (Ah)',
    motorBateriaPeso: 'Weight (kg)',
  },

  franjas: {
    title: 'Day slots',
    add: 'Add slot',
    name: 'Name',
    start: 'Start',
    end: 'End',
    default: 'Default slot',
    personalized: 'This spot uses its own slots',
    useGlobal: 'Use global slots',
    personalize: 'Personalise for this spot',
    globalNotice: 'This spot uses the global slots.',
  },

  detalle: {
    editSpot: 'Edit spot',
    coords: 'Coordinates',
    coordsCopied: 'Coordinates copied',
    depth: 'Depth',
    depthUnit: 'm',
    noDepth: 'No data',
    copyCoords: 'Tap to copy',
    editName: 'Edit name',
    saveName: 'Save name',
    filterBySlot: 'Filter by slot',
    showAll: 'Show all',
  },

  errores: {
    refreshFailed:
      'Could not update data. Please try again in a few minutes.',
    networkError: 'No connection or server not responding.',
    apiError: 'The API returned an error.',
    apiQuota: 'API limit reached. Try again later.',
    unknown: 'Something went wrong.',
    geocoder: 'We could not find that place. Try another name.',
    noAccess: 'No sea access',
  },

  embarcacion: {
    selector: {
      titulo: 'Craft for this spot',
      subtitulo:
        'Choose which kayak or belly boat evaluates conditions for this spot.',
    },
    asignar: 'Assign craft',
    cambiar: 'Change craft',
  },

  privacidad: { note: 'No personal data leaves your device.' },

  marcruzada: {
    titulo: 'CROSS SEA',
    intro:
      'There are two wave systems coming from different directions. That is called cross sea.',
    cuerpo1:
      'In a cross sea, the kayak takes hits from two angles. The peaks of one wave and the other add up from time to time, and the kayak pitches and rolls at the same time. It is uncomfortable, tiring, and a single lapse can capsize you.',
    cuerpo2:
      'If you go out in a cross sea, take extreme care. Do not stray far from the coast. Keep the kayak bow into one of the two wave systems at all times. And if the sea gets worse, turn back before the situation becomes complicated.',
    criterio:
      'A cross sea warning is issued when the wind wave and the swell each exceed 0.3 m and come from directions separated by more than 60°.',
  },

  autonomia: {
    tab: 'Range',
    avisoExperimental:
      'This is an experimental estimate. Actual range depends on wind, current, total weight, propeller efficiency, battery health, and driving style.',
    avisoCrucero:
      'Cruising speed is the speed you can maintain sustainably without draining the battery earlier than planned. It is not the motor’s maximum speed.',
    avisoLegal:
      'This calculator is for guidance only. WKF is not responsible for decisions made based on these estimates. Always consult the manufacturer data for your motor and battery.',
    configuracion: 'Current configuration',
    modoMaxima: 'Maximum range',
    modoCrucero: 'Cruising',
    bloqueoTitulo: 'Kayak data missing',
    bloqueoTexto:
      'The active kayak has no length or beam registered. The range tab needs those data to calculate cruising speed. Edit it in Settings → My kayaks and try again.',
  },

  modelos: {
    label: 'Model',
    ecmwf: 'ECMWF',
    gfs: 'GFS',
    icon: 'ICON',
    harmonie: 'Harmonie',
    auto: 'Auto',
    noDisponible: 'Not available in this area',
    cambiadoAuto: 'Automatically switched to ECMWF due to coverage.',
    fallback: 'The selected model is not responding. Using {{modelo}}.',
    tutorial:
      'You can change the weather model from the Forecast screen. Auto is used by default, which picks the best model for the area.',
  },

  navegacion: {
    tab: 'Navigation',
    addWaypoint: 'Waypoint',
    subtab: {
      waypoints: 'Waypoints',
      rutas: 'Routes',
      navegar: 'Navigate',
      importar: 'Files',
    },
    vistas: {
      mapa: 'Map',
      lista: 'List',
    },
    vistaMapa: 'Map',
    vistaLista: 'List',
    cambiarMapa: 'Change map',
    wip: 'Under construction. This screen will be available in upcoming phases.',
    empty: {
      waypoints:
        'You have no waypoints yet. Press "+ Waypoint" and tap the map to place your first one.',
      rutas:
        'You have no routes yet. Press "+ Route" and tap the waypoints you want to link.',
      capas: 'You have not imported any layers yet.',
    },
    modocolocar: 'Tap the map to place the waypoint',
    creado: '{{nombre}} saved',
    actualizado: '{{nombre}} updated',
    errorGuardar: 'Error saving waypoint',
    errorUbicacion: 'Could not get your location to center the map.',
    acciones: {
      centrar: 'Center on map',
      renombrar: 'Rename',
      compartir: 'Share',
      borrar: 'Delete',
      navegar: 'Navigate to this waypoint',
      navegarRuta: 'Navigate this route',
      navegarTrack: 'Navigate this track',
      navegarPoligono: 'Navigate to this polygon',
      navegarLinea: 'Navigate to this line',
      mover: 'Move waypoint',
      asignarColor: 'Assign color',
      opciones: 'Options',
    },
    renombrar: {
      titulo: 'Rename waypoint',
      label: 'Name',
      guardar: 'Save',
      cancelar: 'Cancel',
    },
    compartir: {
      titulo: 'Share waypoint',
      intro: 'Choose the file format you want to download.',
      json: 'JSON (WKF)',
      jsonDesc: 'To import it back into WKF on another device.',
      gpx: 'GPX (standard)',
      gpxDesc: 'To open it in Google Earth, Garmin BaseCamp and other apps.',
    },
    borrar: {
      confirmar: 'Delete this waypoint?',
      cancelar: 'Cancel',
      borrar: 'Delete',
    },
    lista: {
      vacia:
        'You have no waypoints yet. Press "+ Waypoint" and tap the map to place your first one.',
      cargando: 'Loading…',
    },
    rutas: {
      addRuta: 'Route',
      prefijoNombre: 'Route',
      necesitaDosWaypoints:
        'You need at least 2 waypoints to create a route.',
      modoSeleccion:
        'Tap waypoints on the map to add them to the route, in order.',
      guardarRuta: 'Save route ({{count}})',
      creada: '{{nombre}} created',
      errorGuardar: 'Error saving route',
      waypointsCount: '{{count}} waypoints',
      lista: {
        vacia:
          'You have no routes yet. Press "+ Route" and tap the waypoints you want to link.',
      },
      crear: {
        titulo: 'Save route',
        resumen: 'You are about to save a route with {{count}} waypoints.',
        nombreLabel: 'Route name',
        guardar: 'Save',
        cancelar: 'Cancel',
        minimoDos: 'You need at least 2 waypoints to create a route.',
      },
      renombrar: {
        titulo: 'Rename route',
        label: 'Name',
        guardar: 'Save',
        cancelar: 'Cancel',
      },
      avisoBorrado: {
        titulo: 'Waypoint in use',
        cuerpo:
          '"{{nombre}}" is in {{count}} route(s). If you delete it, it will be removed from those routes. The routes will keep the other waypoints.',
        cancelar: 'Cancel',
        confirmar: 'Delete anyway',
      },
    },
    tracks: {
      convertirEnRuta: 'Convert to route',
      renombrar: {
        titulo: 'Rename track',
      },
    },
    importar: {
      elegirArchivo: 'Choose file',
      procesando: 'Processing…',
      formatosSoportados: 'Supported formats: GPX, KML, KMZ and WKF JSON.',
      resumenWaypoints: '{{count}} waypoint(s) imported.',
      resumenRutas: '{{count}} route(s) imported.',
      resumenBloques: '{{count}} layer block(s) imported.',
      descartados: '{{count}} item(s) discarded due to malformed data.',
      errorPrefijo: 'Could not import:',
      capasImportadas: 'Imported layers',
      bloqueResumen: '{{capas}} layer(s) · {{elementos}} item(s)',
      bloqueDuplicado:
        'This file was already imported. It has not been duplicated.',
      activarTodas: 'Enable all',
      desactivarTodas: 'Disable all',
    },
    settings: {
      title: 'Navigation',
      umbral: 'Waypoint arrival threshold',
      umbralAyuda:
        'Distance at which you are considered to have reached the current waypoint and it jumps to the next one. Between 20 and 50 metres.',
      umbralMetros: 'metres',
      norteArriba: 'North up on the map',
      sonidoLlegada: 'Beep on arrival',
      vibracionLlegada: 'Vibration on arrival',
    },
    cambiarDestino: 'Change destination',
    centrar: 'Center map',
    parar: 'Stop',
    sinDestino:
      'No waypoint or route selected. Go back to the list and press "Navigate".',
    volverLista: 'Go to waypoints',
    llegada: 'You have reached the waypoint!',
    estadoGPS: {
      activo: 'GPS active',
      buscando: 'Searching for signal',
      error: 'GPS unavailable',
      inactivo: 'GPS inactive',
    },
    gps: {
      permisoDenegado: 'GPS denied. Navigating in manual mode.',
      noDisponible: 'GPS unavailable. Navigating in manual mode.',
      sinSenal: 'No GPS signal after 30 s. You can switch to manual mode.',
    },
    manual: {
      titulo: 'Manual mode',
      intro:
        'Enter your heading and speed manually. Distance to the waypoint is frozen.',
      rumbo: 'True heading (degrees, 0-360)',
      velocidad: 'Speed (knots)',
      proa: 'Kayak bow (cardinal point)',
      aplicar: 'Apply',
      boton: 'Manual mode',
    },
    track: {
      empezar: 'Start recording',
      pausar: 'Pause track',
      reanudar: 'Resume track',
      guardarTitulo: 'Save the track?',
      guardarIntro:
        'You can save it to repeat this route another day, or discard it if you are not interested.',
      nombreLabel: 'Track name',
      guardar: 'Save track',
      tirar: 'Discard track',
      guardado: 'Track saved',
      errorGuardar: 'Error saving the track.',
    },
    guardarPosicion: {
      boton: 'Save current position',
      sinGps: 'Cannot save the position: no GPS or single reading available.',
      guardado: '{{nombre}} saved',
      error: 'Error saving the position.',
    },
    elemento: {
      poligono: 'Polygon',
      linea: 'Line',
      punto: 'Point',
      poligonoImportado: 'Imported polygon',
      lineaImportada: 'Imported line',
    },
    destinoPoligono: 'Polygon',
    destinoLinea: 'Line',
    etiquetaPoligono: 'Polygon',
    etiquetaLinea: 'Line',
    poligonosImportados: 'Imported polygons',
    trackVacioAviso: 'This track is empty. Cannot navigate.',
    moverAviso: 'Drag the waypoint to its new position',
    colorActualizado: 'Color updated',
    verticeActualizado: 'Vertex updated',
    trackBorrado: 'Track deleted',
    errorConvertirTrack: 'Could not convert the track to a route',
    carpetas: {
      titulo: 'Folders',
      crear: 'New folder',
      renombrar: 'Rename folder',
      borrar: 'Delete folder',
      borrarConfirmar: 'Delete the folder "{{nombre}}"? Waypoints will be moved to "No folder".',
      sinCarpeta: 'No folder',
      moverA: 'Move to folder',
      nombreLabel: 'Folder name',
      moverBoton: 'Move to folder',
    },
    pwa: {
      instalar: 'Install',
      tituloInstalar: 'Install application on your device',
      tituloIos: 'Install on iPhone or iPad',
      tituloModalIos: 'Install on iPhone / iPad',
      instruccionesIos: '1. Tap the <strong>Share</strong> button (square icon with upward arrow) in the Safari toolbar.<br /><br />2. Scroll down and select <strong>Add to Home Screen</strong>.',
      entendido: 'Understood',
    },
    changelog: {
      whatsNew: "🚀 What's New in WKF!",
      history: '📜 Improvement History',
      whatsNewSub: 'Check out the latest improvements added in this version.',
      historySub: 'Complete log of updates and application changes.',
      actual: 'Current',
      features: '✨ New Features',
      improvements: '⚡ Improvements',
      fixes: '🐛 Bug Fixes',
      entendido: 'Understood',
    },
  },
};
// src/i18n/strings.en.ts