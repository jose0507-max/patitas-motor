const assert = require("node:assert/strict");
const Cola = require("../src/estructuras/Cola");
const Recepcion = require("../src/dominio/Recepcion");
const { simularJornada, turnos } = require("../src/dominio/simulacion");

const cola = new Cola();
const primerTurno = { mascota: "Primero" };
assert.equal(cola.desencolar(), null);
cola.encolar(primerTurno);
assert.equal(cola.desencolar(), primerTurno);
assert.equal(cola.desencolar(), null);

const mensajes = [];
const logOriginal = console.log;
let jornada;
try {
    console.log = (...valores) => mensajes.push(valores.join(" "));
    jornada = simularJornada(turnos);
    const mananaVacia = simularJornada([]);
    assert.deepEqual(mananaVacia.resultados, []);
    assert.equal(mananaVacia.registro.atenciones, 0);
    const recepcionVacia = new Recepcion();
    assert.equal(recepcionVacia.llamarSiguiente(), null);
} finally {
    console.log = logOriginal;
}

assert.equal(jornada.resultados.length, 7);
assert.equal(jornada.registro.atenciones, 7);
assert.deepEqual(
    jornada.resultados.map(({ mascota }) => mascota),
    ["Nala", "Luna", "Kira", "Milo", "Simba", "Toby", "Coco"],
);

for (const turno of jornada.resultados) {
    const historial = jornada.registro.historiales.get(turno.mascota.toLowerCase());
    assert.ok(historial, `falta el historial de ${turno.mascota}`);
    assert.equal(historial.tamanio, 1);
    const [atencion] = historial.aArreglo();
    assert.equal(atencion.horaLlegada, turno.horaLlegada);
    assert.equal(atencion.horaAtencion, turno.horaAtencion);
    assert.equal(atencion.horaFin, turno.horaFin);
}

assert.equal(jornada.registro.historiales.get("coco").tamanio, 1);
assert.equal(jornada.registro.historiales.get("simba").tamanio, 1);
assert.equal(
    [...jornada.registro.historiales.values()].reduce((total, historial) => total + historial.tamanio, 0),
    7,
);
assert.ok(mensajes.some((mensaje) => mensaje.includes("Error detectado: Simba quedó registrado en Coco")));
assert.ok(mensajes.some((mensaje) => mensaje.includes("Sala vacía")));
console.log("Pruebas de simulación integrada correctas.");
