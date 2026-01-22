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

class vuelo extends viaje {
    constructor(codigo, destino, precio, aerolinea, duracion) {
        super(codigo, destino, precio);
        this.aerolinea = aerolinea;//aerolinea: string (Nombre de la aerolínea)
        this.duracion = duracion;//duracion: number (Duración del vuelo en horas)
    }
    getInfo() {
        return `${super.getInfo()}, Aerolínea: ${this.aerolinea}, Duración: ${this.duracion} horas`;
    }

}

class hotel extends viaje {
    constructor(codigo, destino, precio, estrellas, tipoHabitacion) {
        super(codigo, destino, precio);
        this.estrellas = estrellas;//estrellas: number (Número de estrellas del hotel)
        this.tipoHabitacion = tipoHabitacion;//tipoHabitacion: string (Tipo de habitación: "Doble", "Individual", etc.)
    }
    getInfo() {
        return `${super.getInfo()}, Hotel ${this.estrellas} estrellas, Habitación: ${this.tipoHabitacion}`;
    }
}

class paquete extends viaje {
    constructor(codigo, destino, precio, vuelo, hotel) {
        super(codigo, destino, precio);
        this.vuelo = vuelo;//vuelo: Vuelo (Objeto de la clase Vuelo)
        this.hotel = hotel;//hotel: Hotel (Objeto de la clase Hotel)
    }
    getInfo() {
        return `${super.getInfo()}\n - Vuelo: ${this.vuelo.getInfo()}\n - Hotel: ${this.hotel.getInfo()}`;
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














