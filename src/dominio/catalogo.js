const catalogoOriginal = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 },
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 },
                    ],
                    subcategorias: [],
                },
            ],
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 },
                    ],
                    subcategorias: [],
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [{ nombre: "Con anestesia", precio: 150000 }],
                    subcategorias: [],
                },
            ],
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 },
            ],
            subcategorias: [],
        },
    ],
};

const catalogo = structuredClone(catalogoOriginal);
catalogo.subcategorias[0].subcategorias[0].subcategorias.push({
    nombre: "Oftalmología",
    servicios: [{ nombre: "Evaluación oftalmológica", precio: 120000 }],
    subcategorias: [],
});

function contarServicios(categoria) {
    let total = categoria.servicios.length;
    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }
    return total;
}

function listarCatalogo(categoria, nivel = 0) {
    const sangria = " ".repeat(nivel * 2);
    console.log(`${sangria}${categoria.nombre}`);

    for (const servicio of categoria.servicios) {
        console.log(`${" ".repeat((nivel + 1) * 2)}- ${servicio.nombre}: $${servicio.precio}`);
    }

    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}

function profundidad(categoria) {
    if (categoria.subcategorias.length === 0) {
        return 1;
    }

    let profundidadMaxima = 0;
    for (const subcategoria of categoria.subcategorias) {
        profundidadMaxima = Math.max(profundidadMaxima, profundidad(subcategoria));
    }
    return profundidadMaxima + 1;
}

function buscarServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio;
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const encontrado = buscarServicio(subcategoria, nombre);
        if (encontrado !== null) {
            return encontrado;
        }
    }

    return null;
}

function buscarRuta(categoria, nombre, rutaActual) {
    rutaActual.push(categoria.nombre);
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            const ruta = [...rutaActual, servicio.nombre];
            rutaActual.pop();
            return ruta;
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const ruta = buscarRuta(subcategoria, nombre, rutaActual);
        if (ruta !== null) {
            rutaActual.pop();
            return ruta;
        }
    }

    rutaActual.pop();
    return null;
}

function rutaDeServicio(categoria, nombre) {
    return buscarRuta(categoria, nombre, []);
}

function sumarPrecios(categoria) {
    let total = categoria.servicios.reduce((suma, servicio) => suma + servicio.precio, 0);
    for (const subcategoria of categoria.subcategorias) {
        total += sumarPrecios(subcategoria);
    }
    return total;
}

function precioPaquete(categoria) {
    return sumarPrecios(categoria) * 0.9;
}

function recolectarServiciosEnRango(categoria, min, max) {
    const encontrados = categoria.servicios.filter(
        (servicio) => servicio.precio > min && servicio.precio < max,
    );
    for (const subcategoria of categoria.subcategorias) {
        encontrados.push(...recolectarServiciosEnRango(subcategoria, min, max));
    }
    return encontrados;
}

function serviciosEnRango(categoria, min, max) {
    if (!Number.isFinite(min) || !Number.isFinite(max) || min > max) {
        throw new RangeError("El rango debe tener límites numéricos ordenados.");
    }
    return recolectarServiciosEnRango(categoria, min, max);
}

if (require.main === module) {
    console.log("CATÁLOGO ORIGINAL");
    listarCatalogo(catalogoOriginal);
    console.log(`Servicios: ${contarServicios(catalogoOriginal)}`);
    console.log(`Profundidad: ${profundidad(catalogoOriginal)}`);

    console.log("\nCATÁLOGO CON OFTALMOLOGÍA");
    listarCatalogo(catalogo);
    console.log(`Servicios: ${contarServicios(catalogo)}`);
    console.log(`Profundidad: ${profundidad(catalogo)}`);

    console.log("\nBÚSQUEDAS Y PAQUETES");
    console.log("Servicio Gata:", buscarServicio(catalogo, "Gata"));
    console.log("Ruta de Gata:", rutaDeServicio(catalogo, "Gata"));
    console.log("Ruta de Peluquería:", rutaDeServicio(catalogo, "Peluquería"));
    console.log("Paquete Cirugías:", precioPaquete(catalogo.subcategorias[1]));
    console.log(
        "Servicios entre $80000 y $150000:",
        serviciosEnRango(catalogo, 80000, 150000).map((servicio) => servicio.nombre),
    );
}

module.exports = {
    buscarServicio,
    catalogo,
    catalogoOriginal,
    contarServicios,
    listarCatalogo,
    profundidad,
    precioPaquete,
    rutaDeServicio,
    serviciosEnRango,
};
