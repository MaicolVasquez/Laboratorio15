function modificarSection() {
    const section = document.getElementById("zona");
    const nuevoH2 = document.createElement("h2");
    nuevoH2.textContent = "Título nuevo";
    section.appendChild(nuevoH2);
    const p = document.createElement("p");
    p.textContent = "Descripción generada";
    section.appendChild(p);
    const ul = document.createElement("ul");
    for (let i = 1; i <= 3; i++) {
        const li = document.createElement("li");
        li.textContent = `Ítem ${i}`;
        ul.appendChild(li);
    }
    section.appendChild(ul);
    const h2Original = section.querySelector("h2:first-of-type");
    if (h2Original && h2Original !== nuevoH2) {
        h2Original.remove();
        console.log("H2 original eliminado.");
    }
}
