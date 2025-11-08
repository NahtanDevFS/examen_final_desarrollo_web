//ejercicio 3
var Alumno = /** @class */ (function () {
    function Alumno(nombre, edad, curso) {
        this.nombre = nombre;
        this.edad = edad;
        this.curso = curso;
    }
    return Alumno;
}());
var alumno = new Alumno("Jonathan", 21, "Desarrollo web");
function crearAlumno(nombre, edad, curso) {
    return new Alumno(nombre, edad, curso);
}
console.log("\nCreando 10 nuevos alumnos en una lista separada");
var Lista = [];
var cursos = [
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
var nombres = [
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
for (var i = 0; i < 10; i++) {
    var nombre = nombres[i];
    var edad = 18 + i;
    var curso = cursos[i];
    var Alumno_1 = crearAlumno(nombre, edad, curso);
    Lista.push(Alumno_1);
    console.log("Nombre: ".concat(Alumno_1.nombre));
    console.log("Edad: ".concat(Alumno_1.edad));
    console.log("Curso: ".concat(Alumno_1.curso));
}
console.log("Se ingresaron 10 registros en la lista");
console.log("Tama\u00F1o de la lista: ".concat(Lista.length));
