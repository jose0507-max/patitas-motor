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

COMPARACIÓN DE COLA VS ARREGLO (PUSH / SHIFT) CON 100.000 TURNOS

Para evaluar el rendimiento real de la cola implementada sobre ListaEnlazada
(src/Cola.js) frente a un arreglo nativo de JavaScript usando push() y shift(),
se midió en pruebas/comparativa_cola.js (Node.js v22.22.1) el tiempo de encolar
y luego desencolar 100.000 objetos Turno en ambas estructuras, tras un breve
calentamiento del motor V8.

RESULTADOS MEDIDOS (100.000 TURNOS)

Implementación         Encolar      Desencolar   Total        Complejidad
Cola (ListaEnlazada)   2.71 ms      2.28 ms      4.99 ms      O(1) encolar / O(1) desencolar
Arreglo (push/shift)   3.79 ms      533.03 ms    536.82 ms    O(1) amort. push / O(n) shift

Diferencia observada:
  - Desencolar: Array.shift() tardó 234.0x más que Cola.desencolar().
  - Total: el arreglo tardó 107.6x más que Cola.

COMPLEJIDAD POR OPERACIÓN EN AMBAS IMPLEMENTACIONES

Sea n la cantidad de turnos almacenados actualmente en la cola:

Operación              Cola (ListaEnlazada)   Arreglo (push / shift)
Encolar                encolar(dato): O(1)    push(dato): O(1) amortizado (O(n) al redimensionar)
Desencolar             desencolar(): O(1)     shift(): O(n)
Ver frente             verFrente(): O(1)      arreglo[0]: O(1)
Consultar tamaño       tamanioCola(): O(1)    arreglo.length: O(1)
Encolar y vaciar n     O(n)                   O(n^2)

POR QUÉ EXISTE ESTA DIFERENCIA

- Estructura en memoria:
  Un arreglo guarda sus elementos en posiciones contiguas indexadas desde 0.
  Al usar push(), el nuevo turno se coloca al final (casi siempre O(1), salvo
  cuando V8 debe reservar un bloque más grande y copiar los elementos). En
  cambio, al usar shift() para sacar el índice 0, todos los elementos desde el
  índice 1 hasta n - 1 deben desplazarse una posición hacia la izquierda (o
  reacomodarse en el respaldo interno), haciendo que cada extracción cueste
  O(n). Al vaciar 100.000 turnos, las operaciones suman n + (n-1) + ... + 1,
  es decir, O(n^2).

- Referencias en ListaEnlazada:
  Cola mantiene dos punteros directos: cabeza (primer turno) y cola (último
  turno). encolar() conecta el nuevo nodo al final mediante cola.siguiente y
  mueve cola en O(1) sin mover los nodos anteriores. desencolar() (via
  eliminarPrimero()) solo avanza cabeza = cabeza.siguiente y reduce tamanio en
  O(1), dejando intactos los demás nodos en memoria. Por eso encolar y vaciar
  100.000 turnos escala de forma lineal O(n).

ANÁLISIS DE LOS RESULTADOS

1. Encolar (encolar vs push):
   Ambas operaciones tienen tiempos muy cercanos (~2.71 ms vs ~3.79 ms).
   Cola.encolar() llama a agregarAlFinal(), que enlaza el nuevo nodo usando la
   referencia cola en O(1). Array.push() agrega al final del arreglo en O(1)
   amortizado. Para 100.000 inserciones, ambas escalan de forma lineal O(n).

2. Desencolar (desencolar vs shift):
   Aquí se produce casi toda la diferencia de rendimiento:
   - Cola.desencolar() llama a eliminarPrimero(), que solo lee cabeza.dato y
     reasigna cabeza = cabeza.siguiente. No depende del tamaño de la cola: es
     O(1) por operación, así que desencolar 100.000 turnos es O(n) (2.28 ms).
   - Array.shift() retira el primer elemento (índice 0), lo que obliga a
     desplazar o reacomodar los elementos restantes en cada extracción. Cada
     llamada cuesta O(n) en el tamaño actual de la cola, por lo que vaciar
     100.000 elementos uno por uno resulta en O(n^2) en total (533.03 ms).

3. Conclusión práctica:
   Aunque un arreglo con push y shift es sencillo para colecciones pequeñas,
   degrada cuadráticamente al crecer el volumen de turnos. Una Cola basada en
   ListaEnlazada con referencias a cabeza y cola mantiene tiempos constantes O(1)
   tanto al recibir turnos como al atenderlos.

Cómo reproducir la medición desde la raíz del proyecto:
  node pruebas/comparativa_cola.js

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

