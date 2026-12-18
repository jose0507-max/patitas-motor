const {
    buscarServicio,
    catalogo,
    listarCatalogo,
    precioPaquete,
    rutaDeServicio,
} = require("./src/dominio/catalogo");
const {
    mostrarHistoriales,
    mostrarReporte,
    simularJornada,
    turnos,
} = require("./src/dominio/simulacion");

const eventos = [];
const correcciones = [];
const jornada = simularJornada(turnos, {
    log: (mensaje) => eventos.push(mensaje),
    logCorreccion: (mensaje) => correcciones.push(mensaje),
});

console.log("1. Catálogo de servicios");
listarCatalogo(catalogo);

console.log("\n2. Simulación de la mañana: urgencias y atención");
for (const evento of eventos) {
    console.log(evento);
}
mostrarReporte(jornada.resultados);

console.log("\n3. Corrección con deshacer y rehacer");
for (const correccion of correcciones) {
    console.log(correccion);
}
console.log(
    "Al agregar la corrección correcta se descarta el rehacer del error; "
    + "se demuestra deshacer/rehacer con la última atención válida.",
);
const ultimoTurno = jornada.resultados[jornada.resultados.length - 1];
if (!jornada.editor.deshacer()) {
    throw new Error("No se pudo deshacer la última atención para demostrar el editor.");
}
console.log(
    `Deshacer: historial de ${ultimoTurno.mascota} = `
    + `${jornada.registro.tamanioHistorial(ultimoTurno.mascota)} atenciones.`,
);
if (!jornada.editor.rehacer()) {
    throw new Error("No se pudo rehacer la última atención para demostrar el editor.");
}
console.log(
    `Rehacer: historial de ${ultimoTurno.mascota} = `
    + `${jornada.registro.tamanioHistorial(ultimoTurno.mascota)} atención.`,
);

console.log("\n4. Historiales finales");
mostrarHistoriales(jornada.registro);

console.log("\n5. Búsqueda, ruta y precio de paquete");
const servicio = buscarServicio(catalogo, "Gata");
const ruta = rutaDeServicio(catalogo, "Gata");
const cirugias = catalogo.subcategorias.find(({ nombre }) => nombre === "Cirugías");
console.log(`Servicio: ${servicio.nombre} ($${servicio.precio.toLocaleString("es-CO")})`);
console.log(`Ruta: ${ruta.join(" > ")}`);
console.log(`Paquete Cirugías con 10% de descuento: $${precioPaquete(cirugias).toLocaleString("es-CO")}`);
