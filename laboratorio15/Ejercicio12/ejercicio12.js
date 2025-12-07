const parrafo = document.getElementById("parrafo-reemplazar");

const nuevoDiv = document.createElement("div");
nuevoDiv.textContent = "Párrafo reemplazado";

parrafo.replaceWith(nuevoDiv);

console.log("El párrafo fue reemplazado con éxito.");

