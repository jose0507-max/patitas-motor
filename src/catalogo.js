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

if (require.main === module) {
    console.log("CATÁLOGO ORIGINAL");
    listarCatalogo(catalogoOriginal);
    console.log(`Servicios: ${contarServicios(catalogoOriginal)}`);
    console.log(`Profundidad: ${profundidad(catalogoOriginal)}`);

    console.log("\nCATÁLOGO CON OFTALMOLOGÍA");
    listarCatalogo(catalogo);
    console.log(`Servicios: ${contarServicios(catalogo)}`);
    console.log(`Profundidad: ${profundidad(catalogo)}`);
}

module.exports = {
    catalogo,
    catalogoOriginal,
    contarServicios,
    listarCatalogo,
    profundidad,
};
