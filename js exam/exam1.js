// let weather = prompt("ауа райы температурасын енгз:")

// if (weather >= 31){
//     alert("hot")
// } else if(weather <= 30 && weather >= 1){
//     alert("normal")
// } else if(weather <= 0){
//     alert("cold")
// }



// let point = prompt("Балл санын енгіз (0-100):")

// if(point <= 100 && point >= 90){
//     alert("A")
// } else if(point <= 89 && point >=75){
//     alert("B")
// } else if(point <= 74 && point >= 61){
//     alert("C")
// } else if(point <= 60 && point >= 0){
//     alert("Fail")
// } else{
//     alert("wrong")
// }



// let totalSeconds = prompt("Секунд санын енгізініз:");

// let minutes = Math.floor(totalSeconds / 60);
// let seconds = (totalSeconds % 60);

// alert(minutes + " Минут, " + seconds + " секунд");



let width = prompt("Ені манін енгізініз:");
let height = prompt("Биіктігі манін енгізініз:");

let Audan = width * height;
let perimeter = 2 * (width + height);

alert("Аудан:" + Audan);
alert("Периметр:" + perimeter);