MINIRETO 7: PILA Y DESHACER / REHACER

IMPLEMENTACIÓN DE PILA

Pila usa nodos enlazados, igual que ListaEnlazada. Apilar crea un nodo y lo
conecta al tope; desapilar solo mueve el tope al siguiente nodo. Así,
apilar, desapilar, verTope, estaVacia y tamanio son O(1) en el peor caso. Un
arreglo sería más compacto, pero puede redimensionarse y copiar elementos al
crecer; la lista enlazada evita ese costo variable. El tamaño se mantiene en
un contador.

TRAZA DE LAS ACCIONES

En las pilas, el primer elemento mostrado es el fondo y el último es el tope.
Las acciones se escriben como +A (agregar A) y -A (eliminar A). El historial
corresponde a Lola.

Paso  Acción             Historial    Pila deshacer (fondo -> tope)  Pila rehacer (fondo -> tope)
1     Agregar A          [A]          [+A]                           []
2     Agregar B          [A, B]       [+A, +B]                       []
3     Eliminar A         [B]          [+A, +B, -A]                   []
4     Deshacer           [A, B]       [+A, +B]                       [-A]
5     Deshacer           [A]          [+A]                           [-A, +B]
6     Rehacer            [A, B]       [+A, +B]                       [-A]
7     Agregar C          [A, B, C]    [+A, +B, +C]                   []
8     Rehacer            [A, B, C]    [+A, +B, +C]                   []

En el paso 4 se restaura A en su posición original. El paso 5 deshace la
agregación de B. El paso 6 la rehace. Agregar C en el paso 7 vacía rehacer,
por lo que el paso 8 devuelve false y no cambia el historial.

VERIFICACIÓN

`node pruebas/editor.js` comprueba la secuencia completa, el orden LIFO, el
contenido de ambas pilas después de cada paso y el estado del historial. También
prueba el borrado sin coincidencia y que deshacer/rehacer vacíos no arrojan
errores. La lista enlazada conserva cabeza, cola, tamaño y el orden exacto al
restaurar o volver a eliminar una atención.

VERSIÓN V0.2: SIMULACIÓN INTEGRADA

La mañana del sábado 19/12/2026 añade a Simba, una urgencia que llega a las
08:50. El consultorio está atendiendo a Milo cuando llega; por eso Simba espera
hasta las 09:15 y se atiende antes que Toby, que ya esperaba en generales.
Cada atención se registra en el historial al terminar, mediante Editor.

TRAZA DEL ERROR CORREGIDO

A las 09:27, al terminar Simba, la simulación agrega temporalmente su atención
al historial de Coco. Detecta que el nombre de destino no coincide, deshace
esa acción con Editor y registra la atención en Simba. El historial incorrecto
queda vacío y al cierre Coco conserva solo su propia atención. El cierre
verifica que existen exactamente siete atenciones registradas.

REPORTE DE LA MAÑANA

Orden  Mascota  Tipo       Llegada  Inicio  Fin    Espera
1      Nala     urgencia   08:00    08:00   08:20  0 min
2      Luna     urgencia   08:10    08:20   08:35  10 min
3      Kira     urgencia   08:25    08:35   08:45  10 min
4      Milo     general    08:05    08:45   09:15  40 min
5      Simba    urgencia   08:50    09:15   09:27  25 min
6      Toby     general    08:15    09:27   09:47  72 min
7      Coco     general    08:30    09:47   10:12  77 min

Promedio de urgencias = (0 + 10 + 10 + 25) / 4 = 11,25 minutos.
Promedio de generales = (40 + 72 + 77) / 3 = 63 minutos.

ESTRUCTURAS DEL MOTOR

Estructura       Principio                 Uso en Patitas                              Operaciones principales
Nodo             Enlace secuencial         Enlaza cada elemento con el siguiente       Crear/enlazar: O(1)
ListaEnlazada    Secuencial                 Historial cronológico por mascota            Agregar extremos: O(1); buscar/eliminar/insertar por índice: O(n); recorrer: O(n)
Cola             FIFO                      Espera de urgencias y de generales            Encolar/desencolar/frente/tamaño: O(1)
Recepcion        FIFO con prioridad        Registra llegadas y llama urgencias primero    Registrar/llamar siguiente: O(1)
Pila             LIFO                      Guarda acciones de deshacer y rehacer          Apilar/desapilar/tope/vacía/tamaño: O(1)
RegistroClinico  Map + secuencial          Agrupa historiales enlazados por mascota        Buscar historial: O(1) promedio; agregar: O(1); eliminar por condición: O(n); recorrer: O(m + n)
Editor           Acciones LIFO reversibles  Coordina historial y las dos pilas             Agregar: O(1); eliminar/deshacer/rehacer: O(n) por búsqueda o posición en la lista

