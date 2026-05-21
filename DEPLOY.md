# Guía de Despliegue — Railway + Cloudflare Pages

## Arquitectura

| Servicio | Plataforma | Rol |
|----------|-----------|-----|
| Frontend (React) | **Cloudflare Pages** | Build estático, CDN global, HTTPS gratis |
| Backend (FastAPI) | **Railway** | API, autenticación JWT, lógica de negocio |
| Base de datos | **Railway MongoDB** | Datos persistentes |
| Assets estáticos | **Cloudflare Pages** | Imágenes, fuentes, build de React |

---

## 1. Backend en Railway

### Paso 1: Crear cuenta e iniciar sesión
- Ve a [railway.app](https://railway.app)
- Regístrate con GitHub (recomendado) para que detecte tus repos automáticamente

### Paso 2: Crear proyecto desde GitHub
1. Click **"New Project"**
2. Selecciona **"Deploy from GitHub repo"**
3. Busca y selecciona `lord-daxul/portafolio`
4. Railway detectará automáticamente el `Dockerfile` en `backend/Dockerfile`

### Paso 3: Añadir MongoDB
1. Dentro del proyecto, click **"New"** → **"Database"** → **"Add MongoDB"**
2. Railway creará automáticamente la variable `MONGODB_URL`

### Paso 4: Configurar variables de entorno
Ve a tu servicio backend → **Variables** → **New Variable**:

| Variable | Valor | Descripción |
|----------|-------|-------------|
| `MONGODB_URL` | `${{MongoDB.MONGODB_URL}}` | Referencia al servicio de DB |
| `SECRET_KEY` | `openssl rand -hex 32` | Clave JWT (genera una larga) |
| `ALGORITHM` | `HS256` | Algoritmo JWT |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | `60` | Expiración del token |

**Genera SECRET_KEY en tu terminal:**
```bash
openssl rand -hex 32
```

### Paso 5: Obtener URL del backend
1. Railway asignará automáticamente un dominio tipo:
   ```
   https://daxulfolio-api.up.railway.app
   ```
2. Ve a **Settings** → **Domains** para ver tu URL exacta
3. **Copia esta URL** — la necesitarás para el frontend

---

## 2. Frontend en Cloudflare Pages

### Paso 1: Crear cuenta en Cloudflare
- Ve a [dash.cloudflare.com](https://dash.cloudflare.com)
- Regístrate (gratis)

### Paso 2: Crear proyecto Pages
1. Ve a **"Pages"** en el menú lateral
2. Click **"Create a project"**
3. Selecciona **"Connect to Git"**
4. Autoriza Cloudflare para acceder a tu GitHub
5. Selecciona el repo `lord-daxul/portafolio`

### Paso 3: Configurar build settings
| Campo | Valor |
|-------|-------|
| **Project name** | `daxulfolio` |
| **Production branch** | `main` |
| **Build command** | `cd frontend && npm ci && npm run build` |
| **Build output directory** | `frontend/build` |
| **Root directory** | `/` |

### Paso 4: Configurar variables de entorno
En **Environment variables**, añade:

| Variable | Valor (ejemplo) |
|----------|----------------|
| `REACT_APP_API_URL` | `https://daxulfolio-api.up.railway.app` |

> ⚠️ **Importante:** Usa la URL exacta que Railway te dio en el Paso 1.5

### Paso 5: Deploy
1. Click **"Save and Deploy"**
2. Cloudflare construirá y desplegará automáticamente
3. Tu sitio estará en: `https://daxulfolio.pages.dev`

---

## 3. Actualizar CORS del backend (ya hecho)

El backend ya acepta peticiones desde `*.pages.dev`. Si tu dominio es diferente, edita `backend/main.py`:

```python
allow_origins=[
    "http://localhost:3000",
    "https://TU-DOMINIO.pages.dev",
    "https://www.TU-DOMINIO.com"  # si usas dominio propio
]
```

---

## 4. Dominio personalizado (Opcional)

### Cloudflare Pages
1. Ve a tu proyecto Pages → **Custom domains**
2. Añade tu dominio (ej: `rauldaxul.dev`)
3. Sigue los pasos de verificación DNS
4. Cloudflare gestionará SSL automáticamente

### Railway Backend
1. Ve a tu servicio → **Settings** → **Domains**
2. Añade tu subdominio (ej: `api.rauldaxul.dev`)
3. Configura el CNAME en Cloudflare DNS apuntando a Railway

---

## 5. Variables de entorno locales vs producción

| Entorno | Frontend API URL | Backend CORS |
|---------|-----------------|--------------|
| Local Docker | `http://localhost:8000` | `localhost:3000` |
| Railway + Pages | `https://daxulfolio-api.up.railway.app` | `*.pages.dev` |
| Producción custom | `https://api.rauldaxul.dev` | `rauldaxul.dev` |

---

## 6. Comandos útiles

### Build local del frontend (para probar)
```bash
cd frontend
npm run build
# Sirve la carpeta build/ con cualquier servidor estático
npx serve -s build -l 3000
```

### Ver logs de Railway
```bash
railway logs
```

### Redeploy forzado
```bash
railway up
```

---

## 7. Troubleshooting

| Problema | Solución |
|----------|----------|
| `CORS error` en navegador | Verifica que la URL del frontend esté en `allow_origins` de `main.py` |
| `404` en rutas de React | Verifica que `_redirects` existe en `frontend/public/` |
| Build falla en Pages | Verifica que `Build command` apunte a `frontend/` |
| MongoDB no conecta | Verifica `MONGODB_URL` en variables de Railway |
| Imágenes no cargan | Usa URLs absolutas (`https://...`) o sube a Cloudflare R2 |

---

## Resumen de costos (aproximado)

| Servicio | Plan | Costo |
|----------|------|-------|
| Cloudflare Pages | Free | **$0** (100k requests/día) |
| Railway | Free tier | **$0** (500h/mes, 1GB RAM, 5GB storage) |
| Railway MongoDB | Free tier | **$0** (incluido en el proyecto) |
| **Total** | | **$0/mes** para tráfico bajo-moderado |

> El free tier de Railway se reinicia mensualmente. Para tráfico alto, considera el plan Starter ($5/mes).
