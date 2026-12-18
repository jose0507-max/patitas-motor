const Nodo = require("./Nodo");

class Pila {
    constructor() {
        this.tope = null;
        this._tamanio = 0;
    }

    apilar(dato) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.tope;
        this.tope = nuevo;
        this._tamanio += 1;
    }

    desapilar() {
        if (this.estaVacia()) {
            return null;
        }

        const dato = this.tope.dato;
        this.tope = this.tope.siguiente;
        this._tamanio -= 1;
        return dato;
    }

    verTope() {
        return this.estaVacia() ? null : this.tope.dato;
    }

    estaVacia() {
        return this.tope === null;
    }

    tamanio() {
        return this._tamanio;
    }
}

module.exports = Pila;
