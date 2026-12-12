const RegistroClinico = require("./RegistroClinico");

const registro = new RegistroClinico();

// 1. Primero cargas datos
registro.registrarAtencion("Lola", { fecha: "2026-01-10", motivo: "Vacuna" });
registro.registrarAtencion("Lola", { fecha: "2026-03-05", motivo: "Control" });
registro.registrarAtencion("Max", { fecha: "2026-02-14", motivo: "Vacuna" });

// 2. Luego los recorres
registro.recorrerTodo((mascota, atencion) => {
  console.log(`${mascota}: ${atencion.fecha} - ${atencion.motivo}`);
});

// 3. Y consultas el total
const lista = registro.historiales.get("lola");
console.log("Atenciones de lola:", lista ? lista.tamanio : 0);