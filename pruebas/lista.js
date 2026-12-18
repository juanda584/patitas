const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/ListaEnlazada');

function verificarEstado(lista, datosEsperados) {
  assert.deepEqual(lista.aArreglo(), datosEsperados);
  assert.equal(lista.obtenerTamanio(), datosEsperados.length);
  assert.equal(lista.estaVacia(), datosEsperados.length === 0);

  if (datosEsperados.length === 0) {
    assert.equal(lista.cabeza, null);
    assert.equal(lista.cola, null);
  } else {
    assert.equal(lista.cabeza.dato, datosEsperados[0]);
    assert.equal(lista.cola.dato, datosEsperados[datosEsperados.length - 1]);
  }
}

// Caso 1: una lista nueva está vacía.
const listaVacia = new ListaEnlazada();
verificarEstado(listaVacia, []);

// Caso 2: agregar el primer dato al final actualiza cabeza y cola.
const listaUnElemento = new ListaEnlazada();
listaUnElemento.agregarAlFinal('control inicial');
verificarEstado(listaUnElemento, ['control inicial']);
assert.equal(listaUnElemento.cabeza, listaUnElemento.cola);

// Caso 3: agregar al final conserva el orden y mueve la cola.
const listaFinal = new ListaEnlazada();
listaFinal.agregarAlFinal('vacunación');
listaFinal.agregarAlFinal('control de peso');
verificarEstado(listaFinal, ['vacunación', 'control de peso']);

// Caso 4: agregar al inicio inserta sin perder la cabeza anterior.
const listaInicio = new ListaEnlazada();
listaInicio.agregarAlFinal('control de peso');
listaInicio.agregarAlInicio('vacunación');
verificarEstado(listaInicio, ['vacunación', 'control de peso']);

// Caso 5: recorrer ejecuta el callback una vez por cada dato.
const listaRecorrido = new ListaEnlazada();
listaRecorrido.agregarAlFinal('A');
listaRecorrido.agregarAlFinal('B');
listaRecorrido.agregarAlFinal('C');
const recorrido = [];
listaRecorrido.recorrer((dato) => recorrido.push(dato));
assert.deepEqual(recorrido, ['A', 'B', 'C']);

// Caso 6: aArreglo devuelve todos los datos en el orden enlazado.
const listaArreglo = new ListaEnlazada();
listaArreglo.agregarAlInicio('B');
listaArreglo.agregarAlInicio('A');
listaArreglo.agregarAlFinal('C');
verificarEstado(listaArreglo, ['A', 'B', 'C']);

// Caso 7: buscar devuelve el primer dato que cumple la condición.
const listaBusqueda = new ListaEnlazada();
listaBusqueda.agregarAlFinal({ motivo: 'vacunación', año: 2025 });
listaBusqueda.agregarAlFinal({ motivo: 'control', año: 2026 });
assert.deepEqual(
  listaBusqueda.buscar((atencion) => atencion.motivo === 'control'),
  { motivo: 'control', año: 2026 },
);
assert.equal(listaBusqueda.buscar((atencion) => atencion.motivo === 'inexistente'), null);

// Caso 8: insertar después de la cabeza y después de la cola.
const listaInsercion = new ListaEnlazada();
listaInsercion.agregarAlFinal('A');
listaInsercion.agregarAlFinal('C');
assert.equal(
  listaInsercion.insertarDespues((dato) => dato === 'A', 'B'),
  true,
);
assert.equal(
  listaInsercion.insertarDespues((dato) => dato === 'C', 'D'),
  true,
);
verificarEstado(listaInsercion, ['A', 'B', 'C', 'D']);
assert.equal(listaInsercion.cola.dato, 'D');
assert.equal(listaInsercion.insertarDespues((dato) => dato === 'X', 'E'), false);
verificarEstado(listaInsercion, ['A', 'B', 'C', 'D']);

// Caso 9: eliminar en una lista vacía devuelve null sin alterar el estado.
const listaEliminarVacia = new ListaEnlazada();
assert.equal(listaEliminarVacia.eliminar(() => true), null);
verificarEstado(listaEliminarVacia, []);

// Caso 10: eliminar el único nodo deja cabeza y cola en null.
const listaUnico = new ListaEnlazada();
listaUnico.agregarAlFinal('único');
assert.equal(listaUnico.eliminar((dato) => dato === 'único'), 'único');
verificarEstado(listaUnico, []);

// Caso 11: eliminar la cabeza y un nodo intermedio conserva la cadena.
const listaEliminarCabeza = new ListaEnlazada();
listaEliminarCabeza.agregarAlFinal('A');
listaEliminarCabeza.agregarAlFinal('B');
listaEliminarCabeza.agregarAlFinal('C');
assert.equal(listaEliminarCabeza.eliminar((dato) => dato === 'A'), 'A');
verificarEstado(listaEliminarCabeza, ['B', 'C']);
assert.equal(listaEliminarCabeza.eliminar((dato) => dato === 'B'), 'B');
verificarEstado(listaEliminarCabeza, ['C']);

// Caso 12: eliminar la cola actualiza su referencia y un dato inexistente no modifica nada.
const listaEliminarCola = new ListaEnlazada();
listaEliminarCola.agregarAlFinal('A');
listaEliminarCola.agregarAlFinal('B');
listaEliminarCola.agregarAlFinal('C');
assert.equal(listaEliminarCola.eliminar((dato) => dato === 'C'), 'C');
verificarEstado(listaEliminarCola, ['A', 'B']);
assert.equal(listaEliminarCola.cola.dato, 'B');
assert.equal(listaEliminarCola.eliminar((dato) => dato === 'X'), null);
verificarEstado(listaEliminarCola, ['A', 'B']);

console.log('Todos los casos de ListaEnlazada pasaron correctamente.');
