// Configuración de ESLint (flat config) recomendada por Next.js 16.
// - core-web-vitals: reglas de Next, React y React Hooks; las que afectan a
//   las Core Web Vitals se tratan como errores.
// - typescript: reglas de typescript-eslint para el código TS del proyecto.
// Se ejecuta con `pnpm lint` (Next 16 eliminó `next lint`).
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTypescript,
  // Carpetas generadas que no se analizan.
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
