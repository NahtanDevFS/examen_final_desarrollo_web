//ejercicio 5
var Alumno = /** @class */ (function () {
    function Alumno(nombre, edad, curso) {
        this.nombre = nombre;
        this.edad = edad;
        this.curso = curso;
    }
    return Alumno;
}());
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
console.log("\nSe ingresaron 10 registros en la lista");
console.log("Tama\u00F1o de la lista: ".concat(Lista.length));
console.log("\nRegistros ordenados por nombre");
Lista.sort(function (alumnoA, alumnoB) {
    return alumnoA.nombre.localeCompare(alumnoB.nombre);
});
Lista.forEach(function (alumno) {
    console.log("Nombre: ".concat(alumno.nombre));
    console.log("Edad: ".concat(alumno.edad));
    console.log("Curso: ".concat(alumno.curso));
});
console.log("\nLista sin el primer y último registro");
Lista.shift(); //quita el primer elemento
Lista.pop(); //quita elemento final
Lista.forEach(function (alumno) {
    console.log(console.log("Nombre: ".concat(alumno.nombre, " Edad: ").concat(alumno.edad, " Curso: ").concat(alumno.curso)));
});
console.log("Tama\u00F1o final de la lista: ".concat(Lista.length));
