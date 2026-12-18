const assert = require("node:assert/strict");
const {
    catalogo,
    catalogoOriginal,
    buscarServicio,
    contarServicios,
    listarCatalogo,
    profundidad,
    precioPaquete,
    rutaDeServicio,
    serviciosEnRango,
} = require("../src/dominio/catalogo");

assert.equal(contarServicios(catalogoOriginal), 9);
assert.equal(profundidad(catalogoOriginal), 3);
assert.equal(contarServicios(catalogo), 10);
assert.equal(profundidad(catalogo), 4);

const salida = [];
const logOriginal = console.log;
try {
    console.log = (linea) => salida.push(linea);
    listarCatalogo(catalogo);
} finally {
    console.log = logOriginal;
}

assert.ok(salida.includes("Patitas"));
assert.ok(salida.includes("  Consultas"));
assert.ok(salida.includes("    Especializada"));
assert.ok(salida.includes("      Oftalmología"));
assert.ok(salida.includes("    - Consulta general: $60000"));
assert.ok(salida.includes("        - Evaluación oftalmológica: $120000"));

assert.equal(buscarServicio(catalogo, "Consulta general").precio, 60000);
assert.equal(buscarServicio(catalogo, "Evaluación oftalmológica").precio, 120000);
assert.equal(buscarServicio(catalogo, "Peluquería"), null);

assert.deepEqual(
    rutaDeServicio(catalogo, "Consulta general"),
    ["Patitas", "Consultas", "Consulta general"],
);
assert.deepEqual(
    rutaDeServicio(catalogo, "Gata"),
    ["Patitas", "Cirugías", "Esterilización", "Gata"],
);
assert.deepEqual(rutaDeServicio(catalogo, "Peluquería"), null);

assert.equal(precioPaquete(catalogo.subcategorias[1]), 702000);
const categoriaVacia = { nombre: "Vacío", servicios: [], subcategorias: [] };
assert.equal(buscarServicio(categoriaVacia, "Peluquería"), null);
assert.equal(rutaDeServicio(categoriaVacia, "Peluquería"), null);
assert.equal(precioPaquete(categoriaVacia), 0);

assert.deepEqual(
    serviciosEnRango(catalogo, 80000, 150000).map(({ nombre }) => nombre),
    [
        "Consulta a domicilio",
        "Dermatología",
        "Cardiología",
        "Evaluación oftalmológica",
        "Triple felina",
    ],
);
assert.deepEqual(
    serviciosEnRango(categoriaVacia, 80000, 150000),
    [],
);
assert.throws(() => serviciosEnRango(catalogo, 150000, 80000), RangeError);

const servicioEncontrado = { nombre: "Primero", precio: 1 };
const categoriaConHallazgoTemprano = {
    nombre: "Prueba",
    servicios: [servicioEncontrado],
    get subcategorias() {
        throw new Error("La búsqueda debió detenerse al encontrar el servicio.");
    },
};
assert.equal(buscarServicio(categoriaConHallazgoTemprano, "Primero"), servicioEncontrado);

console.log("Pruebas del catálogo recursivo correctas.");
