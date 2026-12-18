const Nodo = require('../src/Nodo');

const primeraAtencion = new Nodo({
  fecha: '02/02',
  motivo: 'Vacunación',
  veterinario: 'Dra. Ríos',
  costo: 85000,
});

const segundaAtencion = new Nodo({
  fecha: '15/03',
  motivo: 'Control de peso',
  veterinario: 'Dr. Gómez',
  costo: 40000,
});

const terceraAtencion = new Nodo({
  fecha: '20/05',
  motivo: 'Limpieza dental',
  veterinario: 'Dra. Ríos',
  costo: 150000,
});

primeraAtencion.siguiente = segundaAtencion;
segundaAtencion.siguiente = terceraAtencion;

const cabeza = primeraAtencion;
let actual = cabeza;
let costoTotal = 0;

while (actual !== null) {
  const atencion = actual.dato;
  console.log(
    `${atencion.fecha} - ${atencion.motivo} - ${atencion.veterinario} - $${atencion.costo}`,
  );
  costoTotal += atencion.costo;
  actual = actual.siguiente;
}

console.log(`Costo total: $${costoTotal}`);

// Se pierde el enlace de la primera atención hacia la segunda.
primeraAtencion.siguiente = null;

console.log('\nDespués de perder el enlace de la primera atención:');
actual = cabeza;

while (actual !== null) {
  console.log(`${actual.dato.fecha} - ${actual.dato.motivo}`);
  actual = actual.siguiente;
}

