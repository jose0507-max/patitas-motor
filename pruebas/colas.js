const Turno = require('../src/Turno')
const Cola = require('../src/Cola')


const turno1 = new Turno("Andromeda", "Jose", "3:40", "Vacunacion");

const lista = new Cola();

lista.encolar(turno1);
