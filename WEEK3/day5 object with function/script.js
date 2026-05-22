// a function inside an object usually called method 

// 1.Basic
// const user={
//     name:'joys',
//     city:'calicut',
//     greet:function(){
//         console.log("hello,gd mrng")
//     }
// }
// user.greet()


// 2.shorthand method 
// const user={
//     name:'joys',
//     city:'calicut',
//     greet(){
//         console.log("hello");
//     }
// }
// user.greet()


// 3.arrow function

// const user={
//     name:'joys',
//     city:'calicut',
//     greet:()=>{
//         console.log('hello');
//     }
// }
// user.greet()

// 4.function defined outside and assigned

// function greet(){
//     console.log('hello,outside function')
// }
// const user={
//     name:'joys',
//    fun:greet,
// }
// user.fun()



// reverse 

// const str='hello'
// const result=str.split('').reverse().join('')
// console.log(result)

// let reversestr=''
// for(let i=str.length-1;i>=0;i--){
//     reversestr+=str[i]
// }
// console.log(reversestr)


// pallindrome


const str='malayalam'
function pallindrome(str){
    const result=str.split('').reverse().join('')
    return str===result
}
console.log(pallindrome(str))