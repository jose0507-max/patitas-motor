const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

const lista = new ListaEnlazada();

console.log("¿Vacía?", lista.estaVacia());   // true

lista.agregarAlFinal({ fecha: "2026-01-10", motivo: "Vacuna" });
lista.agregarAlFinal({ fecha: "2026-03-05", motivo: "Control" });
lista.agregarAlFinal({ fecha: "2026-06-20", motivo: "Desparasitación" });

console.log("¿Vacía?", lista.estaVacia());   // false
console.log("Tamaño:", lista.tamanio);       // 3

// recorrer con callback
lista.recorrer((atencion) => {
  console.log(`${atencion.fecha} - ${atencion.motivo}`);
});

// buscar
const vacuna = lista.buscar((a) => a.motivo === "Vacuna");
console.log("Encontrado:", vacuna);

// insertar después de la vacuna
lista.insertarDespuesDe(
  (a) => a.motivo === "Vacuna",
  { fecha: "2026-02-01", motivo: "Cirugía" }
);

// pasar a arreglo
for (const r of lista.aArreglo()) {
  console.log(r);
}
console.log("Tamaño:", lista.tamanio); 