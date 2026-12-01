"use strict";

let dnicampo = document.querySelector("#idDni");
let formulario = document.querySelector("#idForm");
const dniregexp = /^[0-9]{8}[A-Z]$/;
let parrafo = document.createElement("p");

dnicampo.addEventListener("blur", function () {
	let dni = dnicampo.value;
	if (dni !== null && dni !== undefined && dniregexp.test(dni)) {
		parrafo.innerHTML = "El dni " + dni + " sí es valido";
		dnicampo.insertAdjacentElement("afterend", parrafo);
	} else {
		parrafo.innerHTML = "El dni " + dni + " no es valido";
		dnicampo.insertAdjacentElement("afterend", parrafo);
	}
});

formulario.addEventListener("submit", function (event) {
	let dni = dnicampo.value;
	
	if (dni !== null && dni !== undefined && dniregexp.test(dni)) {
		event.target.submit();
	} else {
		event.preventDefault();
	}
});