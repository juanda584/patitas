# Patitas Motor

Ejercicio de introducción a las listas enlazadas en JavaScript usando el
historial clínico de Lola.

## Estructura

```text
patitas-motor/
├── src/
│   └── Nodo.js
├── pruebas/
│   └── nodos.js
├── bitacora.md
└── README.md
```

## Ejecutar la prueba

Necesitas Node.js instalado. Desde esta carpeta ejecuta:

```bash
node pruebas/nodos.js
```

El programa recorre los tres nodos en orden cronológico e imprime un costo
total de `$275000`. Después desconecta intencionalmente el enlace del primer
nodo y muestra que el recorrido queda detenido en la primera atención.

