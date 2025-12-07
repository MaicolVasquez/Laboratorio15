const items = document.querySelectorAll("li");

items.forEach(li => {
    li.classList.add("resaltado");    

    if (li.classList.contains("oculto")) {
        li.classList.remove("oculto"); 
    }
});
