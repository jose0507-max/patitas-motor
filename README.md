PATITAS: HISTORIAL DE ATENCIONES

DESCRIPCIÓN

Ejercicio de listas simplemente enlazadas en JavaScript con Node.js y módulos
CommonJS. El ejemplo registra las atenciones de Lola, una gata de 4 años.

EJECUCIÓN
Desde la raíz del proyecto, ejecutar: node pruebas/nodos.js

El script crea y enlaza manualmente tres nodos, recorre el historial, calcula el
costo total y muestra el efecto de perder un enlace. También comprueba las
inserciones al inicio y al final y el recorrido de ListaEnlazada.

ESTRUCTURA

src/Nodo.js
  Nodo con dato y referencia siguiente.

src/ListaEnlazada.js
  Lista con cabeza, cola, tamaño, inserciones O(1) y recorrido.

pruebas/nodos.js
  Ejemplo ejecutable y comprobaciones.

bitacora.md
  Diagramas y explicación de las referencias.