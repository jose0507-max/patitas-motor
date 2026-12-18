const Cola = require("../estructuras/Cola");

class Recepcion {
    constructor(log = (mensaje) => console.log(mensaje)) {
        this.urgencias = new Cola();
        this.generales = new Cola();
        this.log = log;
    }

    registrarLlegada(turno) {
        if (!turno || !turno.tipo) {
            throw new TypeError("El turno debe indicar el tipo de atención.");
        }

        if (turno.tipo === "urgencia") {
            this.urgencias.encolar(turno);
        } else if (turno.tipo === "general") {
            this.generales.encolar(turno);
        } else {
            throw new RangeError(`Tipo de atención desconocido: ${turno.tipo}`);
        }

        return turno;
    }

    llamarSiguiente() {
        if (this.urgencias.tamanioCola() > 0) {
            return this.urgencias.desencolar();
        }
        if (this.generales.tamanioCola() > 0) {
            return this.generales.desencolar();
        }

        this.log("Sala vacía: no hay turnos para llamar.");
        return null;
    }
}

module.exports = Recepcion;
