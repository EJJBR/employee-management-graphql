const API = "http://localhost:8000/graphql";

async function graphql(query) {
    const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query })
    });
    return res.json();
}

async function cargarEmpleados() {
    const data = await graphql(`
    query {
      empleados {
        id nombre puesto departamento salario activo
      }
    }
  `);
    const empleados = data.data.empleados;
    renderTabla(empleados);
    renderStats(empleados);
}

function renderTabla(empleados) {
    const tbody = document.getElementById("tabla-empleados");
    if (empleados.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="empty">No hay empleados registrados</td></tr>`;
        return;
    }
    tbody.innerHTML = empleados.map(e => `
    <tr>
      <td>${e.id}</td>
      <td>${e.nombre}</td>
      <td>${e.puesto}</td>
      <td>${e.departamento}</td>
      <td>$${e.salario.toLocaleString()}</td>
      <td><span class="badge ${e.activo ? 'badge-active' : 'badge-inactive'}">${e.activo ? 'Activo' : 'Inactivo'}</span></td>
      <td class="actions">
        <button class="btn btn-warning" onclick="editarEmpleado(${e.id}, '${e.nombre}', '${e.puesto}', '${e.departamento}', ${e.salario})">Editar</button>
        <button class="btn btn-danger" onclick="eliminarEmpleado(${e.id})">Eliminar</button>
      </td>
    </tr>
  `).join("");
}

function renderStats(empleados) {
    const total = empleados.length;
    const activos = empleados.filter(e => e.activo).length;
    const promedio = total > 0
        ? (empleados.reduce((s, e) => s + e.salario, 0) / total).toFixed(0)
        : 0;
    document.getElementById("stat-total").textContent = total;
    document.getElementById("stat-activos").textContent = activos;
    document.getElementById("stat-salario").textContent = `$${Number(promedio).toLocaleString()}`;
}

function abrirModal() {
    document.getElementById("modal-titulo").textContent = "Nuevo Empleado";
    document.getElementById("emp-id").value = "";
    document.getElementById("emp-nombre").value = "";
    document.getElementById("emp-puesto").value = "";
    document.getElementById("emp-departamento").value = "";
    document.getElementById("emp-salario").value = "";
    document.getElementById("modal").classList.add("active");
}

function editarEmpleado(id, nombre, puesto, departamento, salario) {
    document.getElementById("modal-titulo").textContent = "Editar Empleado";
    document.getElementById("emp-id").value = id;
    document.getElementById("emp-nombre").value = nombre;
    document.getElementById("emp-puesto").value = puesto;
    document.getElementById("emp-departamento").value = departamento;
    document.getElementById("emp-salario").value = salario;
    document.getElementById("modal").classList.add("active");
}

function cerrarModal() {
    document.getElementById("modal").classList.remove("active");
}

async function guardarEmpleado() {
    const id = document.getElementById("emp-id").value;
    const nombre = document.getElementById("emp-nombre").value;
    const puesto = document.getElementById("emp-puesto").value;
    const departamento = document.getElementById("emp-departamento").value;
    const salario = parseFloat(document.getElementById("emp-salario").value);

    if (!nombre || !puesto || !departamento || !salario) {
        alert("Por favor completa todos los campos.");
        return;
    }

    if (id) {
        await graphql(`
      mutation {
        editarEmpleado(id: ${id}, nombre: "${nombre}", puesto: "${puesto}", departamento: "${departamento}", salario: ${salario}) {
          id
        }
      }
    `);
    } else {
        await graphql(`
      mutation {
        crearEmpleado(nombre: "${nombre}", puesto: "${puesto}", departamento: "${departamento}", salario: ${salario}) {
          id
        }
      }
    `);
    }

    cerrarModal();
    cargarEmpleados();
}

async function eliminarEmpleado(id) {
    if (!confirm("¿Estás seguro de eliminar este empleado?")) return;
    await graphql(`
    mutation {
      eliminarEmpleado(id: ${id})
    }
  `);
    cargarEmpleados();
}

cargarEmpleados();