En la fila de RegistroClinico, m es el número de mascotas y n el total de
atenciones. La recepción consulta el tamaño de las dos colas para elegir la
prioridad; no mueve ni adelanta turnos futuros. Si ambas están vacías,
llamarSiguiente informa que la sala está vacía y devuelve null sin fallar.

VALIDACIÓN V0.2

`node src/simulacion.js` muestra llegadas, inicios, finales, esperas, promedios
y los historiales finales. `node pruebas/simulacion.js` comprueba las siete
atenciones, el registro corregido y la llamada segura con las colas vacías.

MINIRETO 9: CATÁLOGO RECURSIVO

DISEÑO ANTES DE PROGRAMAR

contarServicios(categoria)
  Caso base implícito: si subcategorias está vacía, el for...of no realiza
  llamadas y la función devuelve los servicios propios de la categoría.
  Reducción: llamar contarServicios para cada subcategoría, que es un catálogo
  más pequeño que el actual.
  Combinación: sumar servicios.length de esta categoría y los subtotales
  recibidos de sus subcategorías.

listarCatalogo(categoria, nivel)
  Caso base implícito: si subcategorias está vacía, se imprimen la categoría y
  sus servicios y el for...of termina sin más llamadas.
  Reducción: recorrer cada subcategoría con nivel + 1.
  Combinación: imprimir primero esta categoría y sus servicios; después,
  imprimir en orden cada subcategoría. La sangría se calcula con
  " ".repeat(nivel * 2).

profundidad(categoria)
  Caso base: sin subcategorías, la profundidad de esta categoría es 1.
  Reducción: calcular recursivamente la profundidad de cada subcategoría.
  Combinación: tomar la profundidad máxima de las hijas y sumar 1 para contar
  el nivel actual. Si no hay hijas, se devuelve el caso base.

TRAZA DE contarServicios(Cirugías)

La categoría Cirugías no tiene servicios propios y contiene dos hijas. La pila
guarda la llamada que está pendiente mientras se calcula una subcategoría.

Paso  Pila de llamadas (fondo -> tope)        Cálculo / retorno
1     contarServicios(Cirugías)                total propio = 0; llama Esterilización
2     Cirugías -> Esterilización               Esterilización tiene 2 servicios y 0 hijas; retorna 2
3     Cirugías                                 acumula 0 + 2 = 2; llama Limpieza dental
4     Cirugías -> Limpieza dental              Limpieza dental tiene 1 servicio y 0 hijas; retorna 1
5     Cirugías                                 combina 0 + 2 + 1 y retorna 3

Las dos llamadas hijas ocurren una después de la otra; no quedan simultáneamente
en la pila. Al regresar una llamada, su resultado se suma en la categoría que
la llamó. El caso sin subcategorías termina cada rama.

RESULTADOS DEL CATÁLOGO

El catálogo original tiene 9 servicios y profundidad 3: Patitas, categoría y
subcategoría. Se agrega Oftalmología debajo de Especializada, con el servicio
Evaluación oftalmológica de $120000. Sin modificar las funciones recursivas,
el catálogo ampliado tiene 10 servicios y profundidad 4.

`listarCatalogo` imprime el nombre de cada categoría y sus servicios con una
sangría de dos espacios por nivel; cada precio aparece junto al servicio.
`node pruebas/catalogo.js` comprueba los conteos 9 y 10, las profundidades 3 y
4 y la jerarquía impresa.

MINIRETO 10: BÚSQUEDAS, RUTAS Y PAQUETES

buscarServicio recorre primero los servicios de la categoría actual. Si
encuentra el nombre, lo devuelve inmediatamente; si no, busca una subcategoría
por vez y retorna el primer resultado distinto de null. Si agota el árbol,
devuelve null. Así no sigue recorriendo ramas después del hallazgo.

rutaDeServicio usa una función auxiliar que lleva la ruta de categorías hasta
el punto actual. Al encontrar el servicio, devuelve una copia de esa ruta con
el nombre del servicio añadido. Si no está en la rama, retorna null y prueba
la siguiente subcategoría.

precioPaquete separa dos operaciones: sumarPrecios recorre el árbol y suma
todos los precios sin descuentos; precioPaquete aplica el 10 % una sola vez
al total. Para Cirugías, 280.000 + 350.000 + 150.000 = 780.000; el paquete
cuesta 780.000 × 0,9 = 702.000.

