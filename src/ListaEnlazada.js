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

  insertarEn(indice, dato) {
    if (!Number.isInteger(indice) || indice < 0 || indice > this.tamanio) {
      throw new RangeError("El índice de inserción está fuera de rango.");
    }

    if (indice === 0) {
      this.agregarAlInicio(dato);
      return;
    }
    if (indice === this.tamanio) {
      this.agregarAlFinal(dato);
      return;
    }

    let anterior = this.cabeza;
    for (let posicion = 1; posicion < indice; posicion += 1) {
      anterior = anterior.siguiente;
    }

    const nuevo = new Nodo(dato);
    nuevo.siguiente = anterior.siguiente;
    anterior.siguiente = nuevo;
    this.tamanio += 1;
  }

  eliminar(condicion) {
    if (typeof condicion !== "function") {
      throw new TypeError("La condición de eliminación debe ser una función.");
    }

    let anterior = null;
    let actual = this.cabeza;
    let indice = 0;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        if (anterior === null) {
          this.cabeza = actual.siguiente;
        } else {
          anterior.siguiente = actual.siguiente;
        }

        if (actual === this.cola) {
          this.cola = anterior;
        }

        this.tamanio -= 1;
        return { dato: actual.dato, indice };
      }

      anterior = actual;
      actual = actual.siguiente;
      indice += 1;
    }

    return null;
  }

  eliminarEn(indice) {
    if (!Number.isInteger(indice) || indice < 0 || indice >= this.tamanio) {
      throw new RangeError("El índice de eliminación está fuera de rango.");
    }

    let anterior = null;
    let actual = this.cabeza;
    for (let posicion = 0; posicion < indice; posicion += 1) {
      anterior = actual;
      actual = actual.siguiente;
    }

    if (anterior === null) {
      this.cabeza = actual.siguiente;
    } else {
      anterior.siguiente = actual.siguiente;
    }

    if (actual === this.cola) {
      this.cola = anterior;
    }

    this.tamanio -= 1;
    return actual.dato;
  }
}

module.exports = ListaEnlazada;