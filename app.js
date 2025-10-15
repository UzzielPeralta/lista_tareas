const form = document.querySelector("#form-tareas");
const input = document.querySelector("#tareas-input");
const lista = document.querySelector("#tarea-list");

let tareasGuardadas = localStorage.getItem("tareas");

if (tareasGuardadas) {
  const tareas = tareasGuardadas.split(";");
  tareas.forEach(function(tareaTexto) {
    if (tareaTexto !== "") {
      agregarTarea(tareaTexto);
    }
  });
}

form.addEventListener("submit", function(evento) {
  evento.preventDefault();

  const textoTarea = input.value.trim();

  if (textoTarea !== "") {
    agregarTarea(textoTarea);
    guardarTarea(textoTarea);
    input.value = "";
  }
});

function agregarTarea(texto) {
  const li = document.createElement("li");
  li.textContent = texto;

  li.addEventListener("click", function() {
    li.classList.toggle("completed");
  });

  lista.appendChild(li);
}

function guardarTarea(texto) {
  let tareas = localStorage.getItem("tareas") || "";
  tareas += texto + ";";
  localStorage.setItem("tareas", tareas);
}
