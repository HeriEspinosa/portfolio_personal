/**
 * Modos de render de la escena de fondo.
 *
 * - "full":   animación continua (deriva, rotación y reacción al puntero) en cada frame.
 * - "lite":   solo se dibuja mientras la escena transiciona entre secciones; en reposo
 *             no se generan frames. Se activa si el equipo no sostiene la animación continua.
 * - "static": movimiento reducido; la forma cambia sin interpolar y solo se redibuja al
 *             cambiar de sección.
 */
export type SceneMode = "full" | "lite" | "static";

const LITE_STORAGE_KEY = "scene:lite";

/**
 * Indica si en esta sesión ya se detectó que el equipo no sostiene el modo "full".
 * Se recuerda para no repetir la medición al cambiar de idioma (recarga completa).
 */
export function readLitePreference(): boolean {
  try {
    return window.sessionStorage.getItem(LITE_STORAGE_KEY) === "1";
  } catch {
    // sessionStorage puede estar bloqueado (modo privado estricto): se vuelve a medir.
    return false;
  }
}

/** Guarda en la sesión que la escena debe usar el modo "lite". */
export function persistLitePreference(): void {
  try {
    window.sessionStorage.setItem(LITE_STORAGE_KEY, "1");
  } catch {
    // Sin almacenamiento solo se pierde el recuerdo entre recargas; el modo se aplica igual.
  }
}
