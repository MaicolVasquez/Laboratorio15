const nuevoH3 = document.createElement("h3");
nuevoH3.textContent = "Este es un H3 insertado con JS";

const primerParrafo = document.querySelector("p");

primerParrafo.before(nuevoH3);

console.log("H3 insertado correctamente antes del primer <p>.");
