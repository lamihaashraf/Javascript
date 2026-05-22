// Rest parameter

// function myfun(...arg){
//     console.log(arg)
// }
//  myfun(1,2,3,4,5)


// function myfun(a, ...arg){
//     console.log(arg)
// }
//  myfun(1,2,3,4,5)




// sum all Number using reduce()

// function myfun( ...sum){
//     let result=sum.reduce((acc,curr)=>{
//         return  acc+curr
//     })
// console.log(result)
// }
// myfun(1,2,3,4,5)




// sum all Number using for loop

// function myfun( ...result){
//     let sum=0;
//     for(let i=0;i<=5;i++){
//         sum=sum+i
// }
// return sum
// }
// console.log(myfun(1,2,3,4,5))


// filtering properties in objects 

// const {a,...rest}={a:1,b:2,c:3}
// console.log(a)
// console.log(rest)


// destructuring with rest 

const[first,...rest]=[1,2,3,4,5]
console.log(first)
console.log(rest)

