//Ejercicio 1
var Alumno = /** @class */ (function () {
    function Alumno(nombre, edad, curso) {
        this.nombre = nombre;
        this.edad = edad;
        this.curso = curso;
    }
    return Alumno;
}());
var alumno = new Alumno("Jonathan", 21, "Desarrollo web");
console.log(alumno.nombre);
console.log(alumno.edad);
console.log(alumno.curso);
