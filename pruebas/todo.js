const assert = require("node:assert/strict");
const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const {
    buscarServicio,
    catalogo,
    precioPaquete,
    rutaDeServicio,
    serviciosEnRango,
} = require("../src/dominio/catalogo");
const { simularJornada, turnos } = require("../src/dominio/simulacion");

let fallas = 0;

function probar(nombre, prueba) {
    try {
        prueba();
        console.log(`OK - ${nombre}`);
    } catch (error) {
        fallas += 1;
        console.error(`FALLA - ${nombre}: ${error.message}`);
    }
}

probar("Nodo: enlace y final de cadena", () => {
    const primero = new Nodo("A");
    const segundo = new Nodo("B");
    assert.equal(primero.siguiente, null);
    primero.siguiente = segundo;
    assert.equal(primero.siguiente.dato, "B");
    assert.equal(segundo.siguiente, null);
});

probar("ListaEnlazada: inserción, búsqueda y lista vacía", () => {
    const lista = new ListaEnlazada();
    assert.equal(lista.estaVacia(), true);
    assert.equal(lista.buscar(() => true), null);
    lista.agregarAlFinal({ id: "A", costo: 10 });
    lista.agregarAlInicio({ id: "B", costo: 20 });
    assert.deepEqual(lista.aArreglo().map(({ id }) => id), ["B", "A"]);
    assert.equal(lista.buscar(({ id }) => id === "A").costo, 10);
    assert.equal(lista.eliminar(({ id }) => id === "B").dato.id, "B");
    assert.equal(lista.tamanio, 1);
});

probar("ListaEnlazada: casos borde y comparación con arreglo", () => {
    const lista = new ListaEnlazada();
    const arreglo = [];
    const comparar = (etapa) => {
        assert.deepEqual(lista.aArreglo(), arreglo, etapa);
        const recorrido = [];
        lista.recorrer((dato) => recorrido.push(dato));
        assert.deepEqual(recorrido, arreglo, `recorrido tras ${etapa}`);
        assert.equal(lista.tamanio, arreglo.length, `tamaño tras ${etapa}`);
        assert.equal(lista.cabeza?.dato ?? null, arreglo[0] ?? null, `cabeza tras ${etapa}`);
        assert.equal(
            lista.cola?.dato ?? null,
            arreglo[arreglo.length - 1] ?? null,
            `cola tras ${etapa}`,
        );
    };

    comparar("lista vacía");
    assert.equal(lista.eliminar(() => true), null);

    lista.agregarAlFinal("único");
    arreglo.push("único");
    comparar("un nodo");
    assert.equal(lista.buscar((dato) => dato === "único"), "único");
    assert.equal(lista.eliminarEn(0), "único");
    arreglo.splice(0, 1);
    comparar("eliminar el único nodo");

    lista.agregarAlInicio("B");
    arreglo.unshift("B");
    lista.agregarAlFinal("C");
    arreglo.push("C");
    lista.agregarAlInicio("A");
    arreglo.unshift("A");
    comparar("insertar en inicio y final");

    assert.equal(lista.eliminarEn(0), arreglo.shift());
    comparar("eliminar cabeza");
    assert.equal(lista.eliminarEn(lista.tamanio - 1), arreglo.pop());
    comparar("eliminar cola y dejar un nodo");
    assert.equal(lista.eliminarEn(0), arreglo.pop());
    comparar("volver a vaciar");
});

probar("Cola: orden FIFO y operaciones en vacío", () => {
    const cola = new Cola();
    assert.equal(cola.verFrente(), null);
    assert.equal(cola.desencolar(), null);
    cola.encolar("primero");
    cola.encolar("segundo");
    assert.equal(cola.verFrente().dato, "primero");
    assert.equal(cola.desencolar(), "primero");
    assert.equal(cola.desencolar(), "segundo");
    assert.equal(cola.tamanioCola(), 0);
});

probar("Pila: orden LIFO y operaciones en vacío", () => {
    const pila = new Pila();
    assert.equal(pila.estaVacia(), true);
    assert.equal(pila.verTope(), null);
    assert.equal(pila.desapilar(), null);
    pila.apilar("A");
    pila.apilar("B");
    assert.equal(pila.tamanio(), 2);
    assert.equal(pila.desapilar(), "B");
    assert.equal(pila.desapilar(), "A");
    assert.equal(pila.estaVacia(), true);
});

