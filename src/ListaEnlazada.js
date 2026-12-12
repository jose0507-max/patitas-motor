const Nodo = require("./Nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);

    if (this.cabeza === null) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }

    this.tamanio += 1;
  }

  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);

    if (this.cabeza === null) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza;
      this.cabeza = nuevo;
    }

    this.tamanio += 1;
  }

  recorrer(visitar) {
    let actual = this.cabeza;

    while (actual !== null) {
      visitar(actual.dato);
      actual = actual.siguiente;
    }
  }

  aArreglo() {
    const resultados = [];
    let actual = this.cabeza;

    while (actual !== null) {
      resultados.push(actual.dato);
      actual = actual.siguiente;
    }

    return resultados;
  }

  estaVacia() {
    return this.cabeza === null;
  }

  buscarNodo(condicion) {
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual;
      }
      actual = actual.siguiente;
    }

    return null;
  }

  buscar(condicion) {
    const nodo = this.buscarNodo(condicion);
    return nodo === null ? null : nodo.dato;
  }

  insertarDespuesDe(condicion, dato) {
    const referencia = this.buscarNodo(condicion);

    if (referencia === null) {
      return false;
    }

    const nuevo = new Nodo(dato);
    nuevo.siguiente = referencia.siguiente;
    referencia.siguiente = nuevo;

    if (referencia === this.cola) {
      this.cola = nuevo;
    }

    this.tamanio += 1;
    return true;
  }
}

module.exports = ListaEnlazada;