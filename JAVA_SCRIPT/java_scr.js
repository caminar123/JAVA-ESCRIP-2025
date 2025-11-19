/*
let numerosecrpeto=6;
 let numeros=prompt("indica el numero");
 if (numerosecreto==numeros){
    alert("Acertaste el numero secreto");
 } else{
    alert("Fallaste, el numero secreto es ");
 }

//3
let i2= prompt("indica un numero");
let doble=i2*2;
alert("El doble de "+i2+" es "+doble);



//4
let num1=prompt("indica el primer numero");
let num2=prompt("indica el segundo numero");
let num3=prompt("indica el tercer numero"); 

let resultado=(parseInt(num1)+parseInt(num2)+parseInt(num3))/3;
alert("El promedio de "+num1+", "+num2+" y "+num3+" es "+resultado);


//5
let a1=prompt("indica el primer numero");
let a2=prompt("indica el segundo numero");
let mayorresultado=(parseInt(a1)>parseInt(a2))?a1:a2;
alert("El mayor entre "+a1+" y "+a2+" es "+mayorresultado);

//6
let i1=prompt("indica el numero");
let cuadradoresultado=parseInt(i1)*parseInt(i1);
alert("El cuadrado de "+i1+" es "+cuadradoresultado);   


//7
let semana="domingo";
let ingresa=prompt("ingresa un dia de la semana");
if (semana==ingresa ){
      alert("Buen finde de semana ");
}  
else{
      alert("Buena semana ");
}

//8
let num11=prompt("ingresa un numero");
if (num11>0){
      alert("El numero es positivo");

}else if (num11<0){
      alert("El numero es negativo");
}

//9
let puntaje=prompt("ingresa tu puntaje");
if (puntaje>=100 ){
      alert("Felicidades, has ganado");}
else{
      alert("intenta nuevamente para ganar");
}

//10
let numero=0;
 while (numero < 10) {
      if (numero%2==0){
            alert("Los numeros pares son :"+numero);
      }
      numero++;
 }



 //11
let numerosecreto = 6;
let numerousuario = 0;
let intentos = 0;
const maxIntentos = 3;

while (numerousuario !== numerosecreto && intentos < maxIntentos) {
   
    numerousuario = parseInt(prompt("Indica el número (Intento " + (intentos + 1) + " de " + maxIntentos + "):"));

    if (numerousuario === numerosecreto) {
        alert(" ¡Acertaste! El número secreto es " + numerosecreto + " en " + (intentos + 1) + " intento(s).");
        break; 
    } else {
        if (numerousuario > numerosecreto) {
            alert(" El número secreto es menor.");
        } else {
            alert("El número secreto es mayor.");
        }
    }

    intentos++;

    if (intentos === maxIntentos) {
        alert(" Perdiste. El número secreto era " + numerosecreto + ". Intentos usados: " + intentos);
    }
}
//12
let contador = 10;

while (contador >= 0) {
    if (contador === 0) {
        alert("Llegamos a 0");
    } else {
        alert(contador);
    }
    contador--;
 


//13
// formula para generar un numero aleatorio entre 1 y 10

//14
Let numeroMaximo=prompt("Ingresa un numero maximo");
let numeroSecreto=Math.floor( Math.random()*numeroMaximo+1);;
let numeroUsuario=0;
let intentos=1;
let nombre="vez";
while(numeroUsuario!=numeroSecreto){

    console.log(numeroSecreto);
    numeroUsuario=prompt("Ingresa un numero entre 1 y "+numeroMaximo);
    
    if (numeroSecreto==numeroUsuario){
        alert(`Acertaste el numero es:${numeroSecreto} lo realizaste en ${intentos} ${nombre}`);}
        else{
        
        if (numeroUsuario>numeroSecreto){
            alert("El numero es menor");
        }else{
            alert("El numero es mayor");
        }
        intentos=intentos+1;
        nombre="veces";
        if (intentos>3){
            alert("llegaste al numero maximo de intentos");
            break;
        }
        }
        
   
    
    
}}
//practica java script
//1.	Crea un programa que utilice console.log para mostrar un mensaje de bienvenida.
let n= prompt("ingresa tu nombre");
console.log("Bienvenido a, "+n+" a la práctica de JavaScript!");

//2.	Crea una variable llamada "nombre" y asígnale tu nombre. Luego, utiliza console.log para mostrar el mensaje "¡Hola, [tu nombre]!" en la consola del navegador.
let nombre="Beymar Pierre";
console.log("¡Hola, "+nombre+"!");

//3.	Utiliza prompt y haz la siguiente pregunta: ¿Cuál es el lenguaje de programación que más te gusta?. Luego, 
// almacena la respuesta en una variable y muestra la respuesta en la consola del navegador.
let lenguaje=prompt("¿Cuál es el lenguaje de programación que más te gusta?");
console.log("El lenguaje de programación que más me gusta es: "+lenguaje);

//4.	Crea una variable llamada "valor1" y otra llamada "valor2", asignándoles valores 
// numéricos de tu elección. Luego, realiza la suma de estos dos valores y almacena el resultado 
// en una tercera variable llamada "resultado". Utiliza console.log para 
// mostrar el mensaje "La suma de [valor1] y [valor2] es igual a [resultado]." en la consola.
let valor1=5;
let valor2=10;
let resultado=valor1+valor2;
console.log("La suma de "+valor1+" y "+valor2+" es igual a "+resultado);  

//5.	5.	Crea una variable llamada "valor1" y otra llamada "valor2", asignándoles valores numéricos de tu elección. 
// Luego, realiza la resta de estos dos valores y almacena el resultado en una tercera variable llamada "resultado". 
// Utiliza console.log para mostrar el mensaje "La diferencia entre [valor1] y [valor2] es igual a [resultado]." en la consola.
let valor3=15;
let valor4=8;
let resultado1=valor3-valor4;
console.log("La diferencia entre "+valor3+" y "+valor4+" es igual a "+resultado1);


//6.	Pide al usuario que ingrese su edad con prompt. Con base en la edad ingresada, utiliza un if para verificar 
// si la persona es mayor o menorde edad y muestra un mensaje apropiado en la consola.
let edad=prompt("Ingresa tu edad");
if (edad>=18){
      console.log("Eres mayor de edad");
}else{
      console.log("Eres menor de edad");
}

//7.  Crea una variable "nota" y asígnale un valor numérico. Utiliza un if-else para determinar si la nota
//  es mayor o igual a 7 y muestra "Aprobado" o "Reprobado" en la consola.
let nota=6;
if (nota>=7){
      console.log("Aprobado");
}else{
      console.log("Reprobado");
}


//8.	Utiliza Math.random para generar cualquier número aleatorio y muestra ese número en la consola.
let numeroAleatorio=Math.random();
console.log("El numero aleatorio es: "+numeroAleatorio);


//9.	Utiliza Math.random para generar un número entero entre 1 y 10 y muestra ese número en la consola.
let numeroEntero=Math.floor(Math.random()*10+1);
console.log("El numero entero entre 1 y 10 es: "+numeroEntero);


//10.	Utiliza Math.random para generar un número entero entre 1 y 1000 y muestra ese número en la consola.
let numeroEntero1=Math.floor(Math.random()*1000+1);
console.log("El numero entero entre 1 y 1000 es: "+numeroEntero1);



// funcion 
// factorial de un numero
let factorial=function(n){
    if (n===1 || n===0){
        return 1;}
    else{
        return (n*factorial(n-1));}  

    }
    console.log(factorial(5));


    //convertir a numero.
    //Number("123");  //123
   // parseInt("123"); //123
   // parseFloat("3.4"); //3.14

    // convertir a estring
    //String(123); //"123"
    //(123).toString(); //"123"   

     //let numero= parseFloat("25");
     //console.log(typeof numero);
     

     let numero1=Math.pow(2,5);
     console.log(numero1); //8
// index of 
     let texto="me gusta programar en javascript";
     console.log(texto.indexOf("Me")); //10

     let correo=prompt("Ingresa tu correo electronico");
     if (correo.indexOf("@")!=-1){
        alert("Correo invalido");
     } else{
        alert ("Correo valido");
     }
        

// COMO CREAR LISTAS EN JAVASCRIPT
let numero=[1,2,3,4,5];
console.log(numero[4]);

var animales=["loro","vaca","raton",];
console.log(animales);

animales[0]="perro";
console.log(animales);

animales[3]="gato";
console.log(animales);

console.log(animales.length);
console.log(animales[animales.length-1]);
console.log(animales.length=2);


const paises=["bolivia","argentina","brasil"];
console.log(paises[1]);

let numeros=new Array("1","2","3",);
console.log(numero);

let nombre=[];
console.log(nombre);


var animales=["loro","vaca","raton",];
console.log(animales);
animales.push("leon");
console.log(animales);
 animales.unshift("tigre");
console.log(animales);
animales.pop();
console.long(animales);
animales.shift();
console.log(animales);
animales.splice(1,0,"tigre");
console.long(animales);
animales.splice(1,1);
console.long(animales);
 

let numeros=[1,2,3,4];
console.log(numeros);
 for(let i=0;i<numeros.length; i++  ){
 console.long(numeros[i]);   
 }
 

 for(numero of numeros);{
    console.log(numero)
 }
numeros.array.forEach(element => {
    console.log(elemento);
});

 let num1=[1,2,3];
 console.log(num1);
 let num2=[4,5,6,];
 console.log(num2);

 let num3=num1.concat(num2);
 console.log(num3);

 let numc=[10,20,30,];
 console.log(numc.indexOf(30));
let parte =numc.slice(1,3);
console.log(parte);


let animales=["gato","zorro","abeja"]
animales.sort();
console.log(animales);

animales.reverse();
console.log(animales);

animales.join();
console.log(animales.join());

let palabra=Array.from("HOLA");
console.log(palabra);

console.log(Array.isArray(palabra));

let mensaje=[];
mensaje[0]="hola";
mensaje[99]=["mundo"];
if(mensaje.length==100);
console.log("la longitud  de la lista es de 100");

let tablero="2";
// crea una suma.
let num1= 12;
let num2=38;
let suma=num1+num2;
console.log("la suma es de "+suma);


let lista=[];
for(let x=0; x<10;x++){
    lista.push([2**x,2*x**2]);
}
console.table(lista);

//1 suma de los numeros de una lista
 let numero2=[1,2,3];
 let suma=0;
 for(i=0;i<numero2.length; i++){
    suma+=numero2[i];
 }
console.log(suma);

//2.comparacion de  numeros
 let numero21=[1,2,3,4,5];
 let suma1=0;
 let max=numero21[0];
 for(i=0;i<numero21.length; i++){

    if (numero21[i]>max){
        max =numero21[i];
    }

    if (numero21[i] > numero21[i + 1]) {
    console.log(`${numero2[i]} es mayor que ${numero2[i + 1]}`);
  } else if (numero21[i] < numero21[i + 1]) {
    console.log(`${numero21[i]} es menor que ${numero21[i + 1]}`);
  } else {
    console.log(`${numero21[i]} y ${numero21[i + 1]} son iguales`);
  }

    suma1+=numero21[i];

 }
 // 3.filtrar numeros pares.
 let num1=[1,2,3,4];
 let pares=0;

 for(i=0;i<num1.length;i++ ){
    if(num1[i]%2==0){
        pares++;
    }
 }
 console.log("los numeros pares de la lista son: "+pares);

 
// 4.invertir el array
let numerosA = [1, 2, 3, 4, 5];
let invertido =[];
for(i=numerosA.length-1 ; i>=0;i--){
    invertido.push(numerosA[i]);
}
console.log("Original:", numerosA);   
console.log("Invertido:", invertido);



//5. contar numeros especificos
let numeros = [1, 2, 3, 2, 4, 2, 5, 2];
let numeroBuscado = 3;
let contador = 0;

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] === numeroBuscado) {
    contador++;
  }
}

console.log("El número "+numeroBuscado+" Aparece " +contador +" veces");


//6 eliminar duplicados 
let numerosB = [1, 2, 2, 3, 4, 4, 5, 5];
let sinDuplicados = new Set(numerosB);

console.log(sinDuplicados); 


// 7 calcular promedio
let numerosC = [5, 10, 15, 20];
let sumaC = 0;

for (let i = 0; i < numerosC.length; i++) {
  sumaC += numerosC[i];
}

let promedio = sumaC / numerosC.length;

console.log("El promedio es:", promedio); 


//8.combinar arrays
let array1 = ["a", "b", "c"];
let array2 = ["d", "e", "f"];
let array3=[];
for(i=0;maxLength; i++){
    if(i<array1.length){
    array3.push(array1[i]);
    }
    if(i<array2.length){

    }
}
let combinado = array1.concat(array2);

console.log(combinado); 

let array1 = [1, 3, 5];
let array2 = [2, 4, 6];
let combinado = [];

let maxLength = Math.max(array1.length, array2.length);

for (let i = 0; i < maxLength; i++) {
  if (i < array1.length) {
    combinado.push(array1[i]);
  }
  if (i < array2.length) {
    combinado.push(array2[i]);
  }
}

console.log(combinado);

*/

let alerta =document.getElementById("alerta");
alerta.textContent="alerta 8"

let parrafo=document.querySelector("#parrafo1");
parrafo.innertext="ESTE ARCHIVO ES DE JAVA SCRIPT";

let parrafo=document.querySelector("#parrafo1");
parrafo.innerHTML="ARCHIVO DE JAVA SCRIPT <a1 href='#'>enlace</a>";

let parrafo2=document.querySelector("#parrafo2");
parrafo2.remove();

let etiqueta=document.createElement("h1");
console.log(etiqueta);



