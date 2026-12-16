// PS C:\Users\hp\OneDrive\Desktop\web> code app.js
// PS C:\Users\hp\OneDrive\Desktop\web> node
// Welcome to Node.js v26.13.1.
// Type ".help" for more information.
// > let name = 'gaurav'
// undefined
// > name
// 'gaurav'
// > name.length
// 6
// > name.toUpperCase
// [Function: toUpperCase]
// > name
// 'gaurav'
// > name.toUpperCase()
// 'GAURAV'
// > name.toLowerCase()
// 'gaurav'
// > let city = "  mumbai   "
// undefined
// > city
// '  mumbai   '
// > city.trim()
// 'mumbai'
// > let subject = 'Javascript'
// undefined
// > subject.slice(3,6)
// 'asc'
// > name.endsWith("rav")
// true
// > subject.endsWith("script")
// true
// > subject.endsWith("SCRIPT")
// false
// > subject = subject.replace("Javascript","hello")
// 'hello'
// > subject
// 'hello'
// > let cities = ['mumbai','pune','banglore','chennai']
// undefined
// > cities
// [ 'mumbai', 'pune', 'banglore', 'chennai' ]
// > cities[1]
// 'pune'
// > cities.length
// 4
// > cities[3]
// 'chennai'
// > cities[cities.length - 1]
// 'chennai'
// > cities[2] = 'Nagpur'
// 'Nagpur'
// > cities[2]
// 'Nagpur'
// > cities.push("nagpur")
// 4
// > cities
// [ 'mumbai', 'pune', 'banglore', 'nagpur' ]
// > cities.pop()
// 'nagpur'
// > cities
// [ 'mumbai', 'pune', 'banglore' ]
// > cities.indexOf("mumbai")
// 0
// > let fruits = ['apple','banana','orange']
// undefined
// > fruits
// [ 'apple', 'banana', 'orange' ]
// > fruits.concat(cities)
// [
//   'apple',   'banana',
//   'orange',  'mumbai',
//   'pune',    'banglore',
//   'chennai'
// ]
// > function greet(){
// | console.log("hello"+name)
// | }
// undefined
// > greet()
// helloGaurav
// > function greet_2(){
// | let name_2 =  'Gaurav'
// | }
// undefined
// > console.log("hello" + name_2)
// Uncaught ReferenceError: name_2 is not defined
// > greet_2()
// > function add(a,b){
// | let num1 = a;
// | let num2 = b;
// | let ans = num1 + num2
// | return ans
// | }
// undefined
// > add(2,3)
// 5
//  let name = 'Gaurav'
//  > if(name = "Gaurav"){
// | let lastname = "Yadav"
// | console.log(lastname)
// | }
// Yadav
// > let age = 20
// undefined
// > if(age>18){
// | console.log("You are eligible for a license")
// | }else{
// | console.log("you are not elgible")
// | }
// You are eligible for a license
// let marks = 80;
//  if(marks>=90){
//     console.log("you have scored A+")
//     }
//     else if(marks>=80){
//         console.log("you have scored A")
//     }
//     else(marks>=70){
//         console.log("fail")
//     }

// let day = 21;
// switch(day){
//     case 1:
//     console.log("Monday")
//     break
//     case 2:
//         console.log("Tuesday")
    
//         case 3:
//             console.log("wednesday")
//             case 4:
//                 console.log("thursday")
//                 case 5:
//                     console.log("friday")
//                     break
//                     case 6:
//                         console.log("saturday")
//                         case 7:
//                             console.log("sunday")
//                             default :
//                             console.log("invalid input")
        
// }

// let user = "Gaurav"
// let pass = 1234

// if(user == "Gaurav" && pass == 1234){
//     console.log("login successfull")
// }
// else{
//     console.log("failed")
// }

// let age = 65
// let is_Student = false

// if(age>=60 || is_Student){
//     console.log("concession granted")

// }
// let i = 0
// for(i=0;i<20;i+=2){
//     console.log(i)

// }

// let i = 10
// for(i=10;i>=0;i--){
//     console.log(i)
// }

// let sum = 0
// for(i=0;i<=10;i++){
//     sum = sum+i
//     console.log(sum)
// }

// let num = 3
// while(num<10){
//     console.log(num)
//     num++
// }

// let i = 0
// for(i=0;i<=10;i++){
//     if(i==5 || i==8){
//         continue
//     }
//     console.log(i)
        
// }

// let x = "abc"
// try{
//     console.log(y)
// }
// catch(error){
//     console.log("undefined value")
// }