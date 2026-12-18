const ListaEnlazada = require("../estructuras/ListaEnlazada");

class RegistroClinico {
    constructor() {
        this.historiales = new Map();
        this.atenciones = 0;
    }

    registrarAtencion(mascota, atencion) {
        this._obtenerOCrearHistorial(mascota).agregarAlFinal(atencion);
        this.atenciones += 1;
        return { msg: "Registrado" };
    }

    eliminarAtencion(mascota, condicion) {
        if (typeof condicion !== "function") {
            throw new TypeError("La condición de eliminación debe ser una función.");
        }

        const clave = this._normalizarMascota(mascota);
        const historial = this.historiales.get(clave);
        if (!historial) {
            return null;
        }

        const eliminada = historial.eliminar(condicion);
        if (eliminada === null) {
            return null;
        }

        this.atenciones -= 1;
        return { atencion: eliminada.dato, indice: eliminada.indice };
    }

    eliminarAtencionEn(mascota, indice) {
        const historial = this.historiales.get(this._normalizarMascota(mascota));
        if (!historial || !Number.isInteger(indice) || indice < 0 || indice >= historial.tamanio) {
            return null;
        }

        this.atenciones -= 1;
        return historial.eliminarEn(indice);
    }

    insertarAtencion(mascota, atencion, indice) {
        const clave = this._normalizarMascota(mascota);
        const historial = this.historiales.get(clave);
        const tamanio = historial ? historial.tamanio : 0;
        if (!Number.isInteger(indice) || indice < 0 || indice > tamanio) {
            throw new RangeError("El índice de inserción está fuera de rango.");
        }

        this._obtenerOCrearHistorial(mascota).insertarEn(indice, atencion);
        this.atenciones += 1;
    }

    tamanioHistorial(mascota) {
        const historial = this.historiales.get(this._normalizarMascota(mascota));
        return historial ? historial.tamanio : 0;
    }

    recorrerTodo(visitar) {
        for (const [mascota, lista] of this.historiales) {
            lista.recorrer((atencion) => {
                visitar(mascota, atencion);
            });
        }
    }

    _normalizarMascota(mascota) {
        if (typeof mascota !== "string" || mascota.trim() === "") {
            throw new TypeError("El nombre de la mascota debe ser un texto no vacío.");
        }
        return mascota.trim().toLowerCase();
    }

    _obtenerOCrearHistorial(mascota) {
        const clave = this._normalizarMascota(mascota);
        if (!this.historiales.has(clave)) {
            this.historiales.set(clave, new ListaEnlazada());
        }
        return this.historiales.get(clave);
    }
}

if (require.main === module) {
    const registro = new RegistroClinico();
    registro.registrarAtencion("Lola", { fecha: "2026-01-10", motivo: "Vacuna" });
    registro.registrarAtencion("Lola", { fecha: "2026-03-05", motivo: "Control" });
    registro.registrarAtencion("Lola", { fecha: "2026-06-20", motivo: "Desparasitación" });

    registro.recorrerTodo((nombre, atencion) => {
        console.log(`${nombre}: ${atencion.fecha} - ${atencion.motivo}`);
    });
}

module.exports = RegistroClinico;