// ejercicio10.js – Evaluar nivel de rendimiento académico

var promedio = 17;

var nivel;

if (promedio >= 17) {
  nivel = "EXCELENTE";
} else if (promedio >= 14) {
  nivel = "BUENO";
} else if (promedio >= 11) {
  nivel = "REGULAR";
} else {
  nivel = "BAJO";
}

var elemento = document.getElementById("resultado");
elemento.textContent = nivel;

if (nivel === "EXCELENTE") {
  elemento.style.color = "#4ef07a";
} else if (nivel === "BUENO") {
  elemento.style.color = "#40e0f0";
} else if (nivel === "REGULAR") {
  elemento.style.color = "#f0e040";
} else {
  elemento.style.color = "#ff6b6b";
}