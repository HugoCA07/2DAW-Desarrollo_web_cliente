"use strict";

let formulario = document.querySelector("#idFormulario");
let datos = new FormData(formulario);

/*
console.log(datos.get("nombre"));
console.log(datos.get("edad"));
console.log(datos.get("email"));
*/

/*
for (let campo of datos.values()) {
	console.log(campo);
}

for (let campo of datos.entries()) {
	console.log(campo);
}
*/

function validarEdad(edad) {
	return edad % 2 === 0;
}

function mostrarError(mensaje,elemento) {
	const alerta = document.createElement("p");
	alerta.classList.add("error");
	alerta.textContent = mensaje;
	
	elemento.insertAdjacentElement("afterend", alerta);
	setTimeout( () => {
		alerta.remove();
	},3000)
}

formulario.addEventListener("submit", (e) => {
	datos = new FormData(formulario);
	if (!validarEdad(datos.get("edad"))) {
		e.preventDefault();
		mostrarError("La edad tiene que ser par", document.querySelector("#idBtnEnviar"));
	}
});