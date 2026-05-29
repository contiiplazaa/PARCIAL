function validar_nom() {
  var nombre = document.getElementById("nombre").value;
  var msg = document.getElementById("msg-nombre");
  var soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

  if (nombre == "") {
    msg.innerHTML = "El nombre no puede estar vacío.";
    msg.className = "Error";
    return false;
  }
  if (nombre.length < 3) {
    msg.innerHTML = "El nombre debe contar con al menos 3 carácteres.";
    msg.className = "Error";
    return false;
  }
  if (!soloLetras.test(nombre)) {
    msg.innerHTML = "El nombre solo puede tener letras.";
    msg.className = "Error";
    return false;
  }
  msg.innerHTML = "Nombre Válido.";
  msg.className = "Éxito";
  return true;
}

function validar_dni() {
  var dni = document.getElementById("dni").value;
  var msg = document.getElementById("msg-dni");

  if (dni == "") {
    msg.innerHTML = "El DNI no puede estar vacío.";
    msg.className = "Error";
    return false;
  }
  if (isNaN(dni)) {
    msg.innerHTML = "El DNI solo puede tener números.";
    msg.className = "Error";
    return false;
  }
  if (dni.length != 8) {
    msg.innerHTML = "El DNI debe contar con 8 dígitos.";
    msg.className = "Error";
    return false;
  }
  msg.innerHTML = "DNI correcto.";
  msg.className = "Éxito";
  return true;
}

function validar_fecha_nac() {
  var fecha = document.getElementById("fecha").value;
  var msg = document.getElementById("msg-fecha");

  if (fecha == "") {
    msg.innerHTML = "Campo Obligatorio.";
    msg.className = "Error";
    return false;
  }

  var nacimiento = new Date(fecha);
  var hoy = new Date();
  var edad = hoy.getFullYear() - nacimiento.getFullYear();

  if (hoy.getMonth() < nacimiento.getMonth()) {
    edad--;
  } else if (hoy.getMonth() == nacimiento.getMonth()) {
    if (hoy.getDate() < nacimiento.getDate()) {
      edad--;
    }
  }

  if (edad < 18) {
    msg.innerHTML = "Se solicita ser mayor de edad.";
    msg.className = "Error";
    return false;
  }
  msg.innerHTML = "Fecha correcta. Tenes " + edad + " años.";
  msg.className = "Éxito";
  return true;
}

function enviar_form() {
  var n = validar_nom();
  var d = validar_dni();
  var f = validar_fecha_nac();
  var msg = document.getElementById("msg-exito");

  if (n && d && f) {
    msg.innerHTML = "Formulario enviado correctamente!";
    msg.className = "Éxito";
    document.getElementById("btn-preguntas").style.display = "inline";
  } else {
    msg.innerHTML = "";
    document.getElementById("btn-preguntas").style.display = "none";
  }
}

function preguntasprog() {
  var r1 = prompt("Pregunta 1: ¿Cuál es tu nacionalidad?");
  var r2 = prompt("Pregunta 2: ¿Con qué nivel de programación contas? (Basico / Intermedio / Avanzado)");
  var r3 = prompt("Pregunta 3: ¿Por qué elegiste ésta carrera?");

  if (r1 == null) { r1 = "No respondió"; }
  if (r2 == null) { r2 = "No respondió"; }
  if (r3 == null) { r3 = "No respondió"; }

  var div = document.getElementById("respuestas");
  div.innerHTML = "<strong>Respuestas:</strong><br>" +
    "Pregunta 1: " + r1 + "<br>" +
    "Pregunta 2: " + r2 + "<br>" +
    "Pregunta 3: " + r3;

  div.style.display = "block";
}