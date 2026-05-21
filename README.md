# Daxulfolio

Portfolio personal moderno y profesional construido con React, FastAPI y MongoDB. Diseñado con enfoque en experiencia de usuario, animaciones fluidas y un panel de administración completo para gestionar contenido.

![Daxulfolio Screenshot](screenshot.png)

## Características

- **Landing Page Moderna**: Hero con animaciones, secciones de Portfolio, Blog, Tecnologías y Contacto
- **Modo Oscuro/Claro**: Paleta de colores adaptativa con soporte completo para ambos temas
- **Panel de Administración**: Dashboard protegido con JWT para gestionar proyectos, posts de blog y cambiar contraseña
- **Autenticación**: Login y registro de usuarios con tokens JWT
- **API REST**: Backend completo con FastAPI, endpoints CRUD protegidos
- **Responsive**: Diseño mobile-first que se adapta a cualquier dispositivo
- **Animaciones**: Transiciones fluidas con Framer Motion
- **Base de Datos**: MongoDB para almacenamiento de proyectos, posts y usuarios

## Tecnologías Utilizadas

### Frontend
- **React 18** - Biblioteca UI moderna con hooks
- **TailwindCSS 3** - Framework CSS utility-first
- **Framer Motion** - Animaciones y transiciones fluidas
- **Lucide React** - Iconografía moderna y consistente
- **React Router DOM** - Enrutamiento de la aplicación

### Backend
- **FastAPI** - Framework Python de alto rendimiento para APIs
- **Motor** - Driver asíncrono para MongoDB
- **Pydantic** - Validación de datos y serialización
- **Python-JOSE** - Manejo de tokens JWT
- **Passlib/Bcrypt** - Hash seguro de contraseñas
- **Uvicorn** - Servidor ASGI de alto rendimiento

### Base de Datos
- **MongoDB** - Base de datos NoSQL documental

### DevOps & Herramientas
- **Docker & Docker Compose** - Contenedores para desarrollo y despliegue
- **PostCSS & Autoprefixer** - Procesamiento CSS
- **Git** - Control de versiones

### IDE
- **Windsurf** - Editor de código con **Vibe Coding** (desarrollo asistido por IA)

## Requisitos Previos

- Docker Desktop instalado
- Node.js 18+ (para desarrollo local sin Docker)
- Python 3.11+ (para desarrollo local sin Docker)
- MongoDB (o usar Docker)

## Instalación y Uso

### Inicio Rápido con Docker (Recomendado)

1. Clonar el repositorio:
```bash
git clone https://github.com/tuusuario/daxulfolio.git
cd daxulfolio
```

2. Iniciar todos los servicios:
```bash
docker compose up -d
```

3. Acceder a la aplicación:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - Documentación API: http://localhost:8000/docs
   - MongoDB: localhost:27017

### Desarrollo Local (Sin Docker)

#### Frontend
```bash
cd frontend
npm install
npm start
```

#### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## Estructura del Proyecto

```
daxulfolio/
├── frontend/                 # Aplicación React
│   ├── public/              # Assets estáticos
│   ├── src/
│   │   ├── components/
│   │   │   ├── landing/     # Componentes de la landing page
│   │   │   │   ├── Hero.js
│   │   │   │   ├── Header.js
│   │   │   │   ├── Portfolio.js
│   │   │   │   ├── Blog.js
│   │   │   │   ├── BlogPost.js
│   │   │   │   ├── Technologies.js
│   │   │   │   ├── Contact.js
│   │   │   │   ├── Footer.js
│   │   │   │   └── AuthModal.js
│   │   │   └── dashboard/   # Panel de administración
│   │   │       ├── Dashboard.js
│   │   │       ├── ProjectsAdmin.js
│   │   │       ├── PostsAdmin.js
│   │   │       └── ChangePassword.js
│   │   ├── App.js
│   │   └── App.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── backend/                  # API FastAPI
│   ├── main.py              # Endpoints y lógica principal
│   └── requirements.txt     # Dependencias Python
├── docker-compose.yml       # Configuración Docker
└── README.md               # Este archivo
```

## API Endpoints

### Autenticación
- `POST /token` - Iniciar sesión (OAuth2)
- `POST /register` - Registrar nuevo usuario
- `GET /me` - Obtener usuario actual
- `PUT /me/password` - Cambiar contraseña (protegido)

### Públicos
- `GET /projects` - Listar todos los proyectos
- `GET /posts` - Listar todos los posts del blog
- `POST /contact` - Enviar mensaje de contacto

### Administración (requieren JWT)
- `POST /projects` - Crear proyecto
- `PUT /projects/{id}` - Actualizar proyecto
- `DELETE /projects/{id}` - Eliminar proyecto
- `POST /posts` - Crear post
- `PUT /posts/{id}` - Actualizar post
- `DELETE /posts/{id}` - Eliminar post

## Dependencias

### Frontend (package.json)
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.21.0",
    "react-scripts": "5.0.1",
    "framer-motion": "^10.16.16",
    "lucide-react": "^0.309.0"
  },
  "devDependencies": {
    "tailwindcss": "^3.4.1",
    "postcss": "^8.4.33",
    "autoprefixer": "^10.4.17"
  }
}
```

### Backend (requirements.txt)
```
fastapi==0.109.0
uvicorn[standard]==0.27.0
motor==3.3.2
pymongo==4.6.1
pydantic==2.5.3
pydantic-settings==2.1.0
email-validator==2.1.0
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
bcrypt==4.0.1
python-multipart==0.0.6
```

## Paleta de Colores

### Modo Oscuro
- Fondo: `#0b1020`
- Texto principal: `#ffffff`
- Texto secundario: `#94a3b8`
- Acento: `#22d3ee` (cyan)
- Botón principal: `#2979FF` (azul eléctrico)

### Modo Claro
- Fondo: `#F8FAFC` (blanco grisáceo)
- Grid: `#E2E8F0` (gris suave)
- Texto títulos: `#0F172A` (azul medianoche)
- Texto párrafos: `#475569` (gris pizarra)
- Acento: `#2563EB` (azul brillante)

## Autor

**Raúl David Sánchez**
- Desarrollador Full-Stack
- Ubicación: Gran Colombia 🇨🇴

Desarrollado con 💙 usando [Windsurf](https://www.codeium.com/windsurf) IDE con **Vibe Coding**.

## Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

Libre uso. Puedes usar, modificar y distribuir este código para proyectos personales o comerciales.

## Agradecimientos

- [TailwindCSS](https://tailwindcss.com) - Por el sistema de diseño utility-first
- [Framer Motion](https://www.framer.com/motion) - Por las animaciones React
- [FastAPI](https://fastapi.tiangolo.com) - Por el framework Python moderno
- [Lucide](https://lucide.dev) - Por los iconos hermosos
- [Windsurf](https://www.codeium.com/windsurf) - Por el IDE con Vibe Coding

---

© 2024 Raúl David Sánchez. Hecho con ❤️ en Gran Colombia.
