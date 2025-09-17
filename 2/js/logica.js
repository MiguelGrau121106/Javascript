const nombre_usuario = document.getElementById('nombre-usuario');
const descripcion_usuario = document.getElementById('descripcion-usuario');
const foto_perfil = document.getElementById('foto-perfil');
const tarjeta_perfil = document.getElementById('tarjeta-perfil');

function cambiarDatos() {
    if (nombre_usuario.innerText === 'Miguel Grau') {
        nombre_usuario.innerHTML = "Juan Pérez";
        descripcion_usuario.innerHTML = "Desarrollador web con 5 años de experiencia en front-end y back-end.";

    } else {
        nombre_usuario.innerHTML = "Miguel Grau";
        descripcion_usuario.innerHTML = "Programador";
    }
    console.log("Datso del perfil actualizados" );
}

function cambiarImagen() {
    if (foto_perfil.getAttribute('src') === 'images/perfil-foto.png') {
        foto_perfil.src = 'images/perfil-foto-2.jpg';
    }
    else {
        foto_perfil.src = 'images/perfil-foto.png';

    }
    console.log(foto_perfil.getAttribute('src'));


}

function cambiarTema() {
    if (tarjeta_perfil.style.backgroundColor === "") {
        tarjeta_perfil.style.backgroundColor = '#000000';
        tarjeta_perfil.style.color = '#ffffff';
        tarjeta_perfil.style.border = '2px solid #ffffff';
        alert("Tema cambiado a oscuro");
    } else{
        tarjeta_perfil.style.backgroundColor = '';
        tarjeta_perfil.style.color = '#000000';
        tarjeta_perfil.style.border = '2px solid #000000';
        alert("Tema cambiado a claro");
    }
}

function cambiarTodo() {
    cambiarDatos();
    cambiarImagen();
    cambiarTema();
}

