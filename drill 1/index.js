


/* Drill de Programación 1. Utiliza este proyecto para desarrollar tu actividad.
Modifica este archivo a tu conveniencia para lograr la solución.
*/

// Ejecuta npm install para instalar los paquetes del proyecto
// Ejecuta node index.js para probar tu aplicación

const prompt = require('prompt-sync')();
//
// get input from the user.
//
        let i =prompt('Ingresa la temperatura a medir:')
        if (isNaN(i)==true){
        while (isNaN(i)==true){
            i =prompt('Reingresa la temperatura a medir:')
        }} 
        
        let f = ((parseFloat(i)*9)/5)+32;
        let k = (parseFloat(i)+273.15) 
document.getElementById("clk").innerHTML = k;
document.getElementById("clf").innerHTML  = f ;