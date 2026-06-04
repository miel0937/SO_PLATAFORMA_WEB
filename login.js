console.log("Logica.js cargado correctamente");
function registrar(){
    alert("Entre a registrar");
    let nombre = document.getElementById("nombre").value;
    let email= document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(nombre === "" || email === "" || password === ""){
        alert("Por favor, complete todos los campos.");
        return;

    }
    let usuario = {
        nombre: nombre,
        email: email,
        password: password
    };
    localStorage.setItem("usuario", JSON.stringify(usuario));
    console.log("Registro exitoso. Ahora puedes iniciar sesión.");
}
    function login(event){
        event.preventDefault();
        alert("entrando a login");
    let email = document.getElementById("email").value
    let password = document.getElementById("password").value;

    let datos = localStorage.getItem("usuarios");
    if(datos === null){
        alert("No se encontró ningún usuario registrado con ese correo electrónico.");
        return;
    }
    alert("Bienvenido😎🫡");
}

let usuario = JSON.parse(localStorage.getItem("usuarios"));
if(usuario.password === password){
    localStorage.setItem("usuarioActivo", usuario.nombre);

        window.location.href = "dashboard.html";
    }else{
    alert("Contraseña incorrecta. Inténtalo de nuevo.");
    }