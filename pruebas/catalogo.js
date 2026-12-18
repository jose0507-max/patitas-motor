const assert = require("node:assert/strict");
const {
    catalogo,
    catalogoOriginal,
    contarServicios,
    listarCatalogo,
    profundidad,
} = require("../src/catalogo");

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

console.log("Pruebas del catálogo recursivo correctas.");
