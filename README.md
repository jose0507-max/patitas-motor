# Patitas Motor v1.0

Motor educativo de una clínica veterinaria, construido con JavaScript y Node.js.
Integra historiales clínicos, recepción con prioridad de urgencias, acciones de
deshacer/rehacer y un catálogo de servicios jerárquico.

## Requisitos y ejecución

Se requiere Node.js 18 o posterior. El proyecto usa módulos CommonJS y no
necesita instalar dependencias.

Desde la raíz del repositorio:

```bash
node demo.js
node pruebas/todo.js
```

La demostración presenta cinco secciones: catálogo, simulación de la mañana,
corrección con deshacer/rehacer, historiales finales y búsqueda con ruta y
precio de paquete. La prueba final muestra `OK` o `FALLA` para cada grupo y
termina con código de error si alguna comprobación falla.

También se conservan ejemplos específicos en `pruebas/`, como
`node pruebas/lista_recursiva.js` y `node pruebas/catalogo.js`.

## Versiones y entrega

El historial Git conserva los hitos en orden:

| Versión | Hito | Evidencia |
|---|---|---|
| v0.1 | Lista enlazada e historiales clínicos | Tag Git `v0.1` |
| v0.2 | Colas, urgencias, simulación y deshacer/rehacer | Tag Git `v0.2` |
| v1.0 | Catálogo recursivo, integración final y pruebas | Tag Git `v1.0` |

El archivo `patitas-motor-v1.0.zip` contiene el proyecto ejecutable completo
(código, pruebas, README y bitácora), sin incluir metadatos internos de Git.
Para regenerar el ZIP desde la raíz, ejecuta:

```bash
zip -r patitas-motor-v1.0.zip README.md bitacora.md demo.js src pruebas
```

## Organización

```text
demo.js
src/
  estructuras/
    Nodo.js
    ListaEnlazada.js
    Cola.js
    Pila.js
  dominio/
    RegistroClinico.js
    Recepcion.js
    Editor.js
    Turno.js
    catalogo.js
    simulacion.js
    reporte.js
pruebas/
  todo.js
bitacora.md
patitas-motor-v1.0.zip
```

## Estructuras en Patitas

- **Nodo:** contiene un dato y el enlace al siguiente nodo.
- **Lista enlazada:** conserva las atenciones en orden por mascota. La cabeza
  y la cola permiten insertar al inicio o al final sin recorrer la lista.
- **Cola FIFO:** conserva el orden de llegada. Recepción tiene dos colas y
  atiende una urgencia antes que una consulta general disponible.
- **Pila LIFO:** almacena acciones del editor. Una pila permite deshacer y la
  otra rehacer; una acción nueva descarta la pila de rehacer.
- **Map:** asocia el nombre normalizado de cada mascota con su historial.
- **Árbol de objetos:** modela el catálogo y permite recorrer categorías,
  buscar servicios, obtener su ruta y calcular paquetes.

La simulación agrega los turnos conforme llegan. Solo llama a una mascota que
ya está en la sala, atiende una a la vez y registra la atención terminada en el
historial correspondiente. Si se registra una atención en la mascota
equivocada, el editor la deshace antes de guardar la correcta.

## Complejidades

`n` es el número de elementos de una lista, cola o pila; `P` es el número de
mascotas, `A` el total de atenciones, `C` las categorías, `S` los servicios,
`h` la profundidad máxima del catálogo y `k` los servicios devueltos.
Las búsquedas del `Map` son O(1) en promedio. El espacio auxiliar excluye los
datos que ya pertenecen a la estructura; las versiones recursivas sí incluyen
la pila de llamadas.

| Estructura / componente | Operaciones principales | Tiempo | Memoria auxiliar |
|---|---|---:|---:|
| `Nodo` | Crear nodo, leer/enlazar `siguiente` | O(1) | O(1) por nodo |
| `ListaEnlazada` | `estaVacia`, `tamanio` guardado, `agregarAlInicio`, `agregarAlFinal` | O(1) | O(1) por operación |
| `ListaEnlazada` | `recorrer`, `buscar`, `buscarNodo`, `insertarDespuesDe`, `insertarEn`, `eliminar`, `eliminarEn`, `costoTotal` | O(n) peor caso | O(1), salvo arreglo de resultados |
| `ListaEnlazada` | `aArreglo` | O(n) | O(n) por el arreglo devuelto |
| `ListaEnlazada` | `tamanioRecursivo`, `costoTotalRecursivo`, `buscarRecursivo`, `imprimirAlReves` | O(n) | O(n) pila de llamadas |
| `ListaEnlazada` | `imprimirAlRevesIterativo` | O(n) | O(n) por la pila auxiliar |
| `Cola` | `encolar`, `desencolar`, `eliminarPrimero`, `verFrente`, `tamanioCola` | O(1) | O(1) por operación |
| `Pila` | `apilar`, `desapilar`, `verTope`, `estaVacia`, `tamanio` | O(1) | O(1) por operación |
| `RegistroClinico` | `registrarAtencion`, `tamanioHistorial` | O(1) promedio | O(1) adicional |
| `RegistroClinico` | `eliminarAtencion`, `eliminarAtencionEn`, `insertarAtencion` | O(n) en el historial afectado | O(1) adicional |
| `RegistroClinico` | `recorrerTodo` | O(P + A) | O(1) adicional |
| `Recepcion` | `registrarLlegada`, `llamarSiguiente` | O(1) | O(1) adicional |
| `Editor` | `agregar` | O(1) promedio | O(1) por acción guardada |
| `Editor` | `eliminar`, `deshacer`, `rehacer` | O(n) peor caso, por la posición en la lista | O(1) adicional por acción; las pilas guardan el historial |
| Catálogo | `contarServicios`, `listarCatalogo`, `profundidad`, `buscarServicio`, `rutaDeServicio`, `precioPaquete` | O(C + S) | O(h) por recursión |
| Catálogo | `serviciosEnRango` | O(C + S) | O(h + k), incluye resultados |

Las operaciones recursivas sobre la lista se conservan como ejercicio y para
historiales pequeños; la versión iterativa oficial evita el desbordamiento de
la pila de llamadas en historiales grandes. La medición de 100.000 nodos y su
`RangeError` están registrados en la bitácora.

## Bitácora

`bitacora.md` reúne los diagramas, cálculos manuales, trazas, comparaciones de
complejidad, medición de recursión y resumen de los doce MiniRetos.
