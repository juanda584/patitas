# Bitácora de atenciones de Lola

## Diagrama inicial

```text
[02/02 | Vacunación | $85.000]
          |
          v
[15/03 | Control de peso | $40.000]
          |
          v
[20/05 | Limpieza dental | $150.000]
          |
        null
```

La variable `cabeza` conserva la referencia al primer nodo. Cada nodo guarda
la atención en `dato` y la referencia al siguiente nodo en `siguiente`.

## Enlace perdido

Después del primer recorrido se asigna `null` a `primeraAtencion.siguiente`.
El primer nodo ya no apunta al segundo, por lo que un recorrido que comienza
en `cabeza` solo puede visitar la vacunación. Los nodos de control de peso y
limpieza dental siguen existiendo en memoria mientras existan otras
referencias a ellos, pero quedaron desconectados de la cadena principal.

## Lista con cabeza y cola

### Lista vacía

```text
cabeza ──> null
cola   ──> null
tamanio = 0
```

### Después de `agregarAlFinal('B')`

```text
cabeza ──┐
         v
       [B | null] <── cola
tamanio = 1
```

### Después de `agregarAlInicio('A')` y `agregarAlFinal('C')`

```text
cabeza                   cola
  |                       |
  v                       v
[A] ───────> [B] ───────> [C] ───────> null
tamanio = 3
```

Al agregar al inicio solo cambia `cabeza` y el enlace del nuevo nodo. Al
agregar al final se usa la referencia `cola` para enlazar el nuevo nodo sin
recorrer la lista. Por eso ambas inserciones son O(1). En cambio, recorrer y
convertir a arreglo visitan los `n` nodos y son O(n).

## Búsqueda, inserción y eliminación

### Eliminar la cabeza

```text
Antes:  cabeza -> [A] -> [B] -> [C] -> null
Eliminar A
Después: cabeza --------> [B] -> [C] -> null
                         cola ------------^
```

La cabeza pasa a ser el nodo siguiente. Si la lista tenía un solo nodo,
también se actualiza `cola` a `null`.

### Eliminar un nodo intermedio

```text
Antes:  [A] -> [B] -> [C] -> null
Eliminar B
Después: [A] --------> [C] -> null
```

Se conserva una referencia al nodo anterior para enlazarlo directamente con
el nodo siguiente y evitar que la cadena quede cortada.

### Eliminar la cola

```text
Antes:  [A] -> [B] -> [C] -> null
                             ^ cola
Eliminar C
Después: [A] -> [B] -> null
                   ^ cola
```

En una lista simplemente enlazada hay que recorrer desde `cabeza` hasta
encontrar el nodo anterior a la cola. Por eso eliminar la cola cuesta O(n),
aunque la lista tenga una referencia directa a `cola`. La búsqueda,
`insertarDespues` y `eliminar` también son O(n) en el peor caso porque pueden
necesitar recorrer todos los nodos. El cambio de enlaces una vez encontrado
el nodo es O(1).

