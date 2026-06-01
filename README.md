# Employee Management GraphQL 🏢

Demo de negocio funcional para la gestión de empleados, desarrollado con Python, GraphQL y SQLite.

## 🛠️ Tecnologías

- **Backend**: Python 3.12 + FastAPI + Strawberry GraphQL
- **Base de datos**: SQLite (via SQLAlchemy)
- **Frontend**: HTML + CSS + JavaScript

## 📁 Estructura del proyecto

```
employee-management-graphql/
├── backend/
│   ├── main.py          # Servidor principal
│   ├── schema.py        # Queries y Mutations GraphQL
│   ├── models.py        # Modelo de la tabla empleados
│   └── database.py      # Conexión a SQLite
├── frontend/
│   ├── index.html       # Página principal
│   ├── css/
│   │   └── style.css    # Estilos
│   └── js/
│       └── app.js       # Lógica del frontend
├── requirements.txt     # Dependencias Python
└── README.md

## 🚀 Cómo correr el proyecto

### 1. Clonar el repositorio
```bash
git clone https://github.com/EJJBR/employee-management-graphql.git
cd employee-management-graphql
```

### 2. Crear y activar el entorno virtual

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**Linux / Mac:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Instalar dependencias
```bash
pip install -r requirements.txt
```

### 4. Arrancar el servidor
```bash
uvicorn backend.main:app --reload
```

### 5. Abrir el frontend
Abre `frontend/index.html` directamente en tu navegador.

La API GraphQL estará disponible en: `http://localhost:8000/graphql`

## 📋 Funcionalidades

- ✅ Listar todos los empleados
- ✅ Buscar empleado por ID
- ✅ Agregar nuevo empleado
- ✅ Editar empleado existente
- ✅ Eliminar empleado

## 👨‍💻 Autor

Desarrollado como demo académico para el curso de Tendencias de Arquitectura de Software.