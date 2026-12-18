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

console.log('Todos los casos de ListaEnlazada pasaron correctamente.');
