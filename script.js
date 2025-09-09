let saldo = 1000000;
const claveCorrecta = "1234";

function login() {
    let clave = prompt("Ingrese su clave");
    if (clave == claveCorrecta){
        alert("Bienvenido!");
        menu();
    } else {
        alert("La clave ingresada es incorrecta. Intentelo nuevamente."); //*1.
    }
}

function menu(){
    let opcion;
    do {
        opcion = prompt("Seleccione una opción para continuar:\n1. Consultar Saldo\n2. Extracción\n3. Depositar\n4. Salir");
        switch(opcion){
            case "1":
                consultarSaldo();
                break;
            case "2":
                extraccion();
                break;
            case "3":
                depositar();
                break;
            case "4":
                alert("Gracias por utilizar el servicio. Que tenga buenos días.");
            default:
                alert("La opción ingresada es incorrecta. Ingrese un número para continuar.");
                break; //*2.
        }
    } while(opcion !== "4");
}

function consultarSaldo(){
    alert("Tu saldo acual es de: $"+ saldo);
    console.log("Saldo actual: $", saldo);
}

function extraccion(){
    let monto = parseInt(prompt("Qué monto desea extraer?"));
    if (monto <= saldo){
        saldo -= monto;
        alert("Retiro exitoso.\nTu nuevo saldo es de: $"+ saldo);
        console.log("Extracción de: $", monto);
        console.log("Saldo actual: $", saldo);
    }else {
        alert("Fondos insuficientes. Ingrese otro monto.");
    }
}

function depositar(){
    let monto = parseInt(prompt("Qué monto desea depositar?"));
    saldo += monto;
    alert("El deposito fue exitoso.\nTu nuevo saldo es de: $"+ saldo);
    console.log("Depósito de: $",monto);
    console.log("Saldo actual: $",saldo);
}

login();


//Hola profe, le marqué con *dos partes en las que tengo dudas.

//1. Acá quiero que si ingreso la contraseña incorrecta vuelva a aparecer el prompt para ingresar la clave, pero sólo dice que es incorrecta y hay que actualizar la página para que vuelva a saltar el prompt.

//2. Y en esta parte, al poner la opción de salir, primero muesta el saludo indicado si se ingresa la opción "4", pero después muestra el alert del default, aunque el valor sea "4", que es una de las opciones, no entiendo por qué. 