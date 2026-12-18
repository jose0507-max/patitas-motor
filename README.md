PATITAS: HISTORIAL DE ATENCIONES

DESCRIPCIÓN

Ejercicio de listas simplemente enlazadas en JavaScript con Node.js y módulos
CommonJS. El ejemplo registra las atenciones de Lola, una gata de 4 años.

Además, un registro clínico guarda un historial (ListaEnlazada) por mascota
usando un Map, donde la clave es el nombre de la mascota normalizado (sin
espacios extra y en minúsculas) y el valor es su lista de atenciones.

EJECUCIÓN

Desde la raíz del proyecto, ejecutar: node pruebas/nodos.js

El script crea y enlaza manualmente tres nodos, recorre el historial, calcula el
costo total y muestra el efecto de perder un enlace. También comprueba las
inserciones al inicio y al final y el recorrido de ListaEnlazada.

Para probar el registro por mascota, ejecutar: node pruebas/lista.js

El script registra atenciones de varias mascotas, recorre todos los historiales
con recorrerTodo y muestra el total de atenciones por mascota.

ESTRUCTURA

src/Nodo.js
  Nodo con dato y referencia siguiente.

src/ListaEnlazada.js
  Lista con cabeza, cola, tamaño, inserciones O(1), recorrido y operaciones
  iterativas/recursivas de historial.

src/RegistroClinico.js
  Registro con un Map: clave = nombre de la mascota, valor = su ListaEnlazada.
  Incluye registro, eliminación y restauración de atenciones.

src/Pila.js
  Pila LIFO enlazada, usada por el editor para deshacer y rehacer.

src/Editor.js
  Coordina las acciones sobre RegistroClinico con pilas de deshacer y rehacer.

pruebas/nodos.js
  Ejemplo ejecutable y comprobaciones.

pruebas/lista.js
  Ejemplo ejecutable del registro por mascota.

pruebas/editor.js
  Comprueba las operaciones de pila y la traza de deshacer/rehacer.

pruebas/lista_recursiva.js
  Compara las versiones iterativas y recursivas, incluido el límite de pila.

src/catalogo.js
  Catálogo original y ampliado, con funciones recursivas para contar, listar
  y calcular la profundidad.

pruebas/catalogo.js
  Verifica el conteo, la profundidad y la sangría del catálogo anidado.

bitacora.md
  Diagramas y explicación de las referencias.

COMPLEJIDAD

agregarAlInicio(dato)                O(1)  Solo se crea un nodo y se reasigna cabeza.
agregarAlFinal(dato)                 O(1)  Gracias a cola, se llega al último nodo sin recorrer. Sin cola sería O(n).
estaVacia()                          O(1)  Compara cabeza con null.
recorrer(visitar)                    O(n)  Visita cada nodo una vez (suponiendo que visitar es O(1)).
aArreglo()                           O(n)  Recorre todos los nodos. También usa O(n) de memoria extra por el arreglo.
buscarNodo / buscar                  O(n)  En el peor caso el dato está al final o no existe. En el mejor caso es O(1) (está en la cabeza).
insertarDespuesDe(condicion, dato)   O(n)  Buscar el nodo de referencia cuesta O(n); la inserción en sí (reasignar dos punteros) es O(1).
insertarEn(indice, dato)             O(n)  Recorre hasta la posición; insertar en los extremos es O(1).
eliminar(condicion)                  O(n)  Busca el primer dato que cumple la condición y lo desenlaza.
eliminarEn(indice)                   O(n)  Recorre hasta el índice; desenlazar el nodo es O(1).
eliminarPrimero()                    O(1)  Se mueve cabeza al siguiente nodo.
eliminarUltimo()                     O(n)  Hay que recorrer la lista para llegar al penúltimo nodo.
registrarAtencion(mascota, atencion) O(1)  Buscar o crear la lista en el Map es O(1) promedio y agregarAlFinal es O(1).
recorrerTodo(visitar)                O(m + n)  Visita las m mascotas del Map y las n atenciones en total.
tamanio (por mascota)                O(1)  El contador ya está calculado en cada lista.

apilar / desapilar                   O(1)  Crean o retiran un nodo en el tope de la pila.
verTope / estaVacia / tamanio         O(1)  Consultan el tope o el contador sin recorrer.

SIMULACIÓN DE RECEPCIÓN

Desde la raíz, ejecutar `node src/simulacion.js` para ver las llegadas,
atenciones, esperas y promedios de urgencias y generales. El script usa dos
instancias de Cola, definidas en `src/Recepcion.js`, y registra las llegadas
conforme avanza el reloj; solo se atiende a mascotas que ya llegaron.

DESHACER Y REHACER

Ejecutar `node pruebas/editor.js` para probar la pila LIFO y las acciones
reversibles del historial clínico.

OPERACIONES RECURSIVAS DE LA LISTA

Ejecutar `node pruebas/lista_recursiva.js` para comparar tamaño, costo,
búsqueda e impresión inversa con Lola, Toby y Mía. La prueba también genera
100.000 nodos y captura el RangeError de la medición recursiva.

CATÁLOGO RECURSIVO

Ejecutar `node src/catalogo.js` para ver el catálogo original y la versión con
Oftalmología. El mismo código recursivo cuenta los servicios, imprime los
niveles y calcula la profundidad. Ejecutar `node pruebas/catalogo.js` para
verificar ambos tamaños, la sangría, las búsquedas, rutas, paquetes y rangos.
Las búsquedas devuelven el primer resultado; los límites de `serviciosEnRango`
son estrictos (no incluyen min ni max).

MOTOR V0.2

La simulación integra recepción FIFO con prioridad de urgencias, registro de
cada atención terminada en su historial clínico y corrección de un registro
equivocado mediante deshacer. Al final imprime el reporte de la mañana y los
historiales actualizados. Ejecutar `node src/simulacion.js`; para validar la
integración y el caso de sala vacía, ejecutar `node pruebas/simulacion.js`.
