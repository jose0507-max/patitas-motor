const Recepcion = require("./Recepcion");

const turnos = [
    { mascota: "Nala", tipo: "urgencia", horaLlegada: "08:00", duracionMinutos: 20 },
    { mascota: "Milo", tipo: "general", horaLlegada: "08:05", duracionMinutos: 30 },
    { mascota: "Luna", tipo: "urgencia", horaLlegada: "08:10", duracionMinutos: 15 },
    { mascota: "Toby", tipo: "general", horaLlegada: "08:15", duracionMinutos: 20 },
    { mascota: "Kira", tipo: "urgencia", horaLlegada: "08:25", duracionMinutos: 10 },
    { mascota: "Coco", tipo: "general", horaLlegada: "08:30", duracionMinutos: 25 },
];

function aMinutos(hora) {
    const [horas, minutos] = hora.split(":").map(Number);
    if (!Number.isInteger(horas) || !Number.isInteger(minutos)
        || horas < 0 || horas > 23 || minutos < 0 || minutos > 59) {
        throw new RangeError(`Hora inválida: ${hora}`);
    }
    return horas * 60 + minutos;
}

function desdeMinutos(minutos) {
    const horas = Math.floor(minutos / 60) % 24;
    const minutosDeLaHora = minutos % 60;
    return `${String(horas).padStart(2, "0")}:${String(minutosDeLaHora).padStart(2, "0")}`;
}

function logAt(hora, mensaje) {
    console.log(`[${desdeMinutos(hora)}] ${mensaje}`);
}

function simular(atenciones) {
    const recepcion = new Recepcion();
    const llegadas = atenciones
        .map((turno, orden) => ({ ...turno, orden, llegada: aMinutos(turno.horaLlegada) }))
        .sort((a, b) => a.llegada - b.llegada || a.orden - b.orden);

    if (llegadas.some(({ duracionMinutos }) =>
        !Number.isInteger(duracionMinutos) || duracionMinutos <= 0)) {
        throw new RangeError("Cada turno debe tener una duración positiva en minutos.");
    }

    const resultados = [];
    let indiceLlegada = 0;
    let reloj = llegadas[0]?.llegada ?? 8 * 60;
    let atencionActiva = null;

    while (indiceLlegada < llegadas.length || atencionActiva) {
        while (indiceLlegada < llegadas.length && llegadas[indiceLlegada].llegada <= reloj) {
            const turno = llegadas[indiceLlegada];
            recepcion.registrarLlegada(turno);
            logAt(turno.llegada, `Llega ${turno.mascota} (${turno.tipo}).`);
            indiceLlegada += 1;
        }

        if (atencionActiva && (indiceLlegada === llegadas.length
            || llegadas[indiceLlegada].llegada >= atencionActiva.fin)) {
            reloj = atencionActiva.fin;
            logAt(reloj, `Termina la atención de ${atencionActiva.turno.mascota}.`);
            atencionActiva = null;
        }

        if (!atencionActiva) {
            const turno = recepcion.llamarSiguiente();
            if (turno) {
                turno.horaAtencion = desdeMinutos(reloj);
                turno.minutosEspera = reloj - turno.llegada;
                resultados.push(turno);
                atencionActiva = {
                    turno,
                    fin: reloj + turno.duracionMinutos,
                };
                logAt(reloj, `Inicia ${turno.mascota} (${turno.tipo}).`);
            } else if (indiceLlegada < llegadas.length) {
                reloj = llegadas[indiceLlegada].llegada;
            }
        } else if (indiceLlegada < llegadas.length
            && llegadas[indiceLlegada].llegada < atencionActiva.fin) {
            reloj = llegadas[indiceLlegada].llegada;
        }
    }

    return resultados;
}

function mostrarResultados(resultados) {
    console.log("\nRESUMEN DE ATENCIONES");
    console.table(resultados.map(({ mascota, tipo, horaLlegada, horaAtencion, minutosEspera }) => ({
        mascota,
        tipo,
        horaLlegada,
        horaAtencion,
        minutosEspera,
    })));

    for (const tipo of ["urgencia", "general"]) {
        const grupo = resultados.filter((turno) => turno.tipo === tipo);
        const promedio = grupo.length === 0
            ? 0
            : grupo.reduce((total, turno) => total + turno.minutosEspera, 0) / grupo.length;
        console.log(`Espera promedio ${tipo === "urgencia" ? "urgencias" : "generales"}: ${promedio.toFixed(2)} minutos`);
    }
}

if (require.main === module) {
    mostrarResultados(simular(turnos));
}

module.exports = { logAt, simular, turnos };
