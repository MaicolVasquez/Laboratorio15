const divs = document.querySelectorAll("div");

const colores = ["red", "blue", "green", "purple", "orange"];

divs.forEach((div, index) => {
    div.style.backgroundColor = colores[index % colores.length];
});
