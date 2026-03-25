# AnatomyVrWeb

Tutor interactivo de anatomía con **React**, **React Three Fiber**, **Three.js** y **Tailwind CSS**.

## Requisitos

- Node.js 18+

## Uso

### Windows: si `npm` o `node` “no se reconocen”

Node puede estar instalado pero **fuera del PATH** de la terminal. Opciones:

1. **Cerrar Cursor por completo y volver a abrirlo** (y abrir una terminal nueva) tras haber añadido `C:\Program Files\nodejs` al PATH del usuario.
2. **Sin tocar el PATH:** en el Explorador de archivos, entra en la carpeta del proyecto y **ejecuta en este orden** (doble clic):
   - `instalar.bat` — instala dependencias
   - `iniciar.bat` — arranca el servidor

### Línea de comandos (cuando `npm` ya funciona)

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite (normalmente `http://localhost:5173`).

### Vista realista por defecto

- **Silueta corporal (GLB):** se descarga en tiempo de carga desde el CDN de jsDelivr (modelo de ejemplo de [three.js](https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf), tipo Ready Player Me). Activa o desactiva **Silueta corporal realista** en la cabecera.
- **Órganos:** representación con **MeshPhysicalMaterial** (transmisión ligera, clearcoat) y **cajas redondeadas** (`RoundedBox`) en lugar de prismas duros; las etiquetas solo se muestran al **pasar el ratón** o seleccionar.
- **Modelo GLB propio:** coloca tu archivo en `public/models/` y define `VITE_GLTF_URL=/models/tu_archivo.glb` en `.env` (ver `.env.example`).
- **Demo GLTF (Pato):** prueba la carga GLTF sin archivo local.

Para un cuerpo u órganos aún más fieles a la realidad, sustituye por un GLB anatómico profesional (p. ej. exportado desde Blender u otro DCC) y nombra las mallas `ORG_<id>` o usa `userData.organId` según `src/data/organs.json`.

## Estructura principal

| Ruta | Rol |
|------|-----|
| `src/3d/` | Canvas, órganos procedurales, carga GLTF, raycasting |
| `src/components/` | Componentes reutilizables (p. ej. etiquetas HTML 3D) |
| `src/ui/` | Barra lateral, panel de información, pestañas de sistema, quiz |
| `src/data/` | JSON y helpers de órganos / sistemas |
| `src/models/` | Constantes de rutas de modelos |
| `public/models/` | Archivos `.glb` / `.gltf` estáticos |
