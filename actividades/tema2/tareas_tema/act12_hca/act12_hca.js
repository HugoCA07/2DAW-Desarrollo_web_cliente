"use strict";

let formulario = document.querySelector("#idForm");
let alerta = document.createElement("p");

formulario.addEventListener("submit", (evt) => {
	let formData = new FormData(formulario);
	
	let texto1 = formData.get("nTexto1");
	let texto2 = formData.get("nTexto2");
	
	if (isAnagrama(texto1,texto2)) {
		alerta.remove();
		formulario.submit();
	} else {
		evt.preventDefault();
		alerta.classList.add("alerta");
		alerta.textContent = "No son anagramas, intentalo de nuevo";
		formulario.insertAdjacentElement("beforeend", alerta);
	}
});

function isAnagrama(texto1, texto2) {
	let caracterestxt1 = texto1
		.toLowerCase()
		.split('')
		.filter(x => x.trim() !== '')
		.sort()
		.join('');
	
	let caracterestxt2 = texto2
		.toLowerCase()
		.split('')
		.filter(x => x.trim() !== '')
		.sort()
		.join('');
	
	return caracterestxt1 === caracterestxt2;
}