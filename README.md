# RIMAC Technical Test

Prueba técnica frontend para el flujo de cotización de Seguro Salud Flexible de RIMAC. La aplicación permite ingresar datos del responsable de pago, consumir la información del usuario, elegir para quién cotizar, listar planes disponibles según edad, aplicar descuento cuando corresponde y mostrar un resumen final.

- Demo: [https://rimac-technical-test.netlify.app/](https://rimac-technical-test.netlify.app/)
- Repositorio: [https://github.com/elliotgaramendi/rimac-technical-test](https://github.com/elliotgaramendi/rimac-technical-test)

## Quick Start

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

La aplicación quedará disponible en:

```bash
http://localhost:5173
```

> Este proyecto usa `pnpm` exclusivamente.

## Environment

Crear `.env.local` tomando como base `.env.example`:

```env
VITE_BACKEND_API_URL=https://rimac-front-end-challenge.netlify.app/api
```

La URL base se usa para consumir:

- `/user.json`
- `/plans.json`

## Stack

- React 19
- Vite
- TypeScript
- Tailwind CSS 4
- shadcn/ui
- React Router DOM
- Zustand con persist
- TanStack Query
- Axios
- React Hook Form
- Zod
- Lucide React
- date-fns
- Swiper
- react-helmet-async
- Vitest + Testing Library

## Scripts

```bash
pnpm dev
pnpm build
pnpm preview
pnpm lint
pnpm test
pnpm test:watch
```

- `pnpm dev`: levanta el entorno local.
- `pnpm build`: ejecuta typecheck y genera el build de producción.
- `pnpm preview`: sirve localmente el build generado.
- `pnpm lint`: ejecuta ESLint.
- `pnpm test`: ejecuta tests en modo run.
- `pnpm test:watch`: ejecuta Vitest en modo watch.

## Arquitectura

La estructura separa responsabilidades por dominio y capa:

```txt
src/
  app/providers      # Providers globales
  routes             # Router, rutas protegidas y scroll restoration
  pages              # Páginas principales
  components         # UI base, layout y componentes de insurance
  services           # Axios client, servicios REST y adapters
  store              # Estado global persistente
  schemas            # Schemas Zod
  types              # Tipos de dominio y API
  utils              # Funciones puras
  constants          # Rutas, URLs y mensajes
  styles             # Tokens visuales
```

La UI, el consumo de datos, las reglas de negocio y el estado global están desacoplados para que el flujo sea fácil de mantener y defender en entrevista.

## Flujo funcional

### Home `/`

- Muestra landing con formulario.
- Valida con React Hook Form + Zod.
- Usa valores iniciales para DNI, documento y celular.
- Consume `/user.json`.
- Guarda `user` y `formData` en Zustand.
- Navega a `/plans`.

### Plans `/plans`

- Ruta protegida: requiere datos del formulario y usuario.
- Consume `/plans.json` con TanStack Query.
- Calcula edad desde `birthDay` con `date-fns`.
- Filtra planes donde `userAge <= plan.age`.
- No muestra planes hasta elegir tipo de cotización.
- Aplica 5% de descuento para “Para alguien más”.
- Usa Swiper para el carrusel responsive.
- Guarda el plan seleccionado y navega a `/summary`.

### Summary `/summary`

- Ruta protegida: requiere plan seleccionado.
- Muestra datos del formulario, datos obtenidos del API y plan elegido.
- Mantiene información al refrescar gracias a Zustand persist.

### 404

- Cualquier ruta inexistente muestra una página 404 dentro de React Router.
- El fallback SPA de Netlify evita que rutas directas rompan en producción.

## Manejo de estado

El estado global vive en Zustand y se persiste en `localStorage`.

Se guarda:

- Datos del formulario.
- Usuario obtenido desde API.
- Tipo de cotización seleccionado.
- Plan seleccionado.

El botón volver de Plans ejecuta `reset()` para limpiar el flujo y permitir probar la protección de rutas. En Summary, volver regresa a Plans conservando el estado.

## Consumo de APIs

La capa de datos está separada en:

- `api.client.ts`: cliente Axios con `baseURL` desde `VITE_BACKEND_API_URL`.
- `user.service.ts`: obtiene usuario.
- `plans.service.ts`: obtiene planes.
- `insurance.adapter.ts`: normaliza y valida respuestas externas.

Los adapters permiten tolerar cambios razonables del backend, como variantes `lastName` / `last_name` o `birthDay` / `birth_day`, sin filtrar esas diferencias al resto de la app.

## Rutas protegidas

Las rutas se centralizan en `constants/routes.ts`.

- `/plans`: requiere applicant data.
- `/summary`: requiere plan seleccionado.
- `*`: muestra 404.

Si falta estado requerido, `ProtectedRoute` redirige automáticamente a `/`.

## Validaciones

El formulario se valida con Zod:

- Documento requerido.
- DNI exactamente de 8 dígitos.
- Celular exactamente de 9 dígitos.
- Política de privacidad obligatoria.
- Comunicaciones comerciales obligatorias.

Las validaciones corren aunque los campos tengan valores prellenados.

## Seguridad básica

- Inputs validados con Zod.
- Errores de API mostrados como mensajes genéricos.
- Links externos con `target="_blank"` y `rel="noopener noreferrer"`.
- No se exponen detalles técnicos al usuario final.
- Dependencias acotadas al alcance de la prueba.
- Estado persistido limitado a datos necesarios del flujo.

## Design System

El proyecto usa Tailwind CSS 4 con configuración CSS-first y tokens en CSS variables.

Los tokens principales viven en `src/styles/theme.css` y se exponen como utilities Tailwind mediante `@theme inline`.

shadcn/ui se usa como base de componentes. Los componentes generados se mantienen simples y la personalización se aplica desde composición y `className`.

## Testing

La base de tests usa Vitest + Testing Library.

Cobertura incluida:

- `calculateAge`
- `calculateDiscount`
- `insuranceFormSchema`
- render básico de `SummaryCard`

Ejecutar:

```bash
pnpm test
```

## Deploy en Netlify

Configuración usada:

- Build command: `pnpm build`
- Publish directory: `dist`
- Environment variable: `VITE_BACKEND_API_URL`

El archivo `public/_redirects` contiene:

```txt
/* /index.html 200
```

Esto permite que rutas como `/plans` y `/summary` funcionen al refrescar o abrir directamente desde el navegador.

## Decisiones técnicas

- **Zustand sobre Redux**: estado pequeño, persistente y de bajo boilerplate.
- **TanStack Query**: manejo de loading, error y cache para data fetching remoto.
- **Adapters de API**: frontera clara entre contrato externo y dominio interno.
- **Tailwind 4 CSS-first**: tokens centralizados y utilities consistentes.
- **Vitest sobre Playwright**: tests rápidos y suficientes para esta etapa.
- **Sin Docker**: Vite + pnpm cubren el setup local con menos fricción.

## Mejoras futuras

- Agregar pruebas e2e con Playwright.
- Añadir reporte de cobertura.
- Configurar CI con lint, build y tests.
- Mejorar code splitting para reducir el warning de chunk size.
- Pulir detalles pixel-perfect contra Figma.
- Ampliar auditoría de accesibilidad.
- Agregar analytics o monitoreo de errores si fuera producto real.
- Dockerizar para ambiente de staging o producción.
