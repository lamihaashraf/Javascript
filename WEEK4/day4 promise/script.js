// promise 
// A promise is used to handle asychronous operations (like Api call , timers , data fetching )

// const { response } = require("express")

// const { response } = require("express");

// In JavaScript, a Promise is an object representing the eventual completion (or failure) of an asynchronous operation and its resulting value. It serves as a placeholder for a result that is not yet known but will be available in the future



// 3 states 

// 1.pending=>waiting
// 2.resolve(fulfilled)=>success handled by .then()
// 3.reject=>failed handled by .catch()




// let mypromise = new Promise((resolve,reject)=>{
//     let success=true
//     if(success){
//         resolve("task completed")
//     }else{
//         reject("task failed")
//     }
// })
// mypromise
// .then((result)=>console.log(result))
// .catch((err)=>console.log(err))



// promise chaining  

// let mypromise=new Promise((resolve,reject)=>{
//     resolve(5)
// })
// mypromise
// .then((num)=>{
//     console.log(num) 
//     return num*2
// })
// .then((num)=>{
//     console.log(num) 
//     return num+3
// })

// .then((num)=>console.log(num))
// .catch((err)=>console.log(err.message))




// promise methods

// 1.Promise.all()


// const p1=Promise.resolve(10);
// const p2=Promise.resolve(20);
// const p3=Promise.resolve(30);


// Promise.all([p1,p2,p3])
// .then((result)=>{
//     console.log('Promise result:',result)
// })
// .catch((error)=>{
//     console.log('error:',error.message)
// })




// const p1=Promise.resolve(10);
// const p2=Promise.reject('reject value');
// const p3=Promise.resolve(30);

// Promise.all([p1,p2,p3])
// .then((result)=>{
//     console.log('Promise result:',result)
// })
// .catch((error)=>{
//     console.log('error:',error.message)
// })




// 2.Promise.race()

// let fast=new Promise(resolve=>setTimeout(()=>resolve('fast'),1000));
// let slow=new Promise(resolve=>setTimeout(()=>resolve('slow'),2000));
// Promise.race([fast,slow])
// .then((result)=>{
//     console.log(result)
// })

// let fast=new Promise(resolve=>setTimeout(()=>resolve('fast'),1000));
// let slow=new Promise(resolve=>setTimeout(()=>resolve('slow'),500));
// Promise.race([fast,slow])
// .then((result)=>{
//     console.log(result)
// })





// 3.Promise.any()


// const p1=Promise.resolve(10);
// const p2=Promise.resolve(20);
// const p3=Promise.resolve(30);

// Promise.any([p1,p2,p3])
// .then((result)=>console.log(result))
// .catch((error)=>console.log(error))



// const p1=Promise.reject(10);
// const p2=Promise.reject(20);
// const p3=Promise.reject(30);

// Promise.any([p1,p2,p3])
// .then((result)=>console.log(result))
// .catch((error)=>console.log(error))


// fetch("https://jsonplaceholder.typicode.com/users")
// .then((response)=>response.json())
// .then((result)=>console.log(result))



fetch('https://jsonplaceholder.typicode.com/users')
.then((response)=>response.json())
.then((result)=>console.log(result))
.catch((err)=>console.log(err))