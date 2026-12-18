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

