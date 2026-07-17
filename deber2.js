
//   DEBER 2 

//   EJERCICIO 1: Sistema de inventario inteligente

function Producto(codigo, nombre, categoria, precio, cantidad) {
  this.codigo = codigo;
  this.nombre = nombre;
  this.categoria = categoria;
  this.precio = precio;
  this.cantidad = cantidad;
}

let inventario = [];

function registrarProducto(codigo, nombre, categoria, precio, cantidad) {
  const producto = new Producto(codigo, nombre, categoria, precio, cantidad);
  inventario.push(producto);
  return producto;
}

const calcularValorTotalInventario = (productos) =>
  productos.reduce((total, p) => total + p.precio * p.cantidad, 0);

const obtenerProductosBajoStock = (productos) =>
  productos.filter((p) => p.cantidad < 5);

function mostrarInventario(productos) {
  console.log("\n--- Inventario completo ---");
  for (let i = 0; i < productos.length; i++) {
    const p = productos[i];
    console.log(
      `${p.codigo} | ${p.nombre} | ${p.categoria} | $${p.precio} | Cant: ${p.cantidad}`
    );
  }
}

function ejecutarEjercicio1() {
  console.log("\n============ EJERCICIO 1: Inventario ============");
  registrarProducto("P001", "Laptop", "Electrónica", 800, 3);
  registrarProducto("P002", "Mouse", "Electrónica", 15, 20);
  registrarProducto("P003", "Silla", "Muebles", 60, 2);
  registrarProducto("P004", "Escritorio", "Muebles", 120, 4);

  mostrarInventario(inventario);

  console.log(
    "\nValor total del inventario: $" +
      calcularValorTotalInventario(inventario)
  );

  console.log("\nProductos con bajo stock (< 5 unidades):");
  console.log(obtenerProductosBajoStock(inventario));
}

//   EJERCICIO 2: Gestión de estudiantes
   
const estudiantes = [
  { nombre: "Ana", notas: [8, 7, 9], asistencia: 90 },
  { nombre: "Luis", notas: [5, 6, 4], asistencia: 70 },
  { nombre: "Marta", notas: [9, 10, 8], asistencia: 95 },
  { nombre: "Carlos", notas: [6, 5, 7], asistencia: 60 },
];

const calcularPromedio = (notas) => {
  let suma = 0;
  // recorrido con for
  for (let i = 0; i < notas.length; i++) {
    suma += notas[i];
  }
  return suma / notas.length;
};

const sumarNotasWhile = (notas) => {
  let suma = 0;
  let i = 0;
  while (i < notas.length) {
    suma += notas[i];
    i++;
  }
  return suma;
};

const clasificarRendimiento = (promedio) => {
  if (promedio >= 9) {
    return "Excelente";
  } else {
    if (promedio >= 7) {
      return "Bueno";
    } else {
      if (promedio >= 6) {
        return "Aprobado";
      } else {
        return "Reprobado";
      }
    }
  }
};

function ejecutarEjercicio2() {
  console.log("\n============ EJERCICIO 2: Estudiantes ============");

  const promedios = estudiantes.map((est) => ({
    nombre: est.nombre,
    promedio: calcularPromedio(est.notas),
  }));

  console.log("Promedios:", promedios);

  const aprobados = promedios.filter((e) => e.promedio >= 6);
  console.log("\nAprobados:", aprobados);

  console.log("\nClasificación de rendimiento:");
  promedios.forEach((e) => {
    console.log(`${e.nombre}: ${clasificarRendimiento(e.promedio)}`);
  });

  console.log("\nSuma de notas usando while (por estudiante):");
  estudiantes.forEach((est) => {
    console.log(`${est.nombre}: ${sumarNotasWhile(est.notas)}`);
  });
}



//   EJERCICIO 3: Registro de vehículos


function Vehiculo(placa, marca, anio, kilometraje) {
  this.placa = placa;
  this.marca = marca;
  this.anio = anio;
  this.kilometraje = kilometraje;
}

const vehiculos = [
  new Vehiculo("ABC-123", "Toyota", 2015, 85000),
  new Vehiculo("XYZ-789", "Chevrolet", 2020, 20000),
  new Vehiculo("JKL-456", "Nissan", 2010, 150000),
];


function encontrarMayorKilometraje(listaVehiculos) {
  let mayor = listaVehiculos[0];
  for (let i = 1; i < listaVehiculos.length; i++) {
    if (listaVehiculos[i].kilometraje > mayor.kilometraje) {
      mayor = listaVehiculos[i];
    }
  }
  return mayor;
}


