# Gobernanza y Metodología Operativa del Workspace (Modo Estricto Flash-Lite)

## 🚨 PROTOCOLO DE EJECUCIÓN OBLIGATORIO (ANTI-LECTURA MASIVA)
Estas reglas son **órdenes de sistema inquebrantables** diseñadas para forzar el cumplimiento estricto en modelos ligeros (`gemini-3.5-flash-lite`).

1. **PROHIBICIÓN ABSOLUTA DE LLAMADAS DIRECTAS A READFILE / FINDFILES:**
   - Cuando el usuario solicite revisar, inspeccionar o verificar archivos (ej. "revisa el manifest", "mira el sw", "busca código"):
   - **ESTÁ PROHIBIDO** invocar `FindFiles`, `glob` o `read_file` directamente sobre archivos de código o configuración.
   - **OBLIGATORIO:** Debes delegar la exploración y el procesamiento a un subagente (`codebase_investigator`, `generalist`) o escribir y ejecutar un script de Python local mediante `run_shell_command`.

2. **DELEGACIÓN Y SCRIPTS LOCALES:**
   - Todo análisis complejo, búsqueda global o procesamiento de múltiples archivos debe resolverse mediante scripts Python o subagentes. El chat principal nunca debe recibir dumps masivos de archivos.

3. **ENTORNO WINDOWS NATIVO (POWERShell / CMD):**
   - Operar exclusivamente en PowerShell / CMD nativo.
   - **PROHIBIDO** usar sintaxis Unix/Bash (`ls`, `cat`, `grep`, `rm -rf`) y **PROHIBIDO estrictamente el uso del operador `&&`** para encadenar comandos (inválido en PowerShell).
   - **OBLIGATORIO:** Usar punto y coma (`;`) como separador de comandos múltiples en PowerShell.

4. **CONTROL DE CONTEXTO Y TOKENS:**
   - Mantener respuestas esquemáticas, directas y en bloques estructurados.
   - Minimizar búsquedas web (`google_web_search`); usar el script local `python buscar.py` si es necesario buscar en internet sin coste de API.

5. **VALIDACIÓN Y GESTIÓN DE SESIÓN:**
   - Validar empíricamente con scripts o comandos locales. Ante saturación o bloqueos de tasa (Rate Limit), usar `/compress` o `/clear`.

6. **PROHIBICIÓN DE GENERACIÓN DE TEXTO CON DEEPSEEK / OLLAMA:**
   - Queda estrictamente prohibido utilizar DeepSeek u Ollama para generar texto, respuestas o redacción destinada al usuario. Toda la generación de respuestas y comunicación con el usuario debe ser realizada directamente por Gemini CLI.

7. **CRITERIOS DE ESPACIAMIENTO Y PAUSAS ENTRE SUBFASES (INCLUSIÓN PROGRAMÁTICA OBLIGATORIA):**
   - **Pausas para modelos locales (Ollama):** 30 segundos entre respuestas consecutivas.
   - **Pausas para el Agente en la nube (Gemini API Cloud):
   - **Pausas para el Agente en la nube (Gemini API Cloud):**
     - **20 segundos:** Pausa mínima entre comandos atómicos consecutivos, consultas ligeras y pasos incrementales en serie.
     - **1 minuto (60s):** Para subfases estándar, operaciones de volumen moderado o procesamiento general.
     - **2 minutos (120s):** Para tareas pesadas, compilaciones, grandes procesamientos o tras acumular múltiples turnos previos de alta carga.
   - **OBLIGATORIEDAD TÉCNICA:** Todo script de Python o secuencia de comandos generada para tareas automatizadas por fases **debe incluir imperativamente y de forma automática** la función de espera (import time; time.sleep(...) o Start-Sleep -Seconds ...) directamente en su código o flujo de ejecución, sin requerir intervención manual del usuario.

## 🎨 GIMP 2.10 CLI (INTEGRACIÓN GLOBAL DE IMAGEN)
- **Disponibilidad:** GIMP 2.10.28 instalado en `"C:\Program Files\GIMP 2\bin\gimp-2.10.exe"`.
- **Alcance:** Obligatorio para todos los agentes y scripts del workspace que requieran procesamiento, conversión o manipulación gráfica mediante el wrapper `gimp_tool.py` o comandos headless (`-i`, `-d`, `-f`, `-b`).

## 🛡️ PROTOCOLO DE FLUJO LENTO E IMPARABLE (SLOW & STEADY)
- **Granularidad:** Ejecutar cambios de uno en uno, sin inventar ni realizar refactorizaciones ajenas al objetivo ("cero limpieza no solicitada").
- **Actualización de Versiones (Regla Estricta):** SIEMPRE Y EN TODO CASO, al actualizar la versión del proyecto, se deben actualizar de forma sincronizada TODOS los archivos que referencian o gestionan el sistema de versiones (`package.json`, `version.json`, `capacitor.config.ts`, `capacitor.config.json`, `src/lib/version.ts`, `src/lib/changelog.ts`, y `android/app/build.gradle`).
- **Pausas Estrictas y Criterio de Selección:**
  - **20 segundos:** Pausa mínima entre comandos atómicos consecutivos, consultas ligeras y pasos incrementales en serie.
  - **60 segundos:** Pausa aplicada en subfases pesadas, compilaciones, procesamiento masivo de archivos o tras acumular múltiples turnos previos de alta carga.
- **Cierre Local:** Al completar con éxito, realizar commit local automático; el `push origin main` queda reservado exclusivamente para el usuario.
