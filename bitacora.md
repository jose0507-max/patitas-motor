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

MINIRETO 4: RECEPCIÓN DE URGENCIAS Y GENERALES

Se simula una mañana con un solo consultorio. Las duraciones son minutos de
atención; una atención ya iniciada no se interrumpe. La cola de urgencias tiene
prioridad sobre la general cuando el consultorio queda libre, y cada cola
conserva el orden de llegada. No se puede llamar a una mascota antes de que
llegue.

DATOS DEL EJEMPLO

Mascota  Tipo       Llegada  Duración
Nala     urgencia   08:00    20 min
Milo     general    08:05    30 min
Luna     urgencia   08:10    15 min
Toby     general    08:15    20 min
Kira     urgencia   08:25    10 min
Coco     general    08:30    25 min

CÁLCULO MANUAL DEL ORDEN Y LAS HORAS DE INICIO

08:00 Nala llega y comienza inmediatamente; termina a las 08:20.
08:05 Milo llega mientras Nala está en atención y espera en generales.
08:10 Luna llega mientras Nala está en atención y espera en urgencias.
08:15 Toby llega y se ubica detrás de Milo en generales.
08:20 Queda libre el consultorio. Luna ya llegó, así que urgencias tiene
      prioridad sobre Milo y Luna comienza; termina a las 08:35.
08:25 Kira llega y espera en urgencias.
08:30 Coco llega y se ubica detrás de Milo y Toby en generales.
08:35 Kira tiene prioridad y comienza; termina a las 08:45.
08:45 No quedan urgencias; Milo comienza y termina a las 09:15.
09:15 Toby comienza y termina a las 09:35.
09:35 Coco comienza y termina a las 10:00.

RESULTADOS Y ESPERA

Orden  Mascota  Tipo       Llegada  Inicio  Espera
1      Nala     urgencia   08:00    08:00   0 min
2      Luna     urgencia   08:10    08:20   10 min
3      Kira     urgencia   08:25    08:35   10 min
4      Milo     general    08:05    08:45   40 min
5      Toby     general    08:15    09:15   60 min
6      Coco     general    08:30    09:35   65 min

Promedio de urgencias = (0 + 10 + 10) / 3 = 6,67 minutos.
Promedio de generales = (40 + 60 + 65) / 3 = 55 minutos.

COMPARACIÓN CON EL PROGRAMA

Al ejecutar `node src/simulacion.js`, el orden, las horas de inicio, las
esperas y ambos promedios coinciden con el cálculo manual. No se observó una
discrepancia que requiriera documentar síntoma, hipótesis y corrección.
