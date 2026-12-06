// ==========================================================================
// script_original.js - Código original de respaldo para la Clase de JavaScript
// Completamente comentado línea por línea en español.
// ==========================================================================

/* ==========================================================================
   1. VARIABLES
   ========================================================================== */

// Declaramos una variable de tipo string (cadena) llamada 'nombre' y le asignamos "Dario Osorio".
let nombre = "Dario Osorio"

// Declaramos una variable de tipo number (número) llamada 'edad' y le asignamos 30.
let edad = 30

// Imprimimos el valor de la variable 'nombre' en la consola del navegador.
console.log(nombre)

// Imprimimos el valor de la variable 'edad' en la consola del navegador.
console.log(edad)


/* ==========================================================================
   2. ALERT (Mensaje Emergente)
   ========================================================================== */

// Muestra una ventana de alerta emergente en el navegador con el mensaje "Hola JavaScript".
alert("Hola JavaScript")


/* ==========================================================================
   3. PROMPT (Entrada de Datos)
   ========================================================================== */

// Abre un cuadro de diálogo que pide datos al usuario y guarda el texto ingresado en la variable 'usuario'.
let usuario = prompt("¿Cuál es tu nombre?")

// Imprime en la consola el nombre ingresado por el usuario.
console.log(usuario)


/* ==========================================================================
   4. CONFIRM (Confirmación Booleana)
   ========================================================================== */

// Abre una ventana con opciones de Aceptar (true) o Cancelar (false) y guarda el resultado en 'aprender'.
let aprender = confirm("¿Quieres aprender JavaScript?")

// Imprime en la consola el valor booleano resultante (true o false).
console.log(aprender)


/* ==========================================================================
   5. OPERADORES (Cálculos Matemáticos Básicos)
   ========================================================================== */

// Declaramos una variable numérica 'numero1' y le asignamos el valor 10.
let numero1 = 10
// Declaramos otra variable numérica 'numero2' y le asignamos el valor 5.
let numero2 = 5

// Realiza una suma entre numero1 y numero2, y guarda el resultado en la variable 'suma'.
let suma = numero1 + numero2

// Imprime en la consola el resultado de la suma (15).
console.log(suma)

// Realiza una resta (numero1 menos numero2) y guarda el resultado en la variable 'resta'.
let resta = numero1 - numero2

// Imprime en la consola el resultado de la resta (5).
console.log(resta)

// Realiza una multiplicación entre numero1 y numero2, y guarda el resultado en 'multiplicacion'.
let multiplicacion = numero1 * numero2

// Imprime en la consola el resultado de la multiplicación (50).
console.log(multiplicacion)

// Divide numero1 por numero2 y guarda el resultado en la variable 'division'.
let division = numero1 / numero2

// Imprime en la consola el resultado de la división (2).
console.log(division)


/* ==========================================================================
   6. CONDICIONALES (IF / ELSE)
   ========================================================================== */

// Abre un prompt pidiendo la edad al usuario y la guarda en la variable 'edadUsuario'.
let edadUsuario = prompt("Ingresa tu edad")

// Compara si la edad ingresada es mayor o igual a 18.
if (edadUsuario >= 18) {

    // Si la condición es verdadera, muestra una alerta indicando que es mayor de edad.
    alert("Eres mayor de edad")

} else {

    // Si la condición es falsa, muestra una alerta indicando que es menor de edad.
    alert("Eres menor de edad")

}


/* ==========================================================================
   7. ARRAYS (Arreglos o Listas de Datos)
   ========================================================================== */

// Declaramos un array llamado 'frutas' que contiene tres cadenas de texto.
let frutas = ["manzana", "pera", "uva"]

// Imprime el array completo en la consola del navegador.
console.log(frutas)

// Imprime en la consola el elemento en el índice 0 del array (en este caso, "manzana").
console.log(frutas[0])

// Imprime en la consola la cantidad total de elementos dentro del array (3) usando la propiedad length.
console.log(frutas.length)


/* ==========================================================================
   8. PUSH (Insertar elemento al final)
   ========================================================================== */

// El método .push() agrega la cadena "sandia" al final del array 'frutas'.
frutas.push("sandia")

// Imprime el array modificado en la consola (ahora contiene 4 elementos).
console.log(frutas)


/* ==========================================================================
   9. POP (Eliminar el último elemento)
   ========================================================================== */

// El método .pop() elimina el último elemento del array 'frutas' (en este caso, "sandia").
frutas.pop()

// Imprime el array nuevamente para verificar que volvió a tener 3 elementos.
console.log(frutas)


/* ==========================================================================
   10. FOR (Bucle o Ciclo Repetitivo)
   ========================================================================== */

// Ciclo que se ejecuta mientras 'i' (iniciado en 0) sea menor que el tamaño del array 'frutas'.
for (let i = 0; i < frutas.length; i++) {

    // Imprime en la consola el elemento del array correspondiente al índice actual 'i'.
    console.log(frutas[i])

}


/* ==========================================================================
   11. FUNCIÓN SIMPLE
   ========================================================================== */

// Declaramos una función llamada 'saludar' que recibe un parámetro llamado 'nombrePersona'.
function saludar(nombrePersona) {

    // Muestra una ventana de alerta concatenando la palabra "Hola " con el parámetro recibido.
    alert("Hola " + nombrePersona)

}


/* ==========================================================================
   12. LLAMADO A LA FUNCIÓN
   ========================================================================== */

// Ejecuta la función 'saludar' enviando como argumento el valor de la variable 'usuario'.
saludar(usuario)
