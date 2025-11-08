//Ejercicio 2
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
console.log("\n");
function crearAlumno(nombre, edad, curso) {
    return new Alumno(nombre, edad, curso);
}
var alumno2 = crearAlumno("Juan", 25, "Bases de datos");
console.log("Alumno creado:", alumno2.nombre);
console.log("\n");
var listaDeAlumnos = [alumno, alumno2];
function obtenerAlumno(nombreABuscar, lista) {
    return lista.find(function (alumno) { return alumno.nombre === nombreABuscar; });
}
var alumnoEncontrado = obtenerAlumno("Juan", listaDeAlumnos);
if (alumnoEncontrado) {
    console.log("Alumno encontrado:", alumnoEncontrado.curso);
}
else {
    console.log("Alumno no encontrado.");
}
