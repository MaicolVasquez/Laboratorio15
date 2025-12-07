function crearLista() {
    const ul = document.createElement("ul");

    const cantidad = 4;

    for (let i = 1; i <= cantidad; i++) {
        const li = document.createElement("li");
        const span = document.createElement("span");

        span.textContent = "Nivel interno";
        li.appendChild(span);

        ul.appendChild(li);
    }

    document.body.appendChild(ul);
}
