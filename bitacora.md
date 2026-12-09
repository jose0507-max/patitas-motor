# Bitácora: historial de atenciones de Lola

Lola es una gata de 4 años. Cada nodo guarda en `dato` una atención con fecha,
motivo, veterinario y costo; `siguiente` apunta al próximo nodo.

## MiniReto 1: enlaces manuales

```text
cabeza
  |
  v
[02/02 Vacunación | $85.000] -> [15/03 Control de peso | $40.000] -> [20/05 Limpieza dental | $150.000] -> null
```

El recorrido comienza en `cabeza` y sigue `siguiente` hasta llegar a `null`.
El total del historial intacto es $275.000.

### Enlace perdido

Al asignar `nodoVacunacion.siguiente = null`, el primer nodo deja de apuntar al
segundo. El recorrido desde `cabeza` imprime únicamente la vacunación: ya no hay
una referencia alcanzable al control de peso ni a la limpieza dental. Los nodos
pueden seguir existiendo en memoria mientras otras variables los referencien,
pero ya no pertenecen a la cadena que empieza en `cabeza`.

```text
cabeza
  |
  v
[02/02 Vacunación] -> null

[15/03 Control de peso] -> [20/05 Limpieza dental] -> null
```

## MiniReto 2: referencias de cabeza y cola

Antes de programar las inserciones, estos son los cambios de referencias. En
una lista vacía, el nuevo nodo es a la vez cabeza y cola.

### Agregar al final

```text
Vacía:
cabeza -> null                 cola -> null
agregar(nuevo): cabeza, cola -> [nuevo] -> null

Un nodo:
cabeza -> [A] -> null
           cola
agregar(B): cabeza -> [A] -> [B] -> null
                               cola

Varios nodos:
cabeza -> [A] -> [B] -> null
                    cola
agregar(C): cabeza -> [A] -> [B] -> [C] -> null
                                     cola
```

### Agregar al inicio

```text
Vacía:
cabeza -> null                 cola -> null
agregar(nuevo): cabeza, cola -> [nuevo] -> null

Un nodo:
cabeza, cola -> [A] -> null
agregar(B): cabeza -> [B] -> [A] -> null
                               cola

Varios nodos:
cabeza -> [A] -> [B] -> null
                    cola
agregar(C): cabeza -> [C] -> [A] -> [B] -> null
                                     cola
```

En una lista no vacía, agregar al final actualiza el `siguiente` de la cola y
mueve `cola`; agregar al inicio enlaza el nuevo nodo con la cabeza anterior y
mueve `cabeza`. Ninguna operación recorre la lista, por eso ambas son O(1).
Cuando la lista estaba vacía, ambas referencias se establecen al mismo nodo.