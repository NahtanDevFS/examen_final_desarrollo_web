//Ejercicio 2

class Alumno {
  constructor(
    public nombre: string,
    public edad: number,
    public curso: string
  ) {}
}

const alumno = new Alumno("Jonathan", 21, "Desarrollo web");

console.log(alumno.nombre);
console.log(alumno.edad);
console.log(alumno.curso);

console.log("\n");

function crearAlumno(nombre: string, edad: number, curso: string): Alumno {
  return new Alumno(nombre, edad, curso);
}

const alumno2 = crearAlumno("Juan", 25, "Bases de datos");
console.log("Alumno creado:", alumno2.nombre);

console.log("\n");

const listaDeAlumnos: Alumno[] = [alumno, alumno2];

function obtenerAlumno(
  nombreABuscar: string,
  lista: Alumno[]
): Alumno | undefined {
  return lista.find((alumno) => alumno.nombre === nombreABuscar);
}

const alumnoEncontrado = obtenerAlumno("Juan", listaDeAlumnos);

if (alumnoEncontrado) {
  console.log("Alumno encontrado:", alumnoEncontrado.curso);
} else {
  console.log("Alumno no encontrado.");
}
