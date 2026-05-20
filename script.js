const hobbies = [];

function agregarHobby() {
    const input = document.getElementById("hobby");
    const div = document.getElementById("hobby-msg");
    const hobby = input.value.trim();

    if (hobby != "") {
        hobbies.push(hobby);
        actualizarLista();
        input.value = "";
        div.innerText = "";
    } else {
        div.innerText = "Debe escribir una afición antes de agregar";
    }
}

function actualizarLista() {
    const ul = document.getElementById("lista-hobbies");
    ul.innerHTML = "";

    for (let i = 0; i < hobbies.length; i++) {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.innerText = hobbies[i];

        const btnEliminar = document.createElement("button");
        btnEliminar.innerText = "X";
        btnEliminar.className = "btn btn-danger btn-sm";
        btnEliminar.onclick = function() {
            hobbies.splice(i, 1);
            actualizarLista();
        };

        li.appendChild(btnEliminar);
        ul.appendChild(li);
    }
}

function limpiarFormulario() {
    hobbies.length = 0;
    actualizarLista();
    
    const mensajes = [
        "username-msg", "password-msg", "confirmar-msg", 
        "direccion-msg", "comuna-msg", "telefono-msg", 
        "web-msg", "hobby-msg"
    ];
    
    mensajes.forEach(id => {
        document.getElementById(id).innerText = "";
    });
}

function validar() {
    const v1 = validarUsername();
    const v2 = validarPassword();
    const v3 = validarConfirmacion();
    const v4 = validarDireccion();
    const v5 = validarComuna();
    const v6 = validarTelefono();
    const v7 = validarWeb();
    const v8 = validarHobbies();

    if (v1 && v2 && v3 && v4 && v5 && v6 && v7 && v8) {
        const usuario = {
            nombreUsuario: document.getElementById("username").value,
            clave: document.getElementById("password").value,
            direccion: document.getElementById("direccion").value,
            comuna: document.getElementById("comuna").value,
            telefono: document.getElementById("telefono").value,
            paginaWeb: document.getElementById("web").value,
            aficiones: [...hobbies]
        };

        console.log("Objeto de Usuario creado:", usuario);
        alert("Registro completado con éxito");
        return true;
    }

    return false;
}

function validarUsername() {
    const input = document.getElementById("username");
    const div = document.getElementById("username-msg");
    const username = input.value;

    if (username == "") {
        div.innerText = "Debe ingresar un nombre de usuario";
        return false;
    } else if (username.length < 5 || username.length > 10) {
        div.innerText = "El nombre de usuario debe tener entre 5 y 10 caracteres";
        return false;
    }

    const primera = username[0];
    const esLetraInicio = (primera >= 'A' && primera <= 'Z') || (primera >= 'a' && primera <= 'z');
    if (!esLetraInicio) {
        div.innerText = "Debe comenzar con una letra";
        return false;
    }

    let numerosEncontrados = false;
    for (let i = 0; i < username.length; i++) {
        const c = username[i];
        const esLetra = (c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z');
        const esNumero = (c >= '0' && c <= '9');

        if (!esLetra && !esNumero) {
            div.innerText = "No puede contener caracteres especiales ni acentos";
            return false;
        }
        if (esNumero) {
            numerosEncontrados = true;
        }
        if (numerosEncontrados && esLetra) {
            div.innerText = "Los dígitos solo pueden ir al final";
            return false;
        }
    }

    div.innerText = "";
    return true;
}

function validarPassword() {
    const input = document.getElementById("password");
    const div = document.getElementById("password-msg");
    const username = document.getElementById("username").value;
    const password = input.value;

    if (password == "") {
        div.innerText = "Debe ingresar una contraseña";
        return false;
    } else if (password.length < 3 || password.length > 6) {
        div.innerText = "La contraseña debe tener de 3 a 6 caracteres";
        return false;
    }

    let tieneLetra = false;
    let tieneNumero = false;
    for (let i = 0; i < password.length; i++) {
        const c = password[i];
        if ((c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z')) {
            tieneLetra = true;
        }
        if (c >= '0' && c <= '9') {
            tieneNumero = true;
        }
    }

    if (!tieneLetra || !tieneNumero) {
        div.innerText = "Debe contener al menos un dígito y una letra";
        return false;
    } else if (username != "" && password.includes(username)) {
        div.innerText = "La contraseña no puede contener el nombre de usuario";
        return false;
    } else {
        div.innerText = "";
        return true;
    }
}

function validarConfirmacion() {
    const input = document.getElementById("confirmar");
    const div = document.getElementById("confirmar-msg");
    const password = document.getElementById("password").value;
    const confirmar = input.value;

    if (confirmar != password) {
        div.innerText = "La confirmación debe coincidir con la contraseña";
        return false;
    } else {
        div.innerText = "";
        return true;
    }
}

function validarDireccion() {
    const input = document.getElementById("direccion");
    const div = document.getElementById("direccion-msg");
    const direccion = input.value;

    if (direccion == "") {
        div.innerText = "Debe ingresar una dirección";
        return false;
    } else {
        div.innerText = "";
        return true;
    }
}

function validarComuna() {
    const input = document.getElementById("comuna");
    const div = document.getElementById("comuna-msg");
    const comuna = input.value;

    if (comuna == "") {
        div.innerText = "Debe seleccionar una comuna";
        return false;
    } else {
        div.innerText = "";
        return true;
    }
}

function validarTelefono() {
    const input = document.getElementById("telefono");
    const div = document.getElementById("telefono-msg");
    const telefono = input.value;

    if (telefono == "") {
        div.innerText = "Debe ingresar un número de teléfono";
        return false;
    } else if (telefono.length < 8 || telefono.length > 12) {
        div.innerText = "El número de teléfono debe tener entre 8 y 12 caracteres";
        return false;
    }

    for (let i = 0; i < telefono.length; i++) {
        const c = telefono[i];
        if (!(c >= '0' && c <= '9')) {
            div.innerText = "El número de teléfono solo debe contener dígitos";
            return false;
        }
    }

    div.innerText = "";
    return true;
}

function validarWeb() {
    const input = document.getElementById("web");
    const div = document.getElementById("web-msg");
    const web = input.value;

    if (web == "") {
        div.innerText = "";
        return true;
    }

    const tienePrefijo = web.startsWith("http://") || web.startsWith("https://");
    if (!tienePrefijo) {
        div.innerText = "La URL debe comenzar con http:// o https://";
        return false;
    } else if (web.indexOf(".") == -1) {
        div.innerText = "La URL debe tener un formato de dominio válido (ej: .cl)";
        return false;
    } else {
        div.innerText = "";
        return true;
    }
}

function validarHobbies() {
    const div = document.getElementById("hobby-msg");

    if (hobbies.length < 2) {
        div.innerText = "Debe ingresar al menos 2 aficiones";
        return false;
    } else {
        div.innerText = "";
        return true;
    }
}