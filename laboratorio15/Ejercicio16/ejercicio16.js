function moverLi() {
    const ul = document.querySelector("ul"); 
    const ultimoLi = ul.lastElementChild;    

    if (ultimoLi) {
        ul.insertBefore(ultimoLi, ul.firstElementChild); 
        console.log("Último <li> movido al principio.");
    } else {
        console.log("La lista está vacía.");
    }
}