probar("RegistroClinico: registro normal y mascota sin historial", () => {
    const registro = new RegistroClinico();
    const atencion = { motivo: "Vacuna" };
    registro.registrarAtencion(" Lola ", atencion);
    assert.equal(registro.tamanioHistorial("lola"), 1);
    assert.equal(registro.eliminarAtencion("Toby", () => true), null);
    assert.equal(registro.eliminarAtencion("Lola", (dato) => dato === atencion).atencion, atencion);
    assert.equal(registro.atenciones, 0);
});

probar("Recepcion: prioridad urgente y sala vacía", () => {
    const mensajes = [];
    const recepcion = new Recepcion((mensaje) => mensajes.push(mensaje));
    const general = { mascota: "Milo", tipo: "general" };
    const urgencia = { mascota: "Nala", tipo: "urgencia" };
    recepcion.registrarLlegada(general);
    recepcion.registrarLlegada(urgencia);
    assert.equal(recepcion.llamarSiguiente(), urgencia);
    assert.equal(recepcion.llamarSiguiente(), general);
    assert.equal(recepcion.llamarSiguiente(), null);
    assert.ok(mensajes.some((mensaje) => mensaje.includes("Sala vacía")));
});

probar("Editor: deshacer, rehacer y limpiar rehacer tras nueva acción", () => {
    const registro = new RegistroClinico();
    const editor = new Editor(registro);
    const atencionA = { id: "A" };
    const atencionB = { id: "B" };
    assert.equal(editor.deshacer(), false);
    assert.equal(editor.rehacer(), false);
    editor.agregar("Lola", atencionA);
    assert.equal(editor.deshacer(), true);
    assert.equal(registro.tamanioHistorial("Lola"), 0);
    assert.equal(editor.rehacer(), true);
    assert.equal(registro.tamanioHistorial("Lola"), 1);
    assert.equal(editor.deshacer(), true);
    editor.agregar("Lola", atencionB);
    assert.equal(editor.rehacer(), false);
    assert.deepEqual(registro.historiales.get("lola").aArreglo(), [atencionB]);
});

probar("Catálogo: búsqueda, ruta, paquete y categoría vacía", () => {
    assert.equal(buscarServicio(catalogo, "Gata").precio, 280000);
    assert.deepEqual(
        rutaDeServicio(catalogo, "Gata"),
        ["Patitas", "Cirugías", "Esterilización", "Gata"],
    );
    assert.equal(buscarServicio(catalogo, "No existe"), null);
    assert.equal(rutaDeServicio({ nombre: "Vacío", servicios: [], subcategorias: [] }, "No existe"), null);
    const cirugias = catalogo.subcategorias.find(({ nombre }) => nombre === "Cirugías");
    assert.equal(precioPaquete(cirugias), 702000);
    assert.deepEqual(serviciosEnRango(catalogo, 200000, 300000).map(({ nombre }) => nombre), ["Gata"]);
    assert.throws(() => serviciosEnRango(catalogo, 300000, 200000), RangeError);
});

probar("Simulación integrada: siete historiales y mañana vacía", () => {
    const eventos = [];
    const correcciones = [];
    const jornada = simularJornada(turnos, {
        log: (mensaje) => eventos.push(mensaje),
        logCorreccion: (mensaje) => correcciones.push(mensaje),
    });
    assert.equal(jornada.resultados.length, 7);
    assert.equal(jornada.registro.atenciones, 7);
    for (const turno of jornada.resultados) {
        const historial = jornada.registro.historiales.get(turno.mascota.toLowerCase());
        assert.ok(historial, `falta el historial de ${turno.mascota}`);
        assert.equal(historial.tamanio, 1);
        assert.equal(historial.cabeza.dato.horaLlegada, turno.horaLlegada);
        assert.equal(historial.cabeza.dato.horaAtencion, turno.horaAtencion);
    }
    assert.ok(correcciones.some((mensaje) => mensaje.includes("se deshace")));
    assert.ok(eventos.some((mensaje) => mensaje.includes("Sala vacía")));
    const mananaVacia = simularJornada([], { log: () => {} });
    assert.deepEqual(mananaVacia.resultados, []);
    assert.equal(mananaVacia.registro.atenciones, 0);
});

if (fallas > 0) {
    console.error(`\nFALLA - ${fallas} grupo(s) de pruebas.`);
    process.exitCode = 1;
} else {
    console.log("\nOK - todas las pruebas finales pasaron.");
}
