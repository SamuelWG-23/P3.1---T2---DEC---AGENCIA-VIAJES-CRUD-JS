class viaje {
    constructor(codigo, destino, precio, disponibilidad = true) {
    this.codigo = codigo; //codigo: string (Identificador único del viaje)
    this.destino = destino;//destino: string (Lugar al que se realiza el viaje)
    this.precio = precio;//precio: number (Costo del viaje)
    this.disponibilidad = disponibilidad;//disponibilidad: boolean (true por defecto, indica si está disponible)
    }
    getInfo() {
        return `Viaje [${this.codigo}] a ${this.destino}, precio: ${this.precio} euros`;
    }
}

class cliente {
    constructor(nombre, apellido, email, telefono) {
        this.nombre = nombre;//nombre: string (Nombre del cliente)
        this.apellido = apellido;//apellido: string (Apellido del cliente)
        this.email = email;//email: string (Correo electrónico del cliente)
        this.telefono = telefono;//telefono: string (Número de contacto)
    }
    getResumen() {
        return `Cliente: ${this.nombre} ${this.apellido}, Email: ${this.email}, Teléfono: ${this.telefono}`;
    }
}

class reserva {
    constructor(cliente, viaje) {
        this.cliente = cliente;//cliente: Cliente (El cliente que realiza la reserva)
        this.viaje = viaje;//viaje: Viaje (El viaje reservado)
    }
    getResumen() {
        return `${this.cliente.getResumen()}\nReservó: ${this.viaje.getInfo()}`;
    }
}

const fname = document.getElementById("fname");
const lname = document.getElementById("lname");
const email = document.getElementById("email");
const number = document.getElementById("number");
const tboody = document.getElementById("tbody")








