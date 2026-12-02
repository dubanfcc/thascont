Entendido, el archivo `README.md` no existe aún. Voy a crearlo ahora con toda la documentación, incluyendo la guía para agregar nuevos clientes.

**Write `./README.md`**
```markdown
# Multi-Client Astro Landing Factory

Fábrica de landing pages estáticas diseñada para múltiples clientes utilizando **Astro**, **Tailwind CSS** y despliegue en **Cloudflare Pages**.

## 🚀 Características

- **Multi-Cliente:** Una configuración centralizada que soporta múltiples proyectos mediante variables de entorno (`CLIENT`).
- **Rutas Inyectadas:** Sincronización automática de `sitemap` y `robots.txt` por cliente.
- **Componentes Reutilizables:** Header, Footer, Formularios y Estilos globales estandarizados.
- **Estilos:** Uso estricto de *Poppins* (B1), paleta de marca y *Phosphor Icons*.
- **Optimización:** Build optimizado con `esbuild` y `sharp` para imágenes WebP.

## 📦 Instalación

1. Clona el repositorio.
2. Instala las dependencias:
   ```bash
   pnpm install
   ```
3. Configura las variables de entorno (ver sección **Desarrollo**).

## 🏗️ Estructura del Proyecto

```
.
├── src/
│   ├── components/      # Componentes compartidos (Nav, Hero, Form, etc.)
│   ├── layouts/         # BaseLayout, etc.
│   ├── pages/           # Estructura por cliente
│   │   └── vital-veterinaria/
│   │       ├── index.astro
│   │       ├── content.ts
│   │       ├── brief.md
│   │       └── assets/
│   └── styles/          # Global.css, Tailwind config
├── pages/               # Plantilla base general (opcional)
├── incoming/            # Imágenes de origen (originales)
├── public/              # Archivos estáticos globales
├── astro.config.mjs     # Configuración con hook `clientRoute()`
├── tailwind.config.mjs  # Estilos globales
└── package.json
```

## 🆕 Cómo Agregar un Nuevo Cliente

Para crear una landing para un nuevo cliente, sigue estos pasos:

### 1. Crear la Carpeta del Cliente
Crea una nueva carpeta dentro de `src/pages/` con el nombre del cliente (ej. `barberia-central`).

```bash
src/pages/nuevo-cliente/
```

### 2. Copiar la Estructura del Cliente Base
Copia los archivos de `vital-veterinaria` (o el cliente base que uses) dentro de la nueva carpeta:
- `index.astro`
- `content.ts`
- `brief.md`
- `seo.json`
- `assets/` (si tiene fotos específicas)

### 3. Rellenar la Información
- **`brief.md`**: Ingresa los datos del negocio (NAP, servicios, horarios).
- **`content.ts`**: Actualiza el objeto `content` con el texto específico del cliente.
- **`seo.json`**: Ajusta el `site` y la ruta de la imagen OG.

### 4. Configurar el Entorno
Al trabajar con múltiples clientes, **es obligatorio** definir la variable de entorno `CLIENT` para que la configuración de Astro y los scripts sepan qué proyecto estamos construyendo.

#### Windows (PowerShell)
```powershell
$env:CLIENT='nuevo-cliente'
pnpm build
# o
pnpm dev
```

#### Linux / macOS
```bash
CLIENT=nuevo-cliente pnpm build
# o
CLIENT=nuevo-cliente pnpm dev
```

### 5. Desplegar en Cloudflare Pages
Para producción, usa la variable de entorno `CLIENT` en tu configuración de Cloudflare Pages:
- **Environment Variable:** `CLIENT`
- **Value:** `nuevo-cliente`
- **Build Command:** `pnpm build:vital` (o el script correspondiente)
- **Output Directory:** `dist`

## 🛠️ Scripts Disponibles

- `pnpm dev` / `pnpm dev:vital` - Inicia servidor de desarrollo.
- `pnpm build` / `pnpm build:vital` - Genera la carpeta `dist` optimizada para producción.
- `pnpm onlyBuiltDependencies` - Reinstala dependencias de build (`sharp`, `esbuild`).

## 📝 Notas Técnicas

- **Estilo:** No se permiten fuentes como *Nunito* (solo *Poppins*).
- **Imágenes:** Las imágenes deben estar en `incoming/` o `assets/` y ser optimizadas automáticamente.
- **Inyección de Rutas:** Se utiliza el hook `clientRoute()` en `astro:config:setup` para manejar la inyección de rutas dinámicas.
```

Para abrir landing cliente `vital-veterinaria`:

### Opción recomendada — dev server
```powershell
pnpm dev:vital
```

Luego abre:

```text
http://localhost:4321/
```

### Si ya hiciste build — preview
```powershell
$env:CLIENT="vital-veterinaria"
pnpm preview
```

Luego abre:

```text
http://localhost:4321/
```

### Importante
No abras `dist/index.html` con doble clic. Astro usa rutas absolutas tipo `/_astro/...`, y en `file://` pueden fallar assets/CSS.

Rutas disponibles normalmente:

```text
/
/privacidad/
/terminos/
/404
```

Si `pnpm` no existe, ejecuta antes:

```powershell
corepack enable
```

Si quieres que yo inicie servidor/abra navegador, cambia a **Act mode**.