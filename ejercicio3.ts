//ejercicio 3

class Alumno {
  constructor(
    public nombre: string,
    public edad: number,
    public curso: string
  ) {}
}

const alumno = new Alumno("Jonathan", 21, "Desarrollo web");

function crearAlumno(nombre: string, edad: number, curso: string): Alumno {
  return new Alumno(nombre, edad, curso);
}

console.log("\nCreando 10 nuevos alumnos en una lista separada");

const Lista: Alumno[] = [];
const cursos = [
  "Programación I",
  "Programación II",
  "Programación III",
  "Física",
  "Cálculo I",
  "Cálculo II",
  "Sistemas Operativos I",
  "Desarrollo web",
  "Redes de computadoras I",
  "Redes de computadoras II",
];

const nombres = [
  "Juan",
  "María",
  "Pedro",
  "Ana",
  "Luis",
  "Sofía",
  "Carlos",
  "Laura",
  "Diego",
  "Valentina",
];

for (let i = 0; i < 10; i++) {
  const nombre = nombres[i];
  const edad = 18 + i;
  const curso = cursos[i];
  const Alumno = crearAlumno(nombre, edad, curso);
  Lista.push(Alumno);

  console.log(`Nombre: ${Alumno.nombre}`);
  console.log(`Edad: ${Alumno.edad}`);
  console.log(`Curso: ${Alumno.curso}`);
}

console.log("Se ingresaron 10 registros en la lista");
console.log(`Tamaño de la lista: ${Lista.length}`);
