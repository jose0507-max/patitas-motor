const assert = require("node:assert/strict");
const Editor = require("../src/dominio/Editor");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");

const pila = new Pila();
assert.equal(pila.estaVacia(), true);
assert.equal(pila.tamanio(), 0);
assert.equal(pila.verTope(), null);
assert.equal(pila.desapilar(), null);
pila.apilar("A");
pila.apilar("B");
assert.equal(pila.verTope(), "B");
assert.equal(pila.tamanio(), 2);
assert.equal(pila.desapilar(), "B");
assert.equal(pila.desapilar(), "A");
assert.equal(pila.estaVacia(), true);

const registro = new RegistroClinico();
const editor = new Editor(registro);
assert.equal(editor.deshacer(), false);
assert.equal(editor.rehacer(), false);
const atenciones = {
    A: { id: "A", motivo: "Vacuna" },
    B: { id: "B", motivo: "Control" },
    C: { id: "C", motivo: "Desparasitación" },
};

function idsDelHistorial() {
    return registro.historiales.get("lola")?.aArreglo().map(({ id }) => id) ?? [];
}

function accionesDe(pilaAcciones) {
    const resultado = [];
    for (let nodo = pilaAcciones.tope; nodo !== null; nodo = nodo.siguiente) {
        resultado.unshift(`${nodo.dato.tipo === "agregar" ? "+" : "-"}${nodo.dato.atencion.id}`);
    }
    return resultado;
}

function verificarPaso(nombre, historial, deshacer, rehacer) {
    assert.deepEqual(idsDelHistorial(), historial, `historial tras ${nombre}`);
    assert.deepEqual(accionesDe(editor.pilaDeshacer), deshacer, `pila deshacer tras ${nombre}`);
    assert.deepEqual(accionesDe(editor.pilaRehacer), rehacer, `pila rehacer tras ${nombre}`);
    console.log(
        `${nombre}: historial=[${historial.join(", ")}], `
        + `deshacer=[${deshacer.join(", ")}], rehacer=[${rehacer.join(", ")}]`,
    );
}

editor.agregar("Lola", atenciones.A);
verificarPaso("1. agregar A", ["A"], ["+A"], []);

editor.agregar("Lola", atenciones.B);
verificarPaso("2. agregar B", ["A", "B"], ["+A", "+B"], []);

assert.equal(editor.eliminar("Lola", (atencion) => atencion.id === "A"), atenciones.A);
verificarPaso("3. eliminar A", ["B"], ["+A", "+B", "-A"], []);

assert.equal(editor.deshacer(), true);
verificarPaso("4. deshacer", ["A", "B"], ["+A", "+B"], ["-A"]);

assert.equal(editor.deshacer(), true);
verificarPaso("5. deshacer", ["A"], ["+A"], ["-A", "+B"]);

assert.equal(editor.rehacer(), true);
verificarPaso("6. rehacer", ["A", "B"], ["+A", "+B"], ["-A"]);

editor.agregar("Lola", atenciones.C);
verificarPaso("7. agregar C", ["A", "B", "C"], ["+A", "+B", "+C"], []);

assert.equal(editor.rehacer(), false);
verificarPaso("8. rehacer vacío", ["A", "B", "C"], ["+A", "+B", "+C"], []);

assert.equal(editor.eliminar("Lola", (atencion) => atencion.id === "inexistente"), null);
assert.equal(editor.deshacer(), true);
while (editor.deshacer()) {
    // Vacía la pila para verificar que deshacer repetido llega al caso vacío.
}
assert.equal(editor.deshacer(), false);
while (editor.rehacer()) {
    // Vacía la pila para verificar que rehacer repetido llega al caso vacío.
}
assert.equal(editor.rehacer(), false);

const historial = registro.historiales.get("lola");
assert.equal(historial.cabeza.dato, atenciones.A);
assert.equal(historial.cola.dato, atenciones.C);
assert.equal(historial.tamanio, registro.atenciones);

const editorDeEliminacion = new Editor(new RegistroClinico());
editorDeEliminacion.agregar("Lola", atenciones.A);
editorDeEliminacion.agregar("Lola", atenciones.B);
assert.equal(
    editorDeEliminacion.eliminar("Lola", (atencion) => atencion.id === "A"),
    atenciones.A,
);
assert.equal(editorDeEliminacion.deshacer(), true);
assert.deepEqual(
    editorDeEliminacion.registro.historiales.get("lola").aArreglo(),
    [atenciones.A, atenciones.B],
);
assert.equal(
    editorDeEliminacion.eliminar("Lola", (atencion) => atencion.id === "B"),
    atenciones.B,
);
assert.equal(editorDeEliminacion.pilaRehacer.estaVacia(), true);
assert.equal(editorDeEliminacion.rehacer(), false);
assert.deepEqual(
    editorDeEliminacion.registro.historiales.get("lola").aArreglo(),
    [atenciones.A],
);

console.log("Pruebas de pila y editor correctas.");
