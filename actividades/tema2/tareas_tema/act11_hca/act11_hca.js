'use strict';

let listaServidores = ['terra.es', 'google.com', 'marca.es', 'yahoo.es'];
let formulario = document.querySelector('#idForm');
let campoEmail = document.querySelector('#idEmail');
let span = document.createElement('span');

formulario.addEventListener('submit', function(evnt) {
	const validarEmail = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
	let valorEmail = campoEmail.value.trim().toLowerCase();
	
	if (!validarEmail.test(valorEmail)) {
		evnt.preventDefault();
		mostrarError('El email no es válido');
	} else {
		let dominio = valorEmail.split('@')[1];
		if (!listaServidores.includes(dominio)) {
			evnt.preventDefault();
			mostrarError('El dominio no está en la lista de servidores');
		}
	}
});

function mostrarError(mensaje) {
	span.innerText = mensaje;
	span.style.color = 'red';
	campoEmail.insertAdjacentElement('afterend', span);
}
