function eliminarUltimo() {
    const ultimoP = document.querySelector("p:last-of-type");

    if (ultimoP) {
        ultimoP.remove();
        console.log("Último <p> eliminado.");
    } else {
        console.log("Ya no queda ningún <p> para eliminar.");
    }
}
