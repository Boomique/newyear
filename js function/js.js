// let baga = 67

// function esepteu(baga)(
//     if(baga > 90){
//         console.log("A")
//     } else if(baga > 70){
//         console.log("B")
//     } else if(baga > 50){
//         console.log("C")
//     } else{
//         console.log("D")
//     }
// )

// let a = 59
// let b = 89
// let c = 78
// let d = 42
// let e = 58

// esepteu(a,b)
// esepteu(b)
// esepteu(c)
// esepteu(d)
// esepteu(e)

// function amandasy (esim, year){
//     let age = 2025 - year;
//     alert("Hello " + esim + ". You are " + age + " years old")
// }
// let aty = promt("What is your name?")
// let year = +prompt("When were you born?")
// amandasy(aty, year)


// function compare(esim1, esim2){
//     if(esim1.lenght > esim2.lenght){
//         console.log(esim1)
//     } else if(esim1.lenght < esim2.lenght){
//         consolelog(esim2)
//     } else{
//         console.log ("ten")
//     }
// }

// let esim1 = prompt("First name:")
// let esim2 = prompt("Second name:")

// compare(esim1, esim2)

// function math(x, y){
//     console.log(x*x);
//     console.log(y*y);
// }

// let num1 = +prompt("First number:")
// let num2 = +prompt("Second number:")
// math(num1, num2)






// function add1(x, y){
//     console.log(x + y)
// }
// const add2 = function(x, y){
//     console.log(x + y)
// }

// let a = 5 
// let b = 10

// add1(a, b)
// add2(a, b)

// function add1(x, y){
//     return x + y
// }

// let a = 5
// let b = 10

// let result = add1(a, b)

// console.log(result)



// function add(x, y){
//     return x + y
// }
// function multiply(x, y){
//     return x * y
// }

// const result = add(multiply(3, 5), 10)
// console.log(result)



// const add = (x, y) => x + y;
// const subtract = (x, y) => x - y;
// const multiply = (x, y) => x * y;
// const divide = (x, y) => x / y;



// let a = +prompt("San zhaz")
// let b = +prompt("San zhaz")
// let sign = prompt("ne isteu kerek")

// if(sign == "+"){
//     console.log(add(a,b))
// }else if(sign == "-"){
//     console.log(subtract(a,b))
// }else if (sign == "/"){
//     console.log(divide(a,b))
// }else if(sign == "*"){
//     console.log(multiply(a,b))
// }else{
//     console.log("zhogal")
// }



// const max =  function(x, y, z){
//     return Math.max(x, y, z)
// }

// let a = +prompt("San engiz")
// let b = +prompt("San engiz")
// let c = +prompt("San engiz")

// console.log(max(a, b, c))




// const max =  function(x, y, z){
//     return Math.max(x, y, z)
// }
// const min =  function(x, y, z){
//     return Math.min(x, y, z)
// }
// const med =  function(x, y, z){
//     return (x + y + z) - Math.min(x, y, z) - Math.max(x, y, z)
// }

// let a = +prompt("San engiz")
// let b = +prompt("San engiz")
// let c = +prompt("San engiz")

// console.log("Maximum = "+ max(a, b, c))
// console.log("Minimum = " + min(a, b, c))
// console.log("Medium = " + med(a, b, c))



// function cmkm(cm) {
//     return cm / 100000;
// }

// let cm = +prompt("Сантиметр енгіз");
// console.log(cm + " см = " + cmkm(cm) + " км");




// let esim = "Madiyar"

// greet3(esim)

// // До, после шақыра аламын
// function greet1(aty){
//     console.log("Hello " + aty)
// }

// // После шақыра аламын
// const greet2 = function(aty){
//     console.log("Hello " + aty)
// }

// // После шақыра аламын
// const greet3 = (aty) => console.log("Hello " + aty);



// function kosu(a, b) {
//     return a + b;
// }

// console.log(kosu(4, 6));

// const findLength = function(text){
//     return text.length;
// }
// console.log("HEllo, world!");

// const findLength = (text) => text.length
// console.log(findLength("Hello World!"))



// const compareScores = function(score1, score2) {
//     if(score1 > score2){
//         return
//     } else{
//         return
//     }
// }

// console.log(compareScores(85, 90))


// const check = function(soz){
//     soz = soz.toLowerCase();
//     if (soz.includes("a") || soz.includes("o")) {
//         return true;
//     } else {
//         return false;
//     }
// }

// let word = prompt("Soz engiz");
// console.log(check(word));



const max = function(massiv){
    let result = 0;
    for(let m of massiv){
        result = Math.max(m, result)
    }
    return result;
}

let array = [45, 12, 14, 3, 89, 125, 42, 155, 102, 56]

console.log(max(array))