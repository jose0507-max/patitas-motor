# Patitas: historial de atenciones

Ejercicio de listas simplemente enlazadas en JavaScript con Node.js y módulos
CommonJS. El ejemplo registra las atenciones de Lola, una gata de 4 años.

## Ejecutar

Desde la raíz del proyecto:

```bash
node pruebas/nodos.js
```

El script crea y enlaza manualmente tres nodos, recorre el historial, calcula el
costo total y muestra el efecto de perder un enlace. También comprueba las
inserciones al inicio y al final y el recorrido de `ListaEnlazada`.

## Estructura

- `src/Nodo.js`: nodo con `dato` y referencia `siguiente`.
- `src/ListaEnlazada.js`: lista con `cabeza`, `cola`, `tamanio`, inserciones O(1)
  y recorrido.
- `pruebas/nodos.js`: ejemplo ejecutable y comprobaciones.
- `bitacora.md`: diagramas y explicación de las referencias.