serviciosEnRango filtra los servicios de la categoría actual y combina esa
lista con las listas recursivas de cada subcategoría. Los límites son
estrictos: precio > min y precio < max. Por eso el servicio de $150.000 no
entra en el rango (80.000, 150.000), y el resultado contiene cinco servicios.

ERROR COMÚN: DESCONTAR EN CADA LLAMADA

Si la recursión aplica el 10 % al subtotal de cada categoría, primero descuenta
en Esterilización: 630.000 × 0,9 = 567.000; y en Limpieza dental:
150.000 × 0,9 = 135.000. Cirugías suma esos resultados (702.000) y vuelve a
descontar el 10 %: 702.000 × 0,9 = 631.800. Es incorrecto porque el descuento
se aplicó dos veces a los importes de las subcategorías. Se debe sumar el total
sin descuentos (780.000) y aplicar una única vez el descuento final, que da
702.000.

PRUEBAS

`node pruebas/catalogo.js` verifica búsquedas en nivel cercano y profundo,
servicio inexistente, retorno temprano, ruta de Gata, precio del paquete,
rango con cinco resultados y categorías vacías.

MINIRETO 11: OPERACIONES RECURSIVAS SOBRE LISTA ENLAZADA

RESULTADOS CON LOS HISTORIALES

Se compararon las operaciones para Lola, Toby y Mía:

Mascota  Atenciones  Tamaño iterativo/recursivo  Costo iterativo/recursivo
Lola     3           3 / 3                       275.000 / 275.000
Toby     2           2 / 2                        95.000 / 95.000
Mía      3           3 / 3                       250.000 / 250.000

La búsqueda iterativa y la recursiva encontraron el mismo objeto o devolvieron
null para un motivo inexistente. Las dos impresiones inversas produjeron las
atenciones en orden más reciente a más antigua.

POR QUÉ LA PILA DE LLAMADAS IMPRIME AL REVÉS

La versión recursiva avanza por siguiente hasta llegar a null sin imprimir.
Cuando las llamadas regresan, cada una imprime su nodo pendiente. Si los nodos
son A -> B -> C, primero se llama A, luego B, luego C; al volver, se imprime C,
B y A. La pila de llamadas conserva los nodos pendientes, así que no hace falta
un arreglo ni una pila explícita en imprimirAlReves().

TRAZA DE imprimirAlReves() CON TRES NODOS

La llamada base es el nodo null: no imprime y devuelve el control. Las llamadas
pendientes imprimen el dato durante el retorno.

Paso  Pila de llamadas (fondo -> tope)  Acción
1     imprimir(A)                       Llama imprimir(B)
2     A -> imprimir(B)                  Llama imprimir(C)
3     A -> B -> imprimir(C)             Llama imprimir(null)
4     A -> B -> C -> imprimir(null)     Caso base: retorna sin imprimir
5     A -> B -> C                       Imprime C; retorna
6     A -> B                            Imprime B; retorna
7     A                                 Imprime A; termina

COMPARACIÓN DE CASOS BORDE: LISTA ENLAZADA VS ARREGLO

Las pruebas aplican las mismas inserciones y eliminaciones a ListaEnlazada y a
un arreglo nativo. Después de cada paso comparan el recorrido, el tamaño, cabeza
y cola contra el arreglo; para el arreglo, cabeza y cola son sus extremos.

Caso / operación                       Lista enlazada     Arreglo          Resultado
Vacía                                   []                 []               Coinciden
Agregar el único elemento               [único]            [único]          Coinciden
Eliminar el único (índice 0)            []                 []               Coinciden
Agregar A al inicio y B/C en extremos  [A, B, C]          [A, B, C]        Coinciden
Eliminar cabeza                         [B, C]             [B, C]           Coinciden
Eliminar cola                           [B]                [B]              Coinciden
Eliminar el único restante              []                 []               Coinciden

`node pruebas/todo.js` reproduce esta comparación y falla con código de salida
distinto de cero si cualquier recorrido, extremo o tamaño difiere.

MEDICIÓN CON 100.000 ATENCIONES

Se generó una lista de 100.000 nodos y se ejecutó tamanioRecursivo(). Node.js
22.22.1 lanzó `RangeError: Maximum call stack size exceeded`; la prueba captura
ese error esperado y continúa. Cada llamada recursiva ocupa un marco de pila
hasta que termine la llamada siguiente. La profundidad requerida crece con n,
por eso el uso de memoria adicional es O(n) y el límite de llamadas del motor
se excede antes de completar 100.000 nodos. La versión iterativa de tamaño usa
el contador mantenido por la lista en O(1).

COMPLEJIDAD DE TIEMPO Y MEMORIA

