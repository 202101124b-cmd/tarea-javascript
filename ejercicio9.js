// ejercicio9.js – Contar números pares en una lista

var numeros = [4, 7, 10, 13, 16, 21];

var contadorPares = 0;

for (var i = 0; i < numeros.length; i++) {
  if (numeros[i] % 2 === 0) {
    contadorPares++;
  }
}

document.getElementById("resultado").textContent = contadorPares;