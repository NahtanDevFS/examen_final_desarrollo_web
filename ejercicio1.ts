//Ejercicio 1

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
