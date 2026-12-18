const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { performance } = require("node:perf_hooks");
const vm = require("node:vm");
const Cola = require("../src/Cola");

// Cargar la clase Turno sin modificar src/Turno.js
const rutaTurno = path.join(__dirname, "../src/Turno.js");
const codigoTurno = fs.readFileSync(rutaTurno, "utf8");
const Turno = vm.runInNewContext(`${codigoTurno}\nTurno;`, {}, { filename: rutaTurno });

const CANTIDAD = 100_000;
const turnos = Array.from(
  { length: CANTIDAD },
  (_, i) => new Turno(`Mascota-${i}`, `Tutor-${i}`, `08:${String(i % 60).padStart(2, "0")}`)
);

function medirCola(datos) {
  const cola = new Cola();

  const inicioEncolar = performance.now();
  for (let i = 0; i < datos.length; i += 1) {
    cola.encolar(datos[i]);
  }
  const finEncolar = performance.now();

  assert.equal(cola.tamanioCola(), datos.length);
  assert.equal(cola.verFrente().dato, datos[0]);

  const inicioDesencolar = performance.now();
  for (let i = 0; i < datos.length; i += 1) {
    cola.desencolar();
  }
  const finDesencolar = performance.now();

  assert.equal(cola.tamanioCola(), 0);
  assert.equal(cola.verFrente(), null);

  const encolarMs = finEncolar - inicioEncolar;
  const desencolarMs = finDesencolar - inicioDesencolar;
  return {
    encolarMs,
    desencolarMs,
    totalMs: encolarMs + desencolarMs,
  };
}

function medirArreglo(datos) {
  const arreglo = [];

  const inicioEncolar = performance.now();
  for (let i = 0; i < datos.length; i += 1) {
    arreglo.push(datos[i]);
  }
  const finEncolar = performance.now();

  assert.equal(arreglo.length, datos.length);
  assert.equal(arreglo[0], datos[0]);

  const inicioDesencolar = performance.now();
  for (let i = 0; i < datos.length; i += 1) {
    arreglo.shift();
  }
  const finDesencolar = performance.now();

  assert.equal(arreglo.length, 0);

  const encolarMs = finEncolar - inicioEncolar;
  const desencolarMs = finDesencolar - inicioDesencolar;
  return {
    encolarMs,
    desencolarMs,
    totalMs: encolarMs + desencolarMs,
  };
}

// Calentamiento breve para estabilizar el JIT de V8
medirCola(turnos.slice(0, 1000));
medirArreglo(turnos.slice(0, 1000));

const resultadoCola = medirCola(turnos);
const resultadoArreglo = medirArreglo(turnos);

console.log(`Benchmark con ${CANTIDAD.toLocaleString("es-CO")} turnos:\n`);
console.log(
  `Cola (ListaEnlazada): encolar = ${resultadoCola.encolarMs.toFixed(2)} ms | ` +
    `desencolar = ${resultadoCola.desencolarMs.toFixed(2)} ms | ` +
    `total = ${resultadoCola.totalMs.toFixed(2)} ms`
);
console.log(
  `Arreglo (push/shift): encolar = ${resultadoArreglo.encolarMs.toFixed(2)} ms | ` +
    `desencolar = ${resultadoArreglo.desencolarMs.toFixed(2)} ms | ` +
    `total = ${resultadoArreglo.totalMs.toFixed(2)} ms`
);
console.log(
  `\nFactor de diferencia (total): Arreglo tardó ${(
    resultadoArreglo.totalMs / resultadoCola.totalMs
  ).toFixed(1)}x más que Cola`
);
console.log(
  `Factor de diferencia (desencolar): shift() tardó ${(
    resultadoArreglo.desencolarMs / resultadoCola.desencolarMs
  ).toFixed(1)}x más que desencolar()`
);
