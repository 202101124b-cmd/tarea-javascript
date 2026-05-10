// ejercicio8.js – Tabla de multiplicar del 7

var numero = 7;
var tabla = document.getElementById("tabla");

for (var i = 1; i <= 10; i++) {
  var resultado = numero * i;

  var fila = document.createElement("tr");
  fila.innerHTML =
    "<td>" + numero + " × " + i + "</td>" +
    "<td>=</td>" +
    "<td>" + resultado + "</td>";

  tabla.appendChild(fila);
}