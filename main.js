/* Menú hamburguesa */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click",()=>{

    navLinks.classList.toggle("active");

});

/* Cerrar menú */

const enlaces = document.querySelectorAll(".nav-links a");

enlaces.forEach(enlace=>{

    enlace.addEventListener("click",()=>{

        navLinks.classList.remove("active");

    });

});

/* Formulario */

const formulario = document.getElementById("formulario");

const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const mensaje = document.getElementById("mensaje");

const mensajeExito = document.getElementById("mensaje-exito");

/* Evento submit */

formulario.addEventListener("submit",(e)=>{

    e.preventDefault();

    limpiarErrores();

    let valido = true;

    if(nombre.value.trim() === ""){

        mostrarError(nombre,"El nombre es obligatorio");
        valido = false;

    }

    if(correo.value.trim() === ""){

        mostrarError(correo,"El correo es obligatorio");
        valido = false;

    }else if(!validarEmail(correo.value)){

        mostrarError(correo,"Correo electrónico inválido");
        valido = false;

    }

    if(mensaje.value.trim() === ""){

        mostrarError(mensaje,"El mensaje es obligatorio");
        valido = false;

    }

    if(valido){

        mensajeExito.textContent = "Reserva enviada correctamente";
        mensajeExito.style.color = "green";

        formulario.reset();

    }

});

/* Mostrar errores */

function mostrarError(input,mensaje){

    const error = document.createElement("p");

    error.textContent = mensaje;
    error.style.color = "red";
    error.classList.add("error");

    input.parentElement.appendChild(error);

}

/* Limpiar errores */

function limpiarErrores(){

    const errores = document.querySelectorAll(".error");

    errores.forEach(error=>{

        error.remove();

    });

    mensajeExito.textContent = "";

}

/* Validar email */

function validarEmail(email){

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);

}

/* Navbar dinámica */

const header = document.querySelector(".header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 50){

        header.style.backgroundColor = "#9a3412";
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.3)";

    }else{

        header.style.backgroundColor = "#c2410c";
        header.style.boxShadow = "none";

    }

});