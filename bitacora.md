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

