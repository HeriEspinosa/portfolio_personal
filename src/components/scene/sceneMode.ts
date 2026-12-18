/**
 * Modos de render de la escena de fondo.
 *
 * - "full":   animación continua (deriva, rotación y reacción al puntero) en cada frame.
 * - "lite":   se activa sola si el equipo no sostiene la animación continua. La forma
 *             cambia en un único frame al cambiar de sección; en reposo no se dibuja nada.
 * - "static": prefers-reduced-motion. Se dibuja igual que "lite", pero por preferencia
 *             del usuario, no por rendimiento.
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
