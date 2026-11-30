"use strict";

const rows = 3;
const cols = 3;

for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
        let caja = document.createElement("div");
        caja.classList.add("caja");
        caja.addEventListener("mouseenter", (event) => {
            caja.classList.replace("caja", "cajahover");
        });
        caja.addEventListener("mouseleave", (event) => {
            caja.classList.replace("cajahover", "caja");
        });
        document.body.appendChild(caja);
    }
}
