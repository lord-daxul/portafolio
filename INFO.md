# Información del Proyecto

## Daxulfolio

**Versión:** 1.0.0  
**Fecha de creación:** Mayo 2024  
**Última actualización:** Mayo 2024

---

## Desarrollo

### Autor
- **Nombre:** Raúl David Sánchez
- **Rol:** Desarrollador Full-Stack
- **Ubicación:** Gran Colombia 🇨🇴
- **Contacto:** raul@example.com

### Metodología de Desarrollo
Este proyecto fue desarrollado utilizando **Vibe Coding** en el IDE [Windsurf](https://www.codeium.com/windsurf) de Codeium.

**Vibe Coding** es una metodología de desarrollo asistida por inteligencia artificial donde el programador describe la intención y la IA genera el código, permitiendo un flujo de trabajo más rápido y creativo.

---

## Stack Tecnológico Detallado

### Frontend Stack
| Tecnología | Versión | Uso |
|------------|---------|-----|
| React | 18.2.0 | Biblioteca principal UI |
| React DOM | 18.2.0 | Renderizado DOM |
| React Router DOM | 6.21.0 | Enrutamiento SPA |
| React Scripts | 5.0.1 | Scripts de build y dev |
| Framer Motion | 10.16.16 | Animaciones y gestos |
| Lucide React | 0.309.0 | Iconografía vectorial |
| TailwindCSS | 3.4.1 | Framework CSS |
| PostCSS | 8.4.33 | Procesamiento CSS |
| Autoprefixer | 10.4.17 | Prefijos CSS automáticos |

### Backend Stack
| Tecnología | Versión | Uso |
|------------|---------|-----|
| FastAPI | 0.109.0 | Framework API |
| Uvicorn | 0.27.0 | Servidor ASGI |
| Motor | 3.3.2 | Driver MongoDB async |
| PyMongo | 4.6.1 | Driver MongoDB |
| Pydantic | 2.5.3 | Validación de datos |
| Pydantic Settings | 2.1.0 | Configuración con env |
| Email Validator | 2.1.0 | Validación de emails |
| Python-JOSE | 3.3.0 | Tokens JWT |
| Passlib | 1.7.4 | Hash de contraseñas |
| Bcrypt | 4.0.1 | Algoritmo de hash |
| Python-Multipart | 0.0.6 | Parsing multipart/form-data |

### Infraestructura
| Tecnología | Uso |
|------------|-----|
| Docker | Contenerización |
| Docker Compose | Orquestación de servicios |
| MongoDB | Base de datos documental |
| Node.js 18 | Runtime frontend |
| Python 3.11 | Runtime backend |

### Herramientas de Desarrollo
- **IDE:** Windsurf by Codeium (con Cascade AI)
- **Control de versiones:** Git
- **Gestor de paquetes:** npm (frontend), pip (backend)
- **Navegador de pruebas:** Chrome DevTools

---

## Características Implementadas

### Landing Page
- [x] Hero con animaciones de entrada
- [x] Toggle modo oscuro/claro persistente
- [x] Navegación sticky con smooth scroll
- [x] Sección Portfolio con grid dinámico
- [x] Sección Blog con posts desde API
- [x] Single post view para artículos de blog
- [x] Sección Tecnologías con iconos
- [x] Formulario de contacto funcional
- [x] Footer con redes sociales
- [x] Diseño responsive (mobile-first)

### Autenticación
- [x] Registro de usuarios
- [x] Login con JWT
- [x] Persistencia de sesión en localStorage
- [x] Protección de rutas admin
- [x] Cambio de contraseña

### Panel de Administración (Dashboard)
- [x] Layout con sidebar navegable
- [x] CRUD de proyectos (crear, leer, actualizar, eliminar)
- [x] CRUD de posts de blog
- [x] Formularios con validación
- [x] Modales de confirmación
- [x] Responsive para móvil

### API Backend
- [x] Endpoints RESTful
- [x] Autenticación JWT
- [x] Validación con Pydantic
- [x] Seed data automático
- [x] CORS configurado
- [x] Documentación automática (OpenAPI/Swagger)

---

## Arquitectura

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Frontend      │────▶│   Backend API   │────▶│   MongoDB       │
│   (React 18)    │◀────│   (FastAPI)     │◀────│   (Database)    │
│   localhost:3000│     │   localhost:8000│     │   localhost:27017
└─────────────────┘     └─────────────────┘     └─────────────────┘
         │                                               │
         │         Docker Compose (3 servicios)          │
         └───────────────────────────────────────────────┘
```

### Flujo de Datos
1. Usuario interactúa con React frontend
2. Frontend hace peticiones HTTP a FastAPI
3. FastAPI valida con Pydantic y autentica con JWT
4. Motor (async) comunica con MongoDB
5. Respuesta JSON vuelve al frontend
6. React actualiza el UI con los datos

---

## Variables de Entorno

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:8000
```

### Backend (.env)
```
MONGODB_URL=mongodb://admin:password123@mongodb:27017
SECRET_KEY=tu-clave-secreta-aqui
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

---

## Scripts Disponibles

### Frontend
```bash
npm start      # Inicia servidor de desarrollo
npm run build  # Crea build de producción
npm test       # Ejecuta tests
```

### Backend
```bash
uvicorn main:app --reload           # Desarrollo con hot reload
uvicorn main:app --host 0.0.0.0   # Producción
```

### Docker
```bash
docker compose up -d        # Iniciar todos los servicios
docker compose down         # Detener servicios
docker compose logs -f      # Ver logs en tiempo real
docker compose restart      # Reiniciar servicios
```

---

## Convenciones de Código

### Frontend
- Componentes funcionales con hooks
- Nombres en PascalCase (ej: `Header.js`)
- Props destructuradas
- Tailwind para estilos (utility-first)
- Framer Motion para animaciones

### Backend
- Endpoints en snake_case
- Modelos Pydantic para validación
- Async/await para operaciones DB
- Dependencias FastAPI para auth

---

## Referencias

### Documentación Oficial
- [React Docs](https://react.dev)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [FastAPI Docs](https://fastapi.tiangolo.com)
- [Framer Motion Docs](https://www.framer.com/motion)
- [MongoDB Docs](https://docs.mongodb.com)

### Recursos de Aprendizaje
- [Vibe Coding con Windsurf](https://www.codeium.com/windsurf)
- [JWT Authentication](https://jwt.io/introduction)
- [Docker para desarrolladores](https://docs.docker.com/get-started/)

---

## Changelog

### v1.0.0 (Mayo 2024)
- ✨ Lanzamiento inicial
- ✨ Landing page completa
- ✨ Panel de administración
- ✨ API REST con FastAPI
- ✨ Autenticación JWT
- ✨ Modo oscuro/claro
- ✨ Responsive design

---

## Licencia

MIT License - Libre uso para proyectos personales y comerciales.

Ver archivo [LICENSE](LICENSE) para texto completo.

---

**Desarrollado con 💙 usando Windsurf IDE + Vibe Coding**

© 2024 Raúl David Sánchez - Gran Colombia 🇨🇴
