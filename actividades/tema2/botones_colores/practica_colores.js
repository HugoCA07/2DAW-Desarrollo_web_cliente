"use strict";

let botonesHTML = document.querySelectorAll("button");
let botoncrear;
let botonreset;
let nBotonesCrear = document.querySelector("#nButtons");

for (let boton of botonesHTML) {
	if (boton.classList.contains("createButtons")) {
		botoncrear = boton;
	} else  if (boton.classList.contains("reset")) {
		botonreset = boton;
	}
}

botoncrear.addEventListener("click", () => {
	if (nBotonesCrear.value !== null && nBotonesCrear.value !== undefined) {
		for (let i = 0; i < nBotonesCrear.value; i++) {
			let coloursRGB = [0,0,0];
			coloursRGB = coloursRGB.map(() => {return generateRandomColor()});
			
			let btn = document.createElement("button");
			btn.textContent = `rgb(${coloursRGB[0]},${coloursRGB[1]},${coloursRGB[2]})`;
			btn.style.backgroundColor = `rgb(${coloursRGB[0]},${coloursRGB[1]},${coloursRGB[2]})`;
			btn.value = `rgb(${coloursRGB[0]},${coloursRGB[1]},${coloursRGB[2]})`;
			btn.name = "cambiaBg";
			
			btn.addEventListener("click", () => {
				changeBackgroundColor(`rgb(${coloursRGB[0]},${coloursRGB[1]},${coloursRGB[2]})`);
			})
			
			botoncrear.insertAdjacentElement("afterend",btn);
		}
	}
});

botonreset.addEventListener("click", () => {
	borrarBotones();
	
	let coloursRGB = [0,0,0];
	coloursRGB = coloursRGB.map(() => {return generateRandomColor()});
	
	document.body.style.background = `rgb(${coloursRGB[0]},${coloursRGB[1]},${coloursRGB[2]})`;
})

function generateRandomColor(){
	return Math.floor(Math.random() * 255);
}

function changeBackgroundColor(color) {
	document.body.style.backgroundColor = color;
}

function borrarBotones() {
	let allButtons = document.querySelectorAll("button");
	
	for (let button of allButtons) {
		if (button.name === "cambiaBg") {
			button.remove();
		}
	}
}