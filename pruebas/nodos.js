const assert = require('node:assert/strict');
const Nodo = require('../src/estructuras/Nodo');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

const vacunacion = {
  fecha: '02/02',
  motivo: 'Vacunación',
  veterinario: 'Dra. Ríos',
  costo: 85000,
};
const controlDePeso = {
  fecha: '15/03',
  motivo: 'Control de peso',
  veterinario: 'Dr. Gómez',
  costo: 40000,
};
const limpiezaDental = {
  fecha: '20/05',
  motivo: 'Limpieza dental',
  veterinario: 'Dra. Ríos',
  costo: 150000,
};

const nodoVacunacion = new Nodo(vacunacion);
const nodoControlDePeso = new Nodo(controlDePeso);
const nodoLimpiezaDental = new Nodo(limpiezaDental);

nodoVacunacion.siguiente = nodoControlDePeso;
nodoControlDePeso.siguiente = nodoLimpiezaDental;
const cabeza = nodoVacunacion;

assert.equal(cabeza, nodoVacunacion);
assert.equal(nodoVacunacion.siguiente, nodoControlDePeso);
assert.equal(nodoControlDePeso.siguiente, nodoLimpiezaDental);
assert.equal(nodoLimpiezaDental.siguiente, null);

function formatoPesos(valor) {
  return `$${new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(valor)}`;
}

console.log('Historial de Lola (4 años):');
let actual = cabeza;

while (actual !== null) {
  const atencion = actual.dato;
  console.log(
    `${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | ${formatoPesos(atencion.costo)}`,
  );
  actual = actual.siguiente;
}

let nodoCosto = cabeza;
let costoTotal = 0;

while (nodoCosto !== null) {
  costoTotal += nodoCosto.dato.costo;
  nodoCosto = nodoCosto.siguiente;
}

console.log(`Costo total: ${formatoPesos(costoTotal)}`);
assert.equal(costoTotal, 275000);

console.log('\nRecorrido después de perder el enlace desde el primer nodo:');
nodoVacunacion.siguiente = null;
assert.equal(nodoVacunacion.siguiente, null);
actual = cabeza;

while (actual !== null) {
  console.log(actual.dato.motivo);
  actual = actual.siguiente;
}

const lista = new ListaEnlazada();
lista.agregarAlFinal(vacunacion);
lista.agregarAlFinal(controlDePeso);
lista.agregarAlInicio(limpiezaDental);

assert.equal(lista.tamanio, 3);
assert.equal(lista.cabeza.dato, limpiezaDental);
assert.equal(lista.cabeza.siguiente.dato, vacunacion);
assert.equal(lista.cabeza.siguiente.siguiente.dato, controlDePeso);
assert.equal(lista.cola.dato, controlDePeso);
assert.equal(lista.cola.siguiente, null);

console.log('\nRecorrido de ListaEnlazada:');
lista.recorrer((atencion) => {
  console.log(`${atencion.fecha} | ${atencion.motivo}`);
});

const listaInicioVacia = new ListaEnlazada();
listaInicioVacia.agregarAlInicio(vacunacion);
assert.equal(listaInicioVacia.cabeza, listaInicioVacia.cola);
assert.equal(listaInicioVacia.tamanio, 1);

console.log('Pruebas de ListaEnlazada correctas.');