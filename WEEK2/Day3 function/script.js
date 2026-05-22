// function with parameter and arguement

// const { Activity } = require("react");

// function greet(name,age){
//     console.log(`Hello ${name} age ${age}`)
// }
// greet('Lamiha',30)




// // function add(a,b){
// //    console.log(a+b)
// // }
// // add(10,20)


// // function with default parameter

// function add(a,b=1){
//    console.log(a+b)
// }
// add(10)


// function greet(name ="Guest"){
//     console.log(`Hello  ${name}` );
// }
// greet();
// greet('Lamiha')



// return

// function add(a,b){
//     return a+b
// }
// let result=add(5,10)
// console.log(result)



// function expression:storing a function inside a variable

// const myfunction=function(){
//     console.log('hello world')
// }
// myfunction()


// anonymous function :function without function name

// const myfunction=function(){
//     console.log('hello world')
// }


// let mark=function(mark){
//     if(mark>=40){
//         console.log("pass")
//     }else{
//         console.log('fail')
//     }
// }
// mark(40)



// Arrow function :shorter way to create function

// let myfunction = (a,b)=>a+b
// console.log(myfunction(10,20))

// let square=(a)=>{
//     return a*a
// }
// console.log(square(4))



 // arrow function with parameter

// let hello=()=>" Hello world"
// console.log(hello())



// let greet=(name)=>"Hello"+name
// console.log(greet('Lamiiha'))


// immmediately invoke function(IIF)

// (function(){
//     console.log('Hiii');
// })()

// (()=> console.log('Hiii'))()


// callback function:A callback is a function passed as an argument to another function


// function greet(callback){
//     console.log('hello world' );
//     callback()
// }


// function saybye(){
//     console.log("good bye")
// }

// greet(saybye)


// function greet(callback){
//     console.log("hello")
//     callback()
// }

// greet(function(){
//     console.log("this is callback function")
// })


// setTimeout function

// setTimeout(function(){
//     console.log('second')
// },2000)


// console.log('first')
// setTimeout(function(){
//     console.log('second')
// },2000)
// console.log('third')


// setInterval functionc

// setInterval(function(){
//     console.log('second')
// },2000)


// let count=0
// setInterval(()=>{
//     count++
//     console.log(count)
// },1000);

// let count=0
// let timer=setInterval(()=>{
//    count++;
//    console.log(count)
//    if(count===5){
//     clearInterval(timer)
//     console.log('stop')
//    }
//  },1000);

// function greet(callback){
//   console.log('hello')
//   console.log(callback())

// }
// greet(()=>'saybye')

// importnant

// function greet(fun){
//   console.log('hii');
//   console.log(fun())
// }
// greet(()=>
//   'saybye'

// )



//  Activity

//  for(let i=1;i<=1;i++){
//   console.log(i)
//   for(let j=2;j<=2;j++){
//     console.log(j)
//   }
//   for(let k=3;k<=3;k++){
//     console.log(k)
//   }
// }

// let arrow=(a)=>{
//  return a*a
// }
// console.log(arrow(4))

// let arrow=(name)=>"hello"+name

// console.log(arrow("shama"))


// const name=function(){
//   console.log("shama")
// }
// name()
// setTimeout(function(){
// console.log("appear msg later")

// },2000)

// (
//   function(){
//     console.log("this msg run fastly")
//   }
// )()
// (
// function(){
//   console.log("welcome to js")
// }
// )()
// (
  
//   function(){
//   let secret=42
//     console.log(secret)
//   }
// )()


// function myfunction(callback){
//  console.log(200)
//  callback()

// }

// function good(){
//   console.log("hello")
// }
// myfunction(good)


// function myfunction(callback){
//   console.log("task done")
//   callback()
// }

// setTimeout(function good (){
//  console.log("good job")
// },2000)
// myfunction(good)

// function myfunction(callback){
 
//  callback()
// }
// const anony=function(){
//   console.log("success")
// }
// myfunction(anony)