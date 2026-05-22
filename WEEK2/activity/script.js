
//     // even numbers 
// for(i=2;i<=20;i+=2){
//     console.log(i)
// }

// // odd numbers
// for(i=1;i<=15;i+=2){
//      console.log(i)
// }

// // reverse
// for(j=10;j>=1;j--){
//      console.log(j)
// }

// multiplication






// sum 
// let sum=0
// for(let s=1;s<=100;s++){
//     sum=sum+s
    
// }console.log(sum)

// largest number
let arr=[11,3,5,9,12,20,2]
let largest=arr[0]
for(let value of arr){
   if( largest<value){
      largest=value;
   }
}console.log(largest)



// array 

// let array=[1,2,3,4,5]
// let total=0;
// for(let item of array){
//     total=total+item;
    
// }console.log(total)


// largest and smallest

// let arr=[10,80,20,50]
// for(let item in arr){
//     console.log(item)
// }


// pattern

// for(let j=1;j<=1;j++){
//     console.log("*")
//     for(j=1;j<=1;j++){
//         console.log("**")
//     }
//     for(j=1;j<=1;j++){
//         console.log("***")
//     }
//     for(j=1;j<=1;j++){
//         console.log("****")
//     }
    
// }


// template literals

let age=60;
// console.log('my age is',age)
// console.log('my age is',+age)
console.log(`my age is ${age}`)



let name='Lamiha'
let agee=20
let city='calicut'

console.log(`my name:${name}
 my age:  $(age)
 my city:$(city)`)


