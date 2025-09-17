    const boton = document.getElementById("boton");
    const textoBoton = document.getElementById("textoboton");
    const cambiarTexto = document.getElementById("cambiarTexto");
    const imagen = document.getElementById("imagen");
    const btnCambiarTodo = document.getElementById("cambiarTodo");
    const btnInyectarParrafo = document.getElementById("inyectarParrafo");
    // Oculta el texto al cargar la página

    textoBoton.style.display = "none";
    cambiarTexto.style.display = "none";

    boton.onclick = aparecerTextoF;

    cambiarTexto.onclick = cambiarTextoF;

    imagen.onclick = cambiarImagenF;

    btnCambiarTodo.onclick = cambiarTodo;

    btnInyectarParrafo.onclick = inyectarParrafo;

    function aparecerTextoF() {
        if (textoBoton.style.display === "none") {
            textoBoton.style.display = "block";
            document.body.setAttribute("style", "background-color: black; color: white;");
            cambiarTexto.style.display = "block";

        } else {
            textoBoton.style.display = "none";
            document.body.setAttribute("style", "background-color: white; color: black;");
            cambiarTexto.style.display = "none";
        }
    }

    function cambiarTextoF() {
        if (textoBoton.innerHTML === "¡Hola, Mundo!") {
            textoBoton.innerHTML = "¡Adiós, Mundo!";
            textoBoton.style.fontSize = "12px";
            textoBoton.style.fontWeight = "bold";
            textoBoton.style.color = "red";
        } else {
            textoBoton.innerHTML = "¡Hola, Mundo!";
            textoBoton.style.fontSize = "16px";
            textoBoton.style.fontWeight = "normal";
            textoBoton.style.color = "white";
        }


    }

    function cambiarImagenF() {
        if (imagen.getAttribute('src') === "images/jamon.webp") {
            imagen.src = "images/chorizo.jpeg";

        } else {
            imagen.src = "images/jamon.webp";
        }

    }

    function cambiarTodo() {

        cambiarTextoF();

        cambiarImagenF()

        alert("FIN")
    }

    function inyectarParrafo() {
        document.write("<p> La mejor casa de jamones </p>")

    }




