"use strict";

const datos = {
	"Alicante": ["Alicante Capital", "Elche", "Orihuela"],
	"Castellon": ["Castellón Capital", "Oropesa", "Vinaroz"],
	"Valencia": ["Valencia Capital", "Torrent", "Mislata"]
};

const formulario = document.querySelector("#idFormulario");
const selectProvincia = document.querySelector("#idProvincia");
const selectPoblacion = document.querySelector("#idPoblacion");

selectProvincia.addEventListener("change", function() {
	const provinciaSeleccionada = this.value;
	
	selectPoblacion.innerHTML = '<option value="">Select no seleccionado</option>';
	
	if (provinciaSeleccionada && datos[provinciaSeleccionada]) {
		const poblaciones = datos[provinciaSeleccionada];
		
		poblaciones.forEach(function(poblacion) {
			const opcion = document.createElement("option");
			opcion.value = poblacion;
			opcion.textContent = poblacion;
			
			if (provinciaSeleccionada === "Valencia" && poblacion === "Mislata") {
				opcion.selected = true;
			}
			
			selectPoblacion.appendChild(opcion);
		});
	}
});

formulario.addEventListener("submit", function(evento) {
	if (selectProvincia.value === "" || selectPoblacion.value === "") {
		evento.preventDefault();
		alert("Error: Debes seleccionar tanto una provincia como una población.");
	} else {
		alert("Formulario enviado correctamente.");
	}
});
