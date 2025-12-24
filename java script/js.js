

// for(let i = 0; 1 < 100; i++){
//     console.log(i + "Yeldos")
// }


// тек 10га болинетын сандар шыгару
// for(let i = 0; i <1000; i++){
//     if(1 % 10 == 0){
//         console.log(i)
//     }
// }




// for(let i = 1; i <= 150; i++){
//     if(i % 3 == 0 && i % 6 ){
//         console.log(i + " - Болинеды")
//     }else{
//         console.log(i)
//     }
// }



// let start = prompt("bastalatyn sandy zhas:")
// let end = prompt("ayaktalatyn sandy zhas:")

// if(start > end){
//     for(){

//     }
// }



// 50 => -50
// let i = 50
// while(i >= - 50){

//     console.log(i)
//     i--;
// }



// for(let i = 1; i <= 10; i++){
//     console.log(i)
// }

// let i = 1
// while(i <= 10){
//     console.log(i)
//    i++ 
// }

// while(true){
//     let aty = prompt("Адам атын жаз:")
//     if(aty == "Yeldos"){
//         break;
//     }else{
//         continue;
//     }
// }

// let esim = prompt("Write name:")// Yeldos

// console.log(esim)


// 50 => -50
// let i = 50
// while(i >= - 50){

//     console.log(i)
//     i--;
// }

// 30 - 150 
// 5//

// let i = 30;

// while(i <= 150){
//     if(i % 5 == 0){
//         i++;
//         continue;
//     }else{
//         console.log(i)
//     } 
//     i++;
// }


// let i = 1
// while (i <= 10){
//     console.log(i * 1);  1, 4, 9, 16, 25
//     i++;
// }


// while (true){
//     let esim = prompt("write name:")
//     if(esim == "Asix"){
//         break;
//     }
// }


// let i = 1
// let result = 0
// while(i <=  5){
//     result += 1
//     i++
// }
// console.log(result);


// let i = 5
// let result = 0
// while(i <=  20){
//     result += 1
//     i++
// }
// console.log(result);


// let total = 0 
// while(true){
//     let num = + prompt("San zhaz:")
//     if(num == 0){
//         if(num == 0){
//             break;
//         }else{
//             total +- num;
//         }
//     }
// }
// console.log("Total =" + total)


// while(true){
//     let food = prompt("1. Manty - 2000tg \n2. Plov - 2500tg \n3. Quyrdak - 3000tg. \n4. Mix krevetok - 8000tg \n5. Text 'Order' when you are ready")
//     if(food == 1){
//         total += 2000
//     }else if(food == 2){
//         total += 2500
//     }else if(food == 3){
//         total += 3000
//     }else if(food == 4){
//         total += 8000
//     }else if(food == "Order"){
//         break;
//     }
// }
// alert("Total = " + total + "tg")





// while(true){
//     let food = prompt("1. Manty - 2000tg \n2. Plov - 2500tg \n3. Quyrdak - 3000tg. \n4. Mix krevetok - 8000tg \n5. Text 'Order' when you are ready")
//     if(food == 1){
//         total += 2000
//         mantyCount++;
//     }else if(food == 2){
//         total += 2500
//         plovCount++
//     }else if(food == 3){
//         total += 3000
//         qrkCount++;
//     }else if(food == 4){
//         total += 8000
//         mkCount++
//     }else if(food == "Order"){
//         break;
//     }
// }
// total = total * 1.1
// alert("Manty - " + mantyCount + "шт" + "\nPLov - " + plovCount + "шт" + "\nQuyrdak - " + qrkCount + "шт" + "\nMix krevetok - " + mkCount + "шт" + "\nTotal = " + total + "tg" + "\nYou were serviced by Asik")


// let aty = "Zhanarys"

// aty = aty.toLowerCase()// zhanarys

// aty = aty.toUpperCase()// ZHANARYS

// let hello = "Hello World!"
// let symbol = hello.charAt(2) // осы индексте тұрған сөзді шығарып береді
// let part = hello.includes("Hello") // Осы сөз барма жоқпа тексереді
// let slice = hello.slice(0, 5) // [басталады, дейін)
// let slice2 = hello.slice(6,12) 

// console.log(slice2)



// let surname = prompt("Тегынды жаз")

// if(surname.includes("улы")){
//     alert(true)
// } else{
//     alert(false)
// }





// let fruits = ["banana", "apple", "orange", "pineapple", "grape"]

// fruits.push("watermelon") // Соңына біреу қосады
// fruits.pop(); Соңынан біреу алып тастайды

// console.log(fruits)


// let kairat = ["Anarbekov", "Kalmurza", "Satpaev", "Tapalov"]

// kairat.pop();
// kairat.push("Marcelo")
// kairat.shift()// басынан біреуін алып тастайды
// kairat.unshift("Buffon") // Басына біреу қосады

// console.log(kairat)




