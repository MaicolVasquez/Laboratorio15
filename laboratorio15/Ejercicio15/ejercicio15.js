function clonarArticle() {
    const main = document.querySelector("main");
    const primerArticle = document.querySelector("article");

    if (primerArticle) {
        const clon = primerArticle.cloneNode(true);
        main.appendChild(clon);
        console.log("Artículo clonado y agregado.");
    } else {
        console.log("No se encontró ningún <article>.");
    }
}
