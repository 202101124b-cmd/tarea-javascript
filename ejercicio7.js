// ejercicio7.js – Calcular descuento de un producto

var precioOriginal = 100;
var porcentajeDescuento = 20;

var montoDescuento = (precioOriginal * porcentajeDescuento) / 100;

var precioFinal = precioOriginal - montoDescuento;

document.getElementById("precio-original").textContent = "S/ " + precioOriginal.toFixed(2);
document.getElementById("descuento").textContent = "- S/ " + montoDescuento.toFixed(2);
document.getElementById("precio-final").textContent = "S/ " + precioFinal.toFixed(2);