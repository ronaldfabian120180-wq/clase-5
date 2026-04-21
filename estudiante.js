//primero creamos la clase 
class Estudiante {

    constructor(nombre, edad, nota){

        this.nombre = nombre
        this.edad = edad 
        this.nota = nota

    }
//definimos las variables protegidas 
    #edad;
    #nombre;
    #nota;

    constructor(nombre, edad, nota) {

        this.setNombre(nombre);
        this.setEdad(edad);
        this.setNota(nota);

    }

//definir los metodos que van a modificar esas variables 
// setters
setNombre (nombre){
    //validar que sea un dato valido 
    //clausula de validacion 

    if (nombre.trim() == "" ) {
       console.log("Debe ingresar un dato valido");
       return; 
    }
    this.#nombre = nombre 
}

setEdad (edad) {
if (edad < 12) {
    console.log("no cumple la edad minima");
    return;
    
}
this.#edad = edad

}

setNota (nota) {
     if (nota < 0 || nota > 100 ) {
        console.log("nota esta fuera de rango");
        return;
     }
this.#nota = nota
}

//getters
getNombre () {
    return this.#nombre;

}
getEdad (){
    return this.#edad
}
getNota (){
    return this.#nota
}
for (let i = 0; i < cantidad; i++) {
    console.log("Estudiante " + (i + 1));
    let nombre = prompt("Digite el nombre: ");
    
}

}

const estudiante1 = new Estudiante("juan", 30, 100);

console.log( "La nota de "  +  estudiante1.getNombre()  +  " es "  +  estudiante1.getNota()  +  " Y su edad es " +  estudiante1.getEdad()  );