// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];

function sortearAmigo(){
    if(amigos.length === 0){
        alert("No hay amigos para sortear.");
        return;
    }

    const amigoSeleccionado = amigos[Math.floor(Math.random() * amigos.length)];
    const h2 = document.getElementById("resultado");
    h2.textContent = `El amigo seleccionado es: ${amigoSeleccionado}`;
}

function agregarAmigo(){
    let nombre = document.getElementById("amigo").value;

    if(nombre.trim() === ""){
        alert("Por favor, ingresa un nombre.");
        return;
    }

    amigos.push(nombre);
    console.log(amigos);

    document.getElementById("amigo").value = "";
    //Sirve para limpiar el campo de entrada después de agregar un amigo

    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // limpiar lista anterior

    amigos.forEach(amigo => {
    const li = document.createElement("li");
    li.textContent = amigo;
    lista.appendChild(li);
    });
}