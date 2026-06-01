from sqlalchemy import Column, Integer, String, Float, Boolean
from .database import Base

class Empleado(Base):
    __tablename__ = "empleados"

    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String, nullable=False)
    puesto = Column(String, nullable=False)
    departamento = Column(String, nullable=False)
    salario = Column(Float, nullable=False)
    activo = Column(Boolean, default=True)