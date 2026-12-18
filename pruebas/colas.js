const Turno = require('../src/dominio/Turno')
const Cola = require('../src/estructuras/Cola')


const turno1 = new Turno("Andromeda", "Jose", "3:40", "Vacunacion");

const lista = new Cola();

lista.encolar(turno1);
