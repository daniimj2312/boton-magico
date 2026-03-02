let contador = 0;

const boton = document.getElementById("boton");
const numero = document.getElementById("numero");

const colores = ["#f8bbd0", "#b2dfdb", "#ffe082", "#c5cae9", "#ffccbc"];

boton.addEventListener("click", function() {
    contador++;
    numero.textContent = contador;

    document.body.style.backgroundColor = colores[contador % colores.length];
});