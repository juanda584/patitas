# Patitas Motor

Ejercicios de listas enlazadas en JavaScript usando el historial clínico de
Lola.

## Estructura

```text
patitas-motor/
├── src/
│   └── Nodo.js
│   └── ListaEnlazada.js
├── pruebas/
│   └── nodos.js
│   └── lista.js
├── bitacora.md
└── README.md
```

## Ejecutar la prueba

Necesitas Node.js instalado. Desde esta carpeta ejecuta:

```bash
node pruebas/nodos.js
node pruebas/lista.js
```

El programa recorre los tres nodos en orden cronológico e imprime un costo
total de `$275000`. Después desconecta intencionalmente el enlace del primer
nodo y muestra que el recorrido queda detenido en la primera atención.

`ListaEnlazada` mantiene referencias a `cabeza` y `cola`, por lo que
`agregarAlInicio` y `agregarAlFinal` funcionan en tiempo constante, O(1).
`recorrer` y `aArreglo` visitan todos los nodos, por lo que funcionan en O(n).

También incluye `buscar`, `insertarDespues` y `eliminar`, todas operaciones
que pueden recorrer la lista y tienen complejidad O(n) en el peor caso.

