let seccion = document.querySelector('section');
if (!seccion) {
  seccion = document.createElement('section');
  document.body.appendChild(seccion);
}
const ul = document.createElement('ul');
for (let i = 1; i <= 5; i++) {
  const li = document.createElement('li');
  li.textContent = `Elemento ${i}`;
  ul.appendChild(li);
}
seccion.appendChild(ul);
console.log('Ejercicio 11: <ul> con 5 <li> insertado en la <section>.');