function clasificarAntiguedad(anio) {
  const anioActual = new Date().getFullYear();
  const antiguedad = anioActual - anio;

  if (antiguedad <= 3) {
    return "Nuevo";
  } else if (antiguedad <= 8) {
    return "Semi-nuevo";
  } else {
    return "Antiguo";
  }
}

function ejecutarEjercicio3() {
  console.log("\n============ EJERCICIO 3: Vehículos ============");

  vehiculos.forEach((v) => {
    console.log(
      `${v.placa} | ${v.marca} | ${v.anio} | ${v.kilometraje} km -> ${clasificarAntiguedad(
        v.anio
      )}`
    );
  });

  const mayorKm = encontrarMayorKilometraje(vehiculos);
  console.log(
    `\nVehículo con mayor kilometraje: ${mayorKm.marca} (${mayorKm.placa}) con ${mayorKm.kilometraje} km`
  );
}



//   EJERCICIO 4: Biblioteca digital


const libros = [
  { titulo: "Cien años de soledad", autor: "García Márquez", anio: 1967, disponible: true },
  { titulo: "El Aleph", autor: "Borges", anio: 1949, disponible: false },
  { titulo: "Rayuela", autor: "Cortázar", anio: 1963, disponible: true },
  { titulo: "Ficciones", autor: "Borges", anio: 1944, disponible: true },
];


const buscarPorAutor = (autor) =>
  libros.filter((libro) => libro.autor.toLowerCase() === autor.toLowerCase());


const librosDisponibles = () => libros.filter((libro) => libro.disponible);

function clasificarAntiguedadLibro(anio) {
  const anioActual = new Date().getFullYear();
  const antiguedad = anioActual - anio;

  if (antiguedad > 50) {
    return "Clásico";
  } else if (antiguedad > 20) {
    return "Moderno";
  } else {
    return "Contemporáneo";
  }
}

function ejecutarEjercicio4() {
  console.log("\n============ EJERCICIO 4: Biblioteca ============");

  console.log("Libros de Borges:", buscarPorAutor("Borges"));
  console.log("\nLibros disponibles:", librosDisponibles());

  console.log("\nClasificación por antigüedad:");
  for (let i = 0; i < libros.length; i++) {
    const l = libros[i];
    console.log(`${l.titulo} (${l.anio}): ${clasificarAntiguedadLibro(l.anio)}`);
  }
}


 //  EJERCICIO 5: Gestión de empleados

const empleados = [
  { nombre: "Pedro", departamento: "Ventas", salario: 900, experiencia: 2 },
  { nombre: "Sofía", departamento: "IT", salario: 1500, experiencia: 6 },
  { nombre: "Diego", departamento: "IT", salario: 1200, experiencia: 3 },
  { nombre: "Elena", departamento: "RRHH", salario: 1000, experiencia: 10 },
];

const calcularSalarioPromedio = (listaEmpleados) => {
  const total = listaEmpleados.reduce((acc, e) => acc + e.salario, 0);
  return total / listaEmpleados.length;
};

const encontrarSalarioMasAlto = (listaEmpleados) =>
  listaEmpleados.reduce((max, e) => (e.salario > max.salario ? e : max));

function clasificarExperiencia(anios) {
  if (anios < 2) {
    return "Junior";
  } else if (anios <= 5) {
    return "Semi-senior";
  } else {
    return "Senior";
  }
}

function ejecutarEjercicio5() {
  console.log("\n============ EJERCICIO 5: Empleados ============");

  console.log(
    "Salario promedio: $" + calcularSalarioPromedio(empleados).toFixed(2)
  );

  const top = encontrarSalarioMasAlto(empleados);
  console.log(`Salario más alto: ${top.nombre} con $${top.salario}`);

  console.log("\nClasificación por experiencia:");
  empleados.forEach((e) => {
    console.log(`${e.nombre}: ${clasificarExperiencia(e.experiencia)}`);
  });
}


//   EJERCICIO 6: Sistema bancario

function CuentaBancaria(titular, saldo, tipoCuenta) {
  this.titular = titular;
  this.saldo = saldo;
  this.tipoCuenta = tipoCuenta;

  this.depositar = function (monto) {
    if (monto <= 0) {
      console.log("El monto a depositar debe ser mayor a 0.");
      return;
    }
    this.saldo += monto;
    console.log(`Depósito de $${monto} realizado. Saldo actual: $${this.saldo}`);
  };

  this.retirar = function (monto) {
    if (monto <= 0) {
      console.log("El monto a retirar debe ser mayor a 0.");
      return;
    }
    if (monto > this.saldo) {
      console.log("Fondos insuficientes.");
      return;
    }
    this.saldo -= monto;
    console.log(`Retiro de $${monto} realizado. Saldo actual: $${this.saldo}`);
  };

  this.consultarSaldo = function () {
    console.log(`Titular: ${this.titular} | Tipo: ${this.tipoCuenta} | Saldo: $${this.saldo}`);
    return this.saldo;
  };
}

