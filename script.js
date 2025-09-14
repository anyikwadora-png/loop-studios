// const car ={
//    canmove : true,
//     name: "Rav4" ,
//     model: 2022,
//     color: "black",
//     canbefueled: function() {
//         console.log("Rav4 can be fueled.")
//     }
// }
// console.log(car.canmove)



// const numbers= [1,2,3,4,5,6,7,8,9,10]
// console.log(numbers[5])


// function sayHello(){
// console.log("Hi guys!")
// console.log("Happy coding and have fun...")
// }
// sayHello()

// function getSubtraction(x, y){
//     return x-y
// }

// console.log(getSubtraction(60,30))

// function getmultiplication(a,b,c){
//     return a*b*c
// }

// console.log(getmultiplication(2,5,8))

let hamburger=document.getElementById('logo')
let navcard=document.querySelector('.navcard')

const shownavcard=()=>{
    navcard.classList.add('show')
}

const removenavcard=()=>{
    navcard.classList.remove('show')
}