// let cars = []
// while(true){
//     let car = prompt("Машина брендiн жаз:")
//     if(car == 0){
//         break;
//     }else{
//         cars.push(car)
//     }
// }
// console.log(cars)


// let students = ["Asik", "Ademi", "Adil", "Abylai","Madyar", "Zhanarys", "MIRAS" ]

// console.log(students.includes("miras"))

// let movie = []

// while(true){
//     let movie = prompt("Фильм атын жаз:")
//     if(movie == 0){
//         break
//     }else{
        
//     }
// }











// let pays = [250, 500, 700, 500, 20000, 50000, 25000, 1000, 80000]

// let total = 0;

// for(let i = 0; i <= pays.length-1; i++){
//     total +- pays[i] 
// }

// console.log(total + " T")



// let esimder = ["Zhanarys", "Asyl", "Abdurakhman", "Abylai", "Ademi", "Adil", "Madiyar", "Kairat", "Yeldos", "Miras"]

// let long = 0
// let short = 0

// for(let = 0; i <= esimder.length-1; i++){
//     if(esimder[i].length >= 7){
//         long++
//     } else{
//         short++
//     }
// }

// console.log("Қысқа есім " + short)
// console.log("Ұзын есім " + long)




// let long = 0
// let normal = 0
// let short = 0

// let height = [185, 165, 170, 191, 188, 169, 171, 177, 175, 189]

// for(let i = 0; i < height.length-1; i++){
//     if(height[i] > 180){
//         long++
//     } else if(height[i] > 170){
//         normal++
//     } else{
//         short++
//     } 
// }

// console.log("long" + long)
// console.log("normal " + normal)
// console.log("short" + short)





// let letter ["A", "B", "C", "D", "E", "F"]

// console.log(letter.slice(2, 5))


// let artist = ["Sadr", "Smith", "Murat", "KN", "TTT", "Ernar"]

// // artist.splice(3, 0, "Dimash", "Miras")

// artist.splice(1, 3, "Meyrambek")//

// console.log(artist)


// let animals = ["tiger", "lion", "monkey", "elephant", "turtle", "Asix"]

// for(let asik of animals){
//     console.log(asik)
// }





// //                0       1        2        3           4          5
// let animals = ["tiger", "lion", "monkey", "elephant", "turtle", "panda"]

// for(let a of animals){
//     console.log(a)
// }

// console.log(animals)
// if(animals.includes("monkey")){
//     let index = animals.indexOf("monkey") //2
//     animals.splice(2, 1, "monkey")
// }

// console.log(animals)





//                0       1        2        3           4          5
// let animals = ["tiger", "lion", "monkey", "elephant", "turtle", "panda"]

// for(let a of animals){
//     console.log(a)
// }
// console.log("")
// animals.forEach(function (animal){
//     console.log(animal)
// })

// console.log(animals)
// if(animals.includes("monkey")){
//     let index = animals.indexOf("monkey") //2
//     animals.splice(2, 1, "monkey")
// }

// console.log(animals)




// let numbers = [3, 3, 4, 5, 56, 45, 67, , 65, 78, 100]

// let oddnumber = []

// for(let s of numbers){
//     if(s % 2 != 0){
//         oddnumber.push(s)
//     }
// }
// console.log(oddnumber)



// let username = ["madik", "asik", "kairosh", "miras"]
// let password = ["madik2010", "asik2009", "kn2011", "iloveb"]

// let current_username = prompt("username zhaz!")// madik
// let current_password = prompt("Parol zhaz") // madik2010


// if(username.includes(current_username)){
//     let index = username.indexOf(current_username)
//     if(password[index] == current_password){
//         alert("you succesfully joined")
//     }else{
//         alert("password is incorrect")
//     }
// }else{
//     alert("such username doesn't exists")
// }







// let arr = [12, 5, 7, 8, 10, 3, 14];

// let zhup = []

// for(let s of arr){
//     if(s % 2 == 0){
//         zhup.push(s)
//     }
// }

// console.log(zhup)




// let min = Number.MAX_SAFE_INTEGER;
// let prices = [2300, 999, 1200, 4000, 1500];
// for(let element of prices){
//     min = Math.min(min, element);
// }
// console.log(min)


// let letters = ["a", "b", "c", "d"];
// let result = []
// for(let l of letters){
//     result.unshift(l)
// }
// console.log(result)




// let nums = [-4, 10, 0, -1, 3, 7];


// let result = nums.filter(n => n >= 0);

// console.log(result);



// let words = ["apple", "cat", "banana", "tea", "phone"];
// let long = 0
// let short = 0

// for(let i = 0; i <= words.length-1; i++){
//     if(words[i].length >=4){
//         long++;
//     }else{
//         short++;
//     }
// }
// console.log("short word " + short)
// console.log("long word " + long)



// let letters = ["a", "b", "a", "c", "a", "b"];

// for(let l of letters){
//     if(l == "a"){
//         countA++
//     }else if(l == "b"){
//         countb++
//     }else(l == "c"){
//         countc++
//     }
// }