function Automovil(marca, modelo, color, anio, titular){
    this.marca = marca;
    this.modelo = modelo;
    this.color = color;
    this.anio = anio;
    this.titular = titular;
}

let automovil1 = new Automovil('Toyota', 'Corolla', 'Azul marino', 2018, 'Laura Hernandez');
let automovil2 = new Automovil('Ford', 'Mustang', 'Rojo', 2021, 'Carlos Méndez');
let automovil3 = new Automovil('Volkswagen', 'Jetta', 'Blanco', 2015, 'Sofía Ramírez');
let automoviles = [automovil1, automovil2, automovil3];

Automovil.prototype.venderAutomovil = function(nuevoTitular){
    this.titular = nuevoTitular
};

Automovil.prototype.verAuto = function() {
    return `${this.marca} ${this.modelo} - ${this.anio} - ${this.titular}`;
};

Automovil.prototype.encender = function(){
    alert('El automovil fue encendido');
};

function asignarTitular(){
    let nuevoTitular = document.getElementById('titular').value;
    automovil1.venderAutomovil(nuevoTitular);
}


function mostrarAutos(){
    let lista = document.getElementById('listaAutos');
    lista.innerHTML = ""; // limpia la lista

    for (let automovil of automoviles) {
        let item = document.createElement('li');
        item.innerText = automovil.verAuto();
        item.className = "list-group-item bg-dark text-light border-secondary";
        lista.appendChild(item);
    }
}


function encenderAuto(){
    automovil1.encender();
}