function ejecutarEjercicio6() {
  console.log("\n============ EJERCICIO 6: Sistema bancario ============");

  const cuenta1 = new CuentaBancaria("Juan Pérez", 500, "Ahorros");

  cuenta1.consultarSaldo();
  cuenta1.depositar(200);
  cuenta1.retirar(100);
  cuenta1.retirar(10000); 
  cuenta1.consultarSaldo();
}


//   EJERCICIO 7: Sistema meteorológico

const temperaturas = [
  { ciudad: "Guayaquil", temp: 31 },
  { ciudad: "Quito", temp: 15 },
  { ciudad: "Cuenca", temp: 18 },
  { ciudad: "Loja", temp: 12 },
];

const obtenerMaxima = (datos) =>
  datos.reduce((max, d) => (d.temp > max.temp ? d : max));

const obtenerMinima = (datos) =>
  datos.reduce((min, d) => (d.temp < min.temp ? d : min));

const obtenerPromedioTemp = (datos) => {
  const suma = datos.reduce((acc, d) => acc + d.temp, 0);
  return suma / datos.length;
};

function clasificarClima(temp) {
  if (temp >= 30) {
    return "Caluroso";
  } else if (temp >= 18) {
    return "Templado";
  } else {
    return "Frío";
  }
}

function obtenerRecomendacion(clima) {
  let recomendacion;
  switch (clima) {
    case "Caluroso":
      recomendacion = "Usa ropa ligera e hidrátate frecuentemente.";
      break;
    case "Templado":
      recomendacion = "Lleva una chaqueta ligera por si refresca.";
      break;
    case "Frío":
      recomendacion = "Abrígate bien, usa ropa de invierno.";
      break;
    default:
      recomendacion = "Sin recomendación disponible.";
  }
  return recomendacion;
}

function ejecutarEjercicio7() {
  console.log("\n============ EJERCICIO 7: Sistema meteorológico ============");

  const max = obtenerMaxima(temperaturas);
  const min = obtenerMinima(temperaturas);
  const prom = obtenerPromedioTemp(temperaturas);

  console.log(`Máxima: ${max.ciudad} con ${max.temp}°C`);
  console.log(`Mínima: ${min.ciudad} con ${min.temp}°C`);
  console.log(`Promedio: ${prom.toFixed(1)}°C`);

  console.log("\nClasificación y recomendaciones por ciudad:");
  temperaturas.forEach((d) => {
    const clima = clasificarClima(d.temp);
    console.log(`${d.ciudad} (${d.temp}°C) -> ${clima}: ${obtenerRecomendacion(clima)}`);
  });
}


//   EJERCICIO 8: Sistema de reservas de hotel

function Habitacion(numero, tipo, precio, disponible) {
  this.numero = numero;
  this.tipo = tipo;
  this.precio = precio;
  this.disponible = disponible;
}

const habitaciones = [
  new Habitacion(101, "Sencilla", 40, true),
  new Habitacion(102, "Doble", 60, false),
  new Habitacion(103, "Suite", 120, true),
  new Habitacion(104, "Doble", 60, true),
];

const mostrarHabitacionesDisponibles = (listaHabitaciones) =>
  listaHabitaciones.filter((h) => h.disponible);

function reservarHabitacion(numero) {
  const habitacion = habitaciones.find((h) => h.numero === numero);

  if (!habitacion) {
    console.log(`No existe la habitación ${numero}.`);
    return;
  }
  if (!habitacion.disponible) {
    console.log(`La habitación ${numero} no está disponible.`);
    return;
  }
  habitacion.disponible = false;
  console.log(`Habitación ${numero} reservada con éxito.`);
}

function ejecutarEjercicio8() {
  console.log("\n============ EJERCICIO 8: Reservas de hotel ============");

  console.log("Habitaciones disponibles:");
  console.log(mostrarHabitacionesDisponibles(habitaciones));

  reservarHabitacion(103);

  console.log("\nHabitaciones disponibles después de reservar la 103:");
  console.log(mostrarHabitacionesDisponibles(habitaciones));
}

ejecutarEjercicio1();
ejecutarEjercicio2();
ejecutarEjercicio3();
ejecutarEjercicio4();
ejecutarEjercicio5();
ejecutarEjercicio6();
ejecutarEjercicio7();
ejecutarEjercicio8();
