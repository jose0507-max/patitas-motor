const ListaEnlazada = require('./ListaEnlazada');

class Cola{
    constructor(){
        this.lista = new ListaEnlazada();
    }

    encolar(dato){
        this.lista.agregarAlFinal(dato);
    }

    desencolar() {
        return this.eliminarPrimero();
    }

    eliminarPrimero(){
        if (this.lista.estaVacia()) {
            return null;
        }

        const eliminado = this.lista.cabeza.dato;
        this.lista.cabeza = this.lista.cabeza.siguiente;

        if (this.lista.cabeza === null) {
            this.lista.cola = null;
        }
        this.lista.tamanio -= 1;
        return eliminado;
    }
    verFrente(){
        return this.lista.cabeza;
    }

    tamanioCola(){
        return this.lista.tamanio;
    }
}

module.exports = Cola;