from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, EmailStr
from passlib.context import CryptContext
from jose import JWTError, jwt
from datetime import datetime, timedelta
from typing import Optional, List
import os

app = FastAPI(title="Demo API", version="1.0.0")

SEED_PROJECTS = [
    {"id": "1", "title": "Daxulfolio", "description": "Portfolio personal moderno construido con React, TailwindCSS y FastAPI.", "image": None, "technologies": ["React", "TailwindCSS", "FastAPI", "MongoDB"], "link": "#", "github": "#"},
    {"id": "2", "title": "E-Commerce Platform", "description": "Plataforma de comercio electrónico con panel de administración y pagos integrados.", "image": None, "technologies": ["Next.js", "Stripe", "PostgreSQL", "Docker"], "link": "#", "github": "#"},
    {"id": "3", "title": "Task Manager App", "description": "Aplicación de gestión de tareas con colaboración en tiempo real.", "image": None, "technologies": ["React Native", "Node.js", "Socket.io", "MongoDB"], "link": "#", "github": "#"},
    {"id": "4", "title": "API REST Microservices", "description": "Arquitectura de microservicios con autenticación JWT y documentación automática.", "image": None, "technologies": ["Python", "FastAPI", "Docker", "Redis"], "link": "#", "github": "#"},
]

SEED_POSTS = [
    {"id": "1", "title": "Construyendo APIs modernas con FastAPI y MongoDB", "excerpt": "Una guía práctica para crear APIs REST robustas usando Python, FastAPI y MongoDB como base de datos.", "image": None, "date": "2024-01-15", "slug": "fastapi-mongodb-guide", "readTime": "8 min"},
    {"id": "2", "title": "React 18: Todo lo que necesitas saber", "excerpt": "Exploramos las nuevas características de React 18 incluyendo Concurrent Mode, Suspense y las nuevas hooks.", "image": None, "date": "2024-01-08", "slug": "react-18-features", "readTime": "6 min"},
    {"id": "3", "title": "Docker para desarrolladores full-stack", "excerpt": "Aprende a containerizar tus aplicaciones web completas con Docker y Docker Compose de manera efectiva.", "image": None, "date": "2023-12-20", "slug": "docker-fullstack", "readTime": "10 min"},
    {"id": "4", "title": "TailwindCSS: El framework que cambió mi flujo de trabajo", "excerpt": "Por qué adopté TailwindCSS y cómo transformó la manera en que construyo interfaces de usuario.", "image": None, "date": "2023-12-10", "slug": "tailwind-workflow", "readTime": "5 min"},
]

@app.on_event("startup")
async def seed_data():
    if await db.projects.count_documents({}) == 0:
        await db.projects.insert_many(SEED_PROJECTS)
    if await db.posts.count_documents({}) == 0:
        await db.posts.insert_many(SEED_POSTS)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "https://*.pages.dev", "https://daxulfolio.pages.dev"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Config
MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://admin:password123@localhost:27017")
SECRET_KEY = os.getenv("SECRET_KEY", "demo-secret-key")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# DB
client = AsyncIOMotorClient(MONGODB_URL)
db = client.demo_db
users_collection = db.users

# Security
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

# Models
class UserRegister(BaseModel):
    email: EmailStr
    password: str
    full_name: str

class User(BaseModel):
    email: str
    full_name: str

class Token(BaseModel):
    access_token: str
    token_type: str

# Helpers
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: timedelta = None):
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=15))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

