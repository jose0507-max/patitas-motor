BITÁCORA: HISTORIAL DE ATENCIONES DE LOLA

Lola es una gata de 4 años. Cada nodo guarda en dato una atención con fecha,
motivo, veterinario y costo. La referencia siguiente apunta al próximo nodo.

MINIRETO 1: ENLACES MANUALES

cabeza
  |
  v
+-----------------------------------------------+
| 02/02 | Vacunación | Dra. Ríos | $85.000      |
+-----------------------------------------------+
  |
  v
+-----------------------------------------------+
| 15/03 | Control de peso | Dr. Gómez | $40.000  |
+-----------------------------------------------+
  |
  v
+-----------------------------------------------+
| 20/05 | Limpieza dental | Dra. Ríos | $150.000 |
+-----------------------------------------------+
  |
  v
 null

El recorrido comienza en cabeza y sigue siguiente hasta llegar a null. El
costo total del historial intacto es $275.000.

ENLACE PERDIDO

Al asignar nodoVacunacion.siguiente = null, el primer nodo deja de apuntar al
segundo. El recorrido desde cabeza imprime únicamente la vacunación: el control
de peso y la limpieza dental ya no son alcanzables desde esa referencia. Los
nodos pueden seguir existiendo en memoria mientras otras variables los
referencien, pero ya no pertenecen a la cadena que empieza en cabeza.

cabeza
  |
  v
[02/02 Vacunación] -> null

[15/03 Control de peso] -> [20/05 Limpieza dental] -> null
   Cadena separada: no se alcanza desde cabeza.

MINIRETO 2: REFERENCIAS DE CABEZA Y COLA

Los diagramas muestran el estado después de cada inserción. En una lista vacía,
el nuevo nodo es a la vez cabeza y cola.

AGREGAR AL FINAL

Lista vacía:
 cabeza, cola
   |     |
   v     v
 [nuevo] -> null

Lista con un nodo, antes:
cabeza -> [A] -> null
                 ^
                cola

Después de agregar B:
cabeza -> [A] -> [B] -> null
                        ^
                       cola

Lista con varios nodos, antes:
cabeza -> [A] -> [B] -> null
                    ^
                   cola

Después de agregar C:
cabeza -> [A] -> [B] -> [C] -> null
                              ^
                             cola

AGREGAR AL INICIO

Lista vacía:
 cabeza, cola
   |     |
   v     v
 [nuevo] -> null

Lista con un nodo, antes:
cabeza, cola -> [A] -> null

Después de agregar B:
cabeza -> [B] -> [A] -> null
                    ^
                   cola

Lista con varios nodos, antes:
cabeza -> [A] -> [B] -> null
                    ^
                   cola

Después de agregar C:
cabeza -> [C] -> [A] -> [B] -> null
                              ^
                             cola

En una lista no vacía, agregar al final actualiza siguiente en la cola y mueve
cola. Agregar al inicio enlaza el nuevo nodo con la cabeza anterior y mueve
cabeza. Ninguna operación recorre la lista, por eso ambas son O(1). Cuando la
lista estaba vacía, ambas referencias se establecen al mismo nodo.