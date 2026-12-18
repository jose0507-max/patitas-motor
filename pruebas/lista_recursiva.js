const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

const historiales = [
    {
        mascota: "Lola",
        atenciones: [
            { fecha: "02/02", motivo: "Vacunación", costo: 85000 },
            { fecha: "15/03", motivo: "Control de peso", costo: 40000 },
            { fecha: "20/05", motivo: "Limpieza dental", costo: 150000 },
        ],
    },
    {
        mascota: "Toby",
        atenciones: [
            { fecha: "12/01", motivo: "Consulta general", costo: 60000 },
            { fecha: "08/04", motivo: "Desparasitación", costo: 35000 },
        ],
    },
    {
        mascota: "Mía",
        atenciones: [
            { fecha: "03/02", motivo: "Vacuna triple", costo: 85000 },
            { fecha: "18/04", motivo: "Control", costo: 40000 },
            { fecha: "27/06", motivo: "Radiografía", costo: 125000 },
        ],
    },
];

function imprimirCapturado(lista, metodo) {
    const salida = [];
    const logOriginal = console.log;
    try {
        console.log = (dato) => salida.push(dato);
        lista[metodo]();
    } finally {
        console.log = logOriginal;
    }
    return salida;
}

for (const { mascota, atenciones } of historiales) {
    const lista = new ListaEnlazada();
    for (const atencion of atenciones) {
        lista.agregarAlFinal(atencion);
    }

    assert.equal(lista.tamanioRecursivo(), lista.tamanio, `tamaño de ${mascota}`);
    assert.equal(lista.costoTotalRecursivo(), lista.costoTotal(), `costo de ${mascota}`);
    assert.equal(
        lista.buscarRecursivo((atencion) => atencion.motivo === atenciones[0].motivo),
        lista.buscar((atencion) => atencion.motivo === atenciones[0].motivo),
        `búsqueda en ${mascota}`,
    );
    assert.equal(lista.buscarRecursivo((atencion) => atencion.motivo === "Inexistente"), null);

    const esperado = lista.aArreglo().reverse();
    assert.deepEqual(imprimirCapturado(lista, "imprimirAlReves"), esperado);
    assert.deepEqual(imprimirCapturado(lista, "imprimirAlRevesIterativo"), esperado);
    console.log(
        `${mascota}: tamaño=${lista.tamanio}, costo=${lista.costoTotal()}, `
        + `búsqueda y orden inverso coinciden.`,
    );
}

const vacia = new ListaEnlazada();
assert.equal(vacia.tamanioRecursivo(), 0);
assert.equal(vacia.costoTotalRecursivo(), 0);
assert.equal(vacia.buscarRecursivo(() => true), null);
assert.deepEqual(imprimirCapturado(vacia, "imprimirAlReves"), []);
assert.deepEqual(imprimirCapturado(vacia, "imprimirAlRevesIterativo"), []);

const unNodo = new ListaEnlazada();
const atencionUnica = { costo: 125 };
unNodo.agregarAlFinal(atencionUnica);
assert.equal(unNodo.tamanioRecursivo(), 1);
assert.equal(unNodo.costoTotalRecursivo(), 125);
assert.equal(unNodo.buscarRecursivo((atencion) => atencion === atencionUnica), atencionUnica);
assert.deepEqual(imprimirCapturado(unNodo, "imprimirAlReves"), [atencionUnica]);
assert.deepEqual(imprimirCapturado(unNodo, "imprimirAlRevesIterativo"), [atencionUnica]);

const listaGrande = new ListaEnlazada();
for (let indice = 0; indice < 100000; indice += 1) {
    listaGrande.agregarAlFinal({ costo: 1 });
}
assert.equal(listaGrande.tamanio, 100000);

let errorDePila = null;
try {
    listaGrande.tamanioRecursivo();
} catch (error) {
    if (!(error instanceof RangeError)) {
        throw error;
    }
    errorDePila = error;
}

assert.ok(errorDePila, "100.000 nodos deben exceder el límite de llamadas recursivas.");
assert.match(errorDePila.message, /Maximum call stack size exceeded/);
console.log(`100.000 nodos: ${errorDePila.name}: ${errorDePila.message}`);
console.log("Pruebas recursivas e iterativas correctas.");
