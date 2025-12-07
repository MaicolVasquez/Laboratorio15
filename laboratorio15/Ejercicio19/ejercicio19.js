function contarDivs() {
    const divs = document.querySelectorAll("div");
    const cantidad = divs.length;

    const nuevoP = document.createElement("p");
    nuevoP.textContent = `Hay ${cantidad} elementos <div> en el documento.`;

    document.body.appendChild(nuevoP);
}
