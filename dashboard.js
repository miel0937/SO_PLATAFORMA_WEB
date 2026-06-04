let nombre = 
localStorage.getItem("usuarioActivo");
if(nombre === null){
    window.location.href = "index.html";
}

document.getElementById("nombreUsuario").textContent = nombre;

function mostrarSeccion(id) {
    
    let secciones = 
    document.querySelectorAll(".seccion");

    secciones.forEach(seccion => {
        sec.style.display = "none";
    });

    documeny.getElementBy(id).sytile.display = "block";
}