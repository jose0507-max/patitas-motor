const Cola = require("./Cola");

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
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
            return this.urgencias.eliminarPrimero();
        }
        return this.generales.eliminarPrimero();
    }
}

module.exports = Recepcion;
