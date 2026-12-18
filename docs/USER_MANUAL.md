# Manual de usuario · Portafolio de Heri Espinosa

Este manual tiene tres partes:

1. **Para visitantes:** cómo recorrer el sitio.
2. **Para el dueño del sitio:** cómo instalarlo, cambiar el contenido y publicarlo.
3. **Solución de problemas.**

Cada proceso está en pasos numerados para poder seguirlo, o narrarlo en un video, de principio a fin.

---

## Parte 1 · Uso del sitio

### 1.1 Recorrer la página

1. Al abrir el sitio aparece la presentación: nombre, cargo, una breve introducción y cuatro cifras destacadas.
2. Detrás del contenido hay una nube de partículas. Al bajar por la página cambia de forma según la sección: un núcleo en la presentación, una base de datos en Proyectos, un nudo en Experiencia y Stack, y una onda en Contacto.
3. La barra superior lleva a cada sección: Sobre mí, Proyectos, Experiencia y Stack. El botón **Contacto** baja directamente al final.

### 1.2 Cambiar de idioma

1. Pulse el botón **EN** de la barra superior para ver el sitio en inglés.
2. En la versión en inglés, el botón dice **ES** y vuelve al español.
3. Cada idioma tiene su propia dirección: `/` en español y `/en` en inglés. Se pueden compartir por separado.

### 1.3 Contactar

1. En la sección Contacto, pulse **Copiar correo**. El botón confirma con «Correo copiado».
2. Si el navegador no permite copiar, el botón muestra «No se pudo copiar». En ese caso, el correo está escrito en la misma sección.
3. También hay enlaces a LinkedIn y GitHub.

### 1.4 Accesibilidad

1. Al pulsar **Tab** por primera vez aparece el enlace «Saltar al contenido», que evita recorrer el menú.
2. Todos los elementos interactivos muestran un contorno naranja al recibir el foco del teclado.
3. Si el sistema tiene activada la opción de **reducir movimiento**, la página quita las animaciones y la nube de partículas cambia de forma sin transiciones.
4. La nube de partículas es decorativa: los lectores de pantalla la ignoran.

### 1.5 Equipos con poca potencia gráfica

1. El sitio mide si el equipo mueve la animación con fluidez.
2. Si no llega a 40 imágenes por segundo, pasa solo a un **modo ligero**: la nube cambia de forma de golpe y los paneles translúcidos dejan de desenfocar el fondo.
3. El modo ligero dura hasta cerrar la pestaña. No hay que hacer nada.

---

## Parte 2 · Mantenimiento del sitio

### 2.1 Requisitos

- Node.js 22.13 o superior.
- pnpm 9 o superior (el lockfile usa el formato 9).
- Git, para descargar el repositorio.

### 2.2 Instalar y ejecutar en local

1. Abra una terminal en la carpeta del proyecto.
2. Instale las dependencias:

   ```bash
   pnpm install
   ```

3. Copie el archivo de ejemplo de variables de entorno y llámelo `.env`. En local puede dejar `NEXT_PUBLIC_SITE_URL` vacía.
4. Arranque el servidor de desarrollo:

   ```bash
   pnpm dev
   ```

5. Abra `http://localhost:3000` para ver el español y `http://localhost:3000/en` para el inglés. Los cambios en el código se ven al guardar.

### 2.3 Cambiar el contenido

Todo el texto del perfil está en dos archivos, uno por idioma:

- `src/content/profile.es.ts` (español)
- `src/content/profile.en.ts` (inglés)

Pasos:

1. Abra el archivo del idioma que quiere cambiar.
2. Edite el texto entre comillas. Por ejemplo, para cambiar el cargo, modifique `headline`.
3. Para añadir un proyecto, copie un bloque de la lista `projects`, péguelo y cambie sus datos. El campo `slug` solo admite minúsculas, números y guiones.
4. Repita el cambio en el otro idioma para que ambos digan lo mismo.
5. El correo, el teléfono y los enlaces a redes son iguales en los dos idiomas. Se cambian una sola vez en `src/content/shared.ts`.
6. Los textos fijos de la interfaz (menú, botones, título de la página) están en `src/i18n/ui.ts`.
7. Compruebe que todo es válido:

   ```bash
   pnpm build
   ```

   Si un dato está mal (un campo vacío, un enlace sin `https://`, cinco cifras en lugar de cuatro), el build se detiene e indica qué campo revisar.