async def get_current_user(token: str = Depends(oauth2_scheme)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Credenciales inválidas",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    
    user = await users_collection.find_one({"email": email})
    if user is None:
        raise credentials_exception
    return User(email=user["email"], full_name=user["full_name"])

# Endpoints
@app.get("/")
async def root():
    return {"message": "Demo API funcionando", "status": "ok"}

@app.post("/register", response_model=User)
async def register(user_data: UserRegister):
    # Verificar si existe
    existing = await users_collection.find_one({"email": user_data.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email ya registrado")
    
    # Crear usuario
    user_dict = {
        "email": user_data.email,
        "full_name": user_data.full_name,
        "hashed_password": get_password_hash(user_data.password),
        "created_at": datetime.utcnow()
    }
    await users_collection.insert_one(user_dict)
    
    return User(email=user_data.email, full_name=user_data.full_name)

@app.post("/token", response_model=Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends()):
    user = await users_collection.find_one({"email": form_data.username})
    if not user or not verify_password(form_data.password, user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email o contraseña incorrectos",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user["email"]}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/me", response_model=User)
async def read_users_me(current_user: User = Depends(get_current_user)):
    return current_user

@app.get("/portfolio/{email}")
async def get_portfolio(email: str):
    user = await users_collection.find_one({"email": email})
    if not user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    return {
        "full_name": user["full_name"],
        "email": user["email"],
        "member_since": user.get("created_at", datetime.utcnow()).strftime("%B %Y")
    }


# ── Landing: Models ──────────────────────────────────────────────────────────

class Project(BaseModel):
    title: str
    description: str
    image: Optional[str] = None
    technologies: List[str] = []
    link: Optional[str] = "#"
    github: Optional[str] = "#"

class Post(BaseModel):
    title: str
    excerpt: str
    image: Optional[str] = None
    date: str
    slug: str
    readTime: Optional[str] = None

class ContactMessage(BaseModel):
    name: str
    email: EmailStr
    message: str

projects_collection = db.projects
posts_collection = db.posts
messages_collection = db.messages


# ── Landing: Endpoints ───────────────────────────────────────────────────────

@app.get("/projects")
async def get_projects():
    docs = await projects_collection.find({}, {"_id": 0}).to_list(length=50)
    return docs


@app.post("/projects", status_code=201)
async def create_project(project: Project):
    doc = project.dict()
    result = await projects_collection.insert_one(doc)
    doc["id"] = str(result.inserted_id)
    return doc


@app.get("/posts")
async def get_posts():
    docs = await posts_collection.find({}, {"_id": 0}).sort("date", -1).to_list(length=50)
    return docs


@app.post("/posts", status_code=201)
async def create_post(post: Post):
    doc = post.dict()
    result = await posts_collection.insert_one(doc)
    doc["id"] = str(result.inserted_id)
    return doc


@app.post("/contact", status_code=201)
async def receive_contact(msg: ContactMessage):
    doc = msg.dict()
    doc["created_at"] = datetime.utcnow().isoformat()
    await messages_collection.insert_one(doc)
    return {"ok": True, "detail": "Mensaje recibido"}


# ── Admin: protected CRUD ────────────────────────────────────────────────────

class ChangePassword(BaseModel):
    current_password: str
    new_password: str

@app.put("/me/password")
async def change_password(data: ChangePassword, current_user: User = Depends(get_current_user)):
    user = await users_collection.find_one({"email": current_user.email})
    if not verify_password(data.current_password, user["hashed_password"]):
        raise HTTPException(status_code=400, detail="Contraseña actual incorrecta")
    await users_collection.update_one(
        {"email": current_user.email},
        {"$set": {"hashed_password": get_password_hash(data.new_password)}}
    )
    return {"ok": True}

@app.put("/projects/{project_id}")
async def update_project(project_id: str, project: Project, current_user: User = Depends(get_current_user)):
    result = await db.projects.update_one({"id": project_id}, {"$set": project.dict()})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Proyecto no encontrado")
    return {**project.dict(), "id": project_id}

@app.delete("/projects/{project_id}", status_code=204)
async def delete_project(project_id: str, current_user: User = Depends(get_current_user)):
    result = await db.projects.delete_one({"id": project_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Proyecto no encontrado")

@app.put("/posts/{post_id}")
async def update_post(post_id: str, post: Post, current_user: User = Depends(get_current_user)):
    result = await db.posts.update_one({"id": post_id}, {"$set": post.dict()})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Post no encontrado")
    return {**post.dict(), "id": post_id}

@app.delete("/posts/{post_id}", status_code=204)
async def delete_post(post_id: str, current_user: User = Depends(get_current_user)):
    result = await db.posts.delete_one({"id": post_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Post no encontrado")
