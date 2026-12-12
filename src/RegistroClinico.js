 const ListaEnlazada = require("./ListaEnlazada");
 
 class RegistroClinico {
    constructor(){
        this.historiales = new Map();
        
    }

    registrarAtencion(mascota, atencion){
        this.atenciones ++;
        const clave = mascota.trim().toLowerCase();
        if(!this.historiales.has(clave)){
            this.historiales.set(clave, new ListaEnlazada());
        }

        this.historiales.get(clave).agregarAlFinal(atencion)
        return {msg: 'Registrado'}
    }

    recorrerTodo(visitar){
        for(const [mascota, lista] of this.historiales){
            lista.recorrer((atencion) => {
                visitar(mascota, atencion);
            })
        }
    }

    
    
}
const registro = new RegistroClinico();

registro.registrarAtencion("Lola", { fecha: "2026-01-10", motivo: "Vacuna" });
registro.registrarAtencion("Lola", { fecha: "2026-03-05", motivo: "Control" });
registro.registrarAtencion("Lola", { fecha: "2026-06-20", motivo: "Desparasitación" });

registro.recorrerTodo((nombre, atencion) => {
  console.log(`${nombre}: ${atencion.fecha} - ${atencion.motivo}`);
});

module.exports = RegistroClinico;