### 2.4 Cambiar la foto

1. Prepare una foto cuadrada en JPG. Con 480×480 píxeles es suficiente.
2. Reemplace `public/photo.jpg` con el mismo nombre.
3. La foto aparece en la barra superior, en Sobre mí y en la imagen que se ve al compartir el enlace.

### 2.5 Revisar antes de publicar

Ejecute estos cuatro comandos. Todos deben terminar sin errores:

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm audit
```

`pnpm install` muestra un aviso de dependencias pares de ESLint. Es conocido y no afecta (ver [TECHNICAL.md](TECHNICAL.md), sección 2.7).

### 2.6 Publicar en Vercel

1. Suba los cambios a la rama principal del repositorio. Vercel despliega solo.
2. La primera vez, en Vercel, abra el proyecto y vaya a **Settings → Environment Variables**.
3. Cree la variable `NEXT_PUBLIC_SITE_URL` con el dominio definitivo, por ejemplo `https://heriespinosa.dev`, sin barra final.
4. Vuelva a desplegar para que la variable se aplique.
5. Si no define la variable, el sitio usa el dominio de producción que Vercel asigna al proyecto. Defínala cuando tenga un dominio propio.

### 2.7 Comprobar el SEO después de publicar

1. Abra `https://su-dominio/robots.txt`. Debe mostrar la línea `Sitemap:` con su dominio.
2. Abra `https://su-dominio/sitemap.xml`. Debe listar `/` y `/en`.
3. Para ver la vista previa que se mostrará al compartir el enlace, pegue la URL en el **LinkedIn Post Inspector**. Debe aparecer la tarjeta con la foto, el nombre y el cargo.
4. Para revisar los datos estructurados, pegue la URL en el **Schema Markup Validator** (validator.schema.org) o en la **Prueba de resultados enriquecidos** de Google. Deben aparecer `WebSite`, `ProfilePage` y `Person` sin errores.
5. En **Google Search Console**, añada el dominio y envíe la dirección del sitemap.

### 2.8 Vista previa estática

Para generar una copia estática del sitio, sin servidor:

```bash
PREVIEW_EXPORT=1 pnpm build
```

El resultado queda en la carpeta `out/`. Solo sirve para vistas previas: la versión publicada en Vercel usa el build normal, que añade las cabeceras de seguridad.

---

## Parte 3 · Solución de problemas

| Síntoma | Causa probable | Qué hacer |
|---|---|---|
| El build falla con `ZodError` y el nombre de un campo | Un dato del perfil no cumple el esquema | Corregir ese campo en `profile.es.ts` o `profile.en.ts` |
| El build falla con «NEXT_PUBLIC_SITE_URL debe ser una URL http(s) válida» | La variable tiene un valor mal escrito | Usar el formato `https://dominio.com` |
| La URL canónica o el sitemap muestran `localhost` | Build hecho fuera de Vercel sin `NEXT_PUBLIC_SITE_URL` | Definir la variable antes de `pnpm build` |
| Al compartir en LinkedIn se ve una imagen vieja | LinkedIn guarda la vista previa en caché | Volver a inspeccionar la URL en el Post Inspector |
| No aparece la nube de partículas | El navegador no tiene WebGL o lo tiene desactivado | Es el comportamiento previsto: queda el fondo con degradado |
| La nube cambia de forma de golpe | El equipo pasó al modo ligero | Es lo previsto. Para volver a probar el modo completo, cierre la pestaña y abra el sitio de nuevo |
| Quiero ver el modo ligero en un equipo potente | — | En la consola del navegador, ejecutar `sessionStorage.setItem("scene:lite", "1")` y recargar |
| `pnpm lint` falla con «Invalid project directory» | Se está usando un script antiguo con `next lint` | Comprobar que en `package.json` el script es `"lint": "eslint ."` |

---

Ing. Heri Espinosa
