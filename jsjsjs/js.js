// const student = {
//     esim: "Abylai",
//     age: 19,
//     height: 184,
//     address: "Almaty",
//     nationality: "kazakh"
// }

// console.log(student.esim)
// console.log(student.address)



// const boxer = {
//     esim: "Genadiy Golovkin",
//     nickname: "GGG",
//     born: "Karagandy",
//     win: 42,
//     draw: 1,
//     lose: 2,
//     ko: 37
// }
// boxer.win++;
// boxer.ko++;
// boxer.age = 43;
// console.log(boxer)




// const product = {
//     aty: "Cobalt",
//     price: 6000000,
//     discount: function(percent){
//         return this.price * (100 - percent) / 100;

//     }
// }

// console.log(product.aty)
// console.log(product.discount(10) + " tg")



// const player = {
//     aty: "Cristiano Ronaldo",
//     current_team: "Al Nasr",
//     ex_team: ["Sporting", "Man U", "Real Madrid", "Juventus"],
//     national_team: "Portugal",
//     goal: 954,
//     position: "Forward",
//     info: function (){
//         return `${this.aty} scored ${this.goal} goals`
//     }
// }

// console.log(player.info())
// console.log(player.ex_teams[0])



// const books_list = {
//     aty: "asyl",
//     books: ["tonel v leto", "3 dnya happiness", "Izgoi"],
//     addBooks: function(newBook){
//         this.books.push(newBook)
//     }
// }
// console.log(books_list)
// books_list.addBooks("Alhimik")
// console.log(books_list)







// let students = [
//     {
//         esim: "Zhanarys",
//         age: 14,
//         address: "Almaty",
//     },
//     {
//         esim: "Ademi",
//         age: 17,
//         address: "Astana",
//     },
//     {
//         esim: "Asyl",
//         age: 20,
//         address: "Samarqand",
//     },
// ]

// console.log(students[2].address)
// console.log(students[0])








// let students = [
//     {
//         esim: "Zhanarys",
//         age: 14,
//         address: "Almaty",
//         hobbies: ["Reading a book", "Playing Brawl Stars", "Watching anime"]
//     },
//     {
//         esim: "Ademi",
//         age: 17,
//         address: "Astana",
//         hobbies: ["Reading a book", "Watching dorama", "Travelling"]
//     },
//     {
//         esim: "Asyl",
//         age: 20,
//         address: "Samarqand",
//         hobbies: ["Reading a Novel", "Driving a car", "To meet someone"]
//     }
// ]
// let result = (students.age > 18)

// console.log(students[1].hobbies)
// console.log(students[0].hobbies[0])
// console.log(result)





// let movies = [
//     {
//     aty: "spider man",
//     date_released: 2002,
//     character: ["Peter Parker", "Mary Jane Watson", "Green Goblin", "Harry Osborn"],
//     genre: "fantasy",
//     },
//     {
//     aty: "fight club",
//     date_released: 1999,
//     character: ["(Tyler Durden", "Narrator", "Marla Singer"],
//     genre: "Discription",
//     },
//     {
//     aty: "avengers infinity war",
//     date_released: 2018,
//     character: ["(Captain America", "Hulk", "Thor"],
//     genre: "fantasy",
//     },
// ]
// let result = movies.filter(movie => movie.date_released < 2000)
// // let result = (movies.date_released < 2000)
// console.log(result)
 














// const car = {
//     brand: "toyota camry 70",
//     year: 2021,
//     price: 15000000
// }

// const {brand, year, price} = car;

// // console.log(car.brand)
// // console.log(brand)

// let languages = ["English", "kazakh", "turkish"]

// const[a, b, c] = languages

// console.log(a)



// let club2 = {
//     budget: 20000000,
//     line_up: 30,
//     stadion: "Central Stadium"
// }
// let club = {
//     nam: "Kairat",
//     city: "Almaty",
//     ...club2,
//     coach: "Rafael Urazbahtin",
//     rating: 1,
// }
// console.log(club)

// let arr2 = ["E", "f", "g"]
// let arr1 = [...arr2, "A", "B", "C", "D"]
// console.log(arr1)



// let laptop = {
//     name: "Acer",
//     price: 450000,
//     date: 2023
// }

// const {name, price, date} = laptop;

// console.log(name)
// console.log(price)
// console.log(date)



let favouriteMovie = {
    aty:"",
    year: 2100,
     genre: '', 
    main_Character: '',
    rating: 10,
}
let nazv = prompt ("Суйікті фильмінді жаз:")
let zhyl = prompt ("Кай жылы шыкты: ") 
let zhanr = prompt ("zhanr kandai:")
let mainC = prompt ("glavuyi personag: ") 
let rat = prompt ("rating:")

favouriteMovie.aty = nazv;
favouriteMovie.year =Number(year);
favouriteMovie.genre = genre;
favouriteMovie.main_Character = main_Character;
favouriteMovie.rating = rating;
console.log(favouriteMovie)