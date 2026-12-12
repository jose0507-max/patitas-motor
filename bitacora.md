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

MINIRETO 3: COMPLEJIDAD DE LAS OPERACIONES

Sea n el número de nodos. La lista tiene referencias a cabeza y cola, y un
contador tamanio.

Operación                            Complejidad  Justificación
agregarAlInicio(dato)                O(1)         Se crea un nodo y se reasigna cabeza.
agregarAlFinal(dato)                 O(1)         Con cola se llega al último nodo sin recorrer. Sin cola sería O(n).
estaVacia()                          O(1)         Compara cabeza con null.
recorrer(visitar)                    O(n)         Visita cada nodo una vez (si visitar es O(1)).
aArreglo()                           O(n)         Recorre todos los nodos y usa O(n) de memoria extra.
buscarNodo / buscar                  O(n)         Peor caso: el dato está al final o no existe. Mejor caso: O(1), está en la cabeza.
insertarDespuesDe(condicion, dato)   O(n)         Buscar el nodo de referencia cuesta O(n); reasignar los dos punteros es O(1).
eliminarPrimero()                    O(1)         Se mueve cabeza al siguiente nodo.
eliminarUltimo()                     O(n)         Hay que recorrer la lista hasta el penúltimo nodo.

POR QUÉ ELIMINAR LA COLA REQUIERE RECORRER LA LISTA

La referencia cola permite llegar al último nodo en O(1), pero eliminarlo exige
modificar el nodo anterior. Cada nodo solo conoce a su siguiente, no a su
anterior, así que desde la cola no se puede retroceder.

Al eliminar el último nodo hay que hacer dos cosas:
  1. penultimo.siguiente = null, para que la lista termine en el penúltimo.
  2. cola = penultimo.

La única forma de encontrar el penúltimo es partir desde cabeza y avanzar hasta
el nodo cuyo siguiente sea la cola. Eso recorre n