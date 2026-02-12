document.addEventListener("DOMContentLoaded", function () {

    const cajas = document.querySelectorAll(".row > div");

    cajas.forEach(function (caja) {
        caja.addEventListener("click", function () {

            const colores = [
                "blue",
                "pink",
                "blue",
                "purple",
                "pink",
                "blue",
                "purple",
                "pink"
            ];

            const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
            caja.style.backgroundColor = colorAleatorio;

        });
    });

});