Operación             Iterativa (tiempo / memoria)  Recursiva (tiempo / memoria)
tamaño                O(1) / O(1), contador guardado O(n) / O(n), pila de llamadas
costo total           O(n) / O(1)                    O(n) / O(n), pila de llamadas
búsqueda              O(n) / O(1)                    O(n) / O(n), pila de llamadas
imprimir al revés     O(n) / O(n), arreglo auxiliar  O(n) / O(n), pila de llamadas

DECISIÓN PARA EL MOTOR

- Tamaño: se conserva como oficial el contador lista.tamanio, actualizado en
  cada inserción/eliminación. Consultarlo cuesta O(1); la recursión cuesta O(n)
  y puede desbordar la pila.
- Costo total: se usa costoTotal(), iterativo, porque recorre una vez y usa
  memoria auxiliar O(1). costoTotalRecursivo() queda para comparar y aprender.
- Búsqueda: se conserva buscar(), iterativa, porque también es O(n) en tiempo
  pero O(1) en memoria; buscarRecursivo() usa O(n) de pila.
- Orden inverso: se usa imprimirAlRevesIterativo(), con un arreglo auxiliar,
  para evitar el límite de recursión en el motor. imprimirAlReves() queda como
  demostración recursiva; no usa arreglos ni pilas explícitas.

`node pruebas/lista_recursiva.js` repite las comparaciones de Lola, Toby y Mía,
verifica una lista vacía y registra el RangeError reproducible con 100.000
nodos.

MINIRETO 12: CIERRE DE PATITAS MOTOR V1.0

RESUMEN DE LOS DOCE MINIRETOS

| MiniReto | Aporte | Estructura elegida y motivo |
|---:|---|---|
| 1 | Crear y enlazar nodos | Nodo, unidad básica enlazada. |
| 2 | Guardar atenciones de una mascota | Lista enlazada con cabeza y cola para insertar al final en O(1). |
| 3 | Buscar, insertar y corregir atenciones | Lista enlazada para editar nodos sin mover arreglos. |
| 4 | Mantener historiales de varias mascotas | Map de nombre normalizado a lista por mascota. |
| 5 | Ordenar una sala de espera | Cola FIFO para respetar el orden de llegada. |
| 6 | Atender urgencias primero | Dos colas FIFO, una por prioridad, más simulación por tiempo. |
| 7 | Deshacer y rehacer cambios | Dos pilas LIFO para revertir y reaplicar la última acción. |
| 8 | Integrar recepción e historiales | Cola, lista y editor conectados en la jornada. |
| 9 | Representar servicios por niveles | Árbol de objetos y recursión para recorrer categorías. |
| 10 | Buscar rutas y calcular paquetes | Recursión con retorno temprano y acumulación de precios. |
| 11 | Comparar recorridos recursivos | Lista enlazada con versiones iterativas y recursivas. |
| 12 | Entregar el motor como producto | Módulos organizados, demo, pruebas y documentación. |

DECISIONES DE IMPLEMENTACIÓN

- Nodo y lista enlazada conservan los historiales secuenciales; la referencia
  a la cola hace que agregar una atención al final sea O(1).
- Un Map localiza el historial de cada mascota en O(1) promedio. La lista
  mantiene las atenciones ordenadas y permite editar el historial.
- Recepción conserva dos colas FIFO independientes: se respeta la llegada
  dentro de cada prioridad y las urgencias se eligen antes que las generales.
- El editor usa una pila de deshacer y otra de rehacer. Cuando se registra una
  acción nueva, se elimina la posibilidad de rehacer una rama anterior.
- El catálogo anidado se recorre recursivamente porque sus categorías tienen
  la misma forma en cada nivel. Las funciones devuelven un resultado al
  encontrar el primer servicio, sin seguir recorriendo ramas innecesarias.
- Las funciones recursivas de la lista sirven para demostrar la pila de
  llamadas, pero se mantienen las versiones iterativas como opción oficial
  para recorridos extensos: la recursión usa O(n) de pila y puede desbordarse.
- La demo final coordina cinco partes sin ejecutar los módulos de demostración
  al importarlos. Las pruebas finales comprueban casos normales y vacíos, la
  prioridad, el historial y la simulación integrada.

VERIFICACIÓN DEL PRODUCTO

Los comandos de entrega son `node demo.js` y `node pruebas/todo.js`. El primero
presenta catálogo, mañana, corrección, historiales y búsqueda de paquete; el
segundo informa `OK` o `FALLA` en cada grupo y falla con código de salida
distinto de cero si alguna aserción no se cumple.
