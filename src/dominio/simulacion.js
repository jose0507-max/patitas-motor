const Recepcion = require("./Recepcion");
const RegistroClinico = require("./RegistroClinico");
const Editor = require("./Editor");

const loggerPorDefecto = (mensaje) => console.log(mensaje);

const turnos = [
    { mascota: "Nala", tipo: "urgencia", horaLlegada: "08:00", duracionMinutos: 20 },
    { mascota: "Milo", tipo: "general", horaLlegada: "08:05", duracionMinutos: 30 },
    { mascota: "Luna", tipo: "urgencia", horaLlegada: "08:10", duracionMinutos: 15 },
    { mascota: "Toby", tipo: "general", horaLlegada: "08:15", duracionMinutos: 20 },
    { mascota: "Kira", tipo: "urgencia", horaLlegada: "08:25", duracionMinutos: 10 },
    { mascota: "Coco", tipo: "general", horaLlegada: "08:30", duracionMinutos: 25 },
    {
        mascota: "Simba",
        tipo: "urgencia",
        horaLlegada: "08:50",
        duracionMinutos: 12,
        simularError: true,
    },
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

function logAt(hora, mensaje, log = loggerPorDefecto) {
    log(`[${desdeMinutos(hora)}] ${mensaje}`);
}

function registrarAtencionTerminada(turno, horaFin, editor, registro, log, logCorreccion) {
    const atencionClinica = {
        fecha: "2026-12-19",
        motivo: turno.tipo === "urgencia" ? "Atención de urgencia" : "Consulta general",
        horaLlegada: turno.horaLlegada,
        horaAtencion: turno.horaAtencion,
        horaFin: desdeMinutos(horaFin),
        minutosEspera: turno.minutosEspera,
    };

    if (turno.simularError) {
        const mascotaEquivocada = "Coco";
        editor.agregar(mascotaEquivocada, atencionClinica);

        if (mascotaEquivocada === turno.mascota) {
            throw new Error("La simulación esperaba detectar una mascota incorrecta.");
        }

        const historialIncorrecto = registro.historiales.get(mascotaEquivocada.toLowerCase());
        if (!historialIncorrecto?.buscar((atencion) => atencion === atencionClinica)) {
            throw new Error("No se encontró la atención registrada en la mascota equivocada.");
        }

        logAt(
            horaFin,
            `Error detectado: Simba quedó registrado en ${mascotaEquivocada}; se deshace.`,
            logCorreccion,
        );
        if (!editor.deshacer()) {
            throw new Error("No se pudo deshacer el registro incorrecto.");
        }
        if (historialIncorrecto.buscar((atencion) => atencion === atencionClinica) !== null) {
            throw new Error("El registro incorrecto permaneció en el historial de Coco.");
        }
        logAt(horaFin, "Corrección aplicada; se registra la atención de Simba.", logCorreccion);
    }

    editor.agregar(turno.mascota, atencionClinica);
}

function simularJornada(atenciones, { log = loggerPorDefecto, logCorreccion = log } = {}) {
    const recepcion = new Recepcion(log);
    const registro = new RegistroClinico();
    const editor = new Editor(registro);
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
            logAt(turno.llegada, `Llega ${turno.mascota} (${turno.tipo}).`, log);
            indiceLlegada += 1;
        }

        if (atencionActiva && (indiceLlegada === llegadas.length
            || llegadas[indiceLlegada].llegada >= atencionActiva.fin)) {
            reloj = atencionActiva.fin;
            atencionActiva.turno.horaFin = desdeMinutos(reloj);
            logAt(reloj, `Termina la atención de ${atencionActiva.turno.mascota}.`, log);
            registrarAtencionTerminada(
                atencionActiva.turno,
                reloj,
                editor,
                registro,
                log,
                logCorreccion,
            );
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
                logAt(reloj, `Inicia ${turno.mascota} (${turno.tipo}).`, log);
            } else if (indiceLlegada < llegadas.length) {
                reloj = llegadas[indiceLlegada].llegada;
            }
        } else if (indiceLlegada < llegadas.length
            && llegadas[indiceLlegada].llegada < atencionActiva.fin) {
            reloj = llegadas[indiceLlegada].llegada;
        }
    }

    return { resultados, registro, editor };
}

function simular(atenciones) {
    return simularJornada(atenciones).resultados;
}

function mostrarReporte(resultados) {
    console.log("\nRESUMEN DE ATENCIONES");
    console.table(resultados.map(({ mascota, tipo, horaLlegada, horaAtencion, horaFin, minutosEspera }) => ({
        mascota,
        tipo,
        horaLlegada,
        horaAtencion,
        horaFin,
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

function mostrarHistoriales(registro) {
    console.log("\nHISTORIALES CLÍNICOS ACTUALIZADOS");
    for (const [mascota, historial] of registro.historiales) {
        if (historial.estaVacia()) {
            continue;
        }
        const nombre = mascota[0].toUpperCase() + mascota.slice(1);
        console.log(`\n${nombre}`);
        console.table(historial.aArreglo());
    }
}

function mostrarResultados({ resultados, registro }) {
    mostrarReporte(resultados);
    mostrarHistoriales(registro);
}

if (require.main === module) {
    mostrarResultados(simularJornada(turnos));
}

module.exports = {
    logAt,
    mostrarHistoriales,
    mostrarReporte,
    mostrarResultados,
    simular,
    simularJornada,
    turnos,
};
