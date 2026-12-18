const RegistroClinico = require("./RegistroClinico");
const Pila = require("../estructuras/Pila");

class Editor {
    constructor(registro = new RegistroClinico()) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        const indice = this.registro.tamanioHistorial(mascota);
        const resultado = this.registro.registrarAtencion(mascota, atencion);
        this._vaciarRehacer();
        this.pilaDeshacer.apilar({ tipo: "agregar", mascota, atencion, indice });
        return resultado;
    }

    eliminar(mascota, condicion) {
        const eliminada = this.registro.eliminarAtencion(mascota, condicion);
        if (eliminada === null) {
            return null;
        }

        const accion = {
            tipo: "eliminar",
            mascota,
            atencion: eliminada.atencion,
            indice: eliminada.indice,
        };
        this._vaciarRehacer();
        this.pilaDeshacer.apilar(accion);
        return eliminada.atencion;
    }

    deshacer() {
        if (this.pilaDeshacer.estaVacia()) {
            return false;
        }

        const accion = this.pilaDeshacer.verTope();
        this._revertir(accion);
        this.pilaDeshacer.desapilar();
        this.pilaRehacer.apilar(accion);
        return true;
    }

    rehacer() {
        if (this.pilaRehacer.estaVacia()) {
            return false;
        }

        const accion = this.pilaRehacer.verTope();
        this._aplicar(accion);
        this.pilaRehacer.desapilar();
        this.pilaDeshacer.apilar(accion);
        return true;
    }

    _revertir(accion) {
        if (accion.tipo === "agregar") {
            const eliminada = this.registro.eliminarAtencionEn(accion.mascota, accion.indice);
            if (eliminada !== accion.atencion) {
                throw new Error("No se pudo revertir la atención agregada.");
            }
            return;
        }

        if (accion.tipo === "eliminar") {
            this.registro.insertarAtencion(accion.mascota, accion.atencion, accion.indice);
            return;
        }

        throw new Error(`Tipo de acción desconocido: ${accion.tipo}`);
    }

    _aplicar(accion) {
        if (accion.tipo === "agregar") {
            this.registro.insertarAtencion(accion.mascota, accion.atencion, accion.indice);
            return;
        }

        if (accion.tipo === "eliminar") {
            const eliminada = this.registro.eliminarAtencionEn(accion.mascota, accion.indice);
            if (eliminada !== accion.atencion) {
                throw new Error("No se pudo rehacer la eliminación de la atención.");
            }
            return;
        }

        throw new Error(`Tipo de acción desconocido: ${accion.tipo}`);
    }

    _vaciarRehacer() {
        while (!this.pilaRehacer.estaVacia()) {
            this.pilaRehacer.desapilar();
        }
    }
}

module.exports = Editor;
