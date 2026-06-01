# pyrefly: ignore [missing-import]
import strawberry
from typing import List, Optional
# pyrefly: ignore [missing-import]
from sqlalchemy.orm import Session
from .database import SessionLocal
from .models import Empleado

# ---- TIPO GRAPHQL ----
@strawberry.type
class EmpleadoType:
    id: int
    nombre: str
    puesto: str
    departamento: str
    salario: float
    activo: bool

# ---- HELPER ----
def get_db() -> Session:
    return SessionLocal()

# ---- QUERIES ----
@strawberry.type
class Query:
    @strawberry.field
    def empleados(self) -> List[EmpleadoType]:
        db = get_db()
        return db.query(Empleado).all()

    @strawberry.field
    def empleado(self, id: int) -> Optional[EmpleadoType]:
        db = get_db()
        return db.query(Empleado).filter(Empleado.id == id).first()

# ---- MUTATIONS ----
@strawberry.type
class Mutation:
    @strawberry.mutation
    def crear_empleado(self, nombre: str, puesto: str, departamento: str, salario: float) -> EmpleadoType:
        db = get_db()
        nuevo = Empleado(nombre=nombre, puesto=puesto, departamento=departamento, salario=salario)
        db.add(nuevo)
        db.commit()
        db.refresh(nuevo)
        return nuevo

    @strawberry.mutation
    def editar_empleado(self, id: int, nombre: Optional[str] = None, puesto: Optional[str] = None, departamento: Optional[str] = None, salario: Optional[float] = None, activo: Optional[bool] = None) -> Optional[EmpleadoType]:
        db = get_db()
        emp = db.query(Empleado).filter(Empleado.id == id).first()
        if not emp:
            return None
        if nombre: emp.nombre = nombre
        if puesto: emp.puesto = puesto
        if departamento: emp.departamento = departamento
        if salario: emp.salario = salario
        if activo is not None: emp.activo = activo
        db.commit()
        db.refresh(emp)
        return emp

    @strawberry.mutation
    def eliminar_empleado(self, id: int) -> bool:
        db = get_db()
        emp = db.query(Empleado).filter(Empleado.id == id).first()
        if not emp:
            return False
        db.delete(emp)
        db.commit()
        return True

schema = strawberry.Schema(query=Query, mutation=Mutation)