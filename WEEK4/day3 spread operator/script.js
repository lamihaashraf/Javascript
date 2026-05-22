// spread operator

// const num=[10,30,40]
// console.log(...num)


// const str='hello'
// const arr=[...str]
// console.log(arr)



// usecases

// 1.merging arrays

// const num1=[30,40,20]
// const num2=[100,400,400]
// const mergarray=[...num1,...num2]
// console.log(mergarray)



// 2.cloning arrrays

// const original=[30,40,20]
// const copyarray=[...original]
// console.log(copyarray)




// 3.combining objects 

// const obj1={a:1,b:2}
// const obj2={c:3,d:4}
// const combined={...obj1,...obj2}
// console.log(combined)




// 4.passing array as an arguement

// function add(a,b,c){
//     return a+b+c
// }
// let num=[10,20,5]
// console.log(add(...num))




// 5.add new Element

// const num=[30,40,20]
// const newarray=[...num,600,700,200]
// console.log(newarray)





// 6.add new Element with object


// const obj={
//     name:'lami',
//     age:23
// }
// const newobj={...obj,'city':'mkd'}
// console.log(newobj)




// 7.updating existing property()

// const user={
//     name:'lami',
//     age:23
// }
// const updateuserage={...user,age:20}
// console.log(updateuserage)


const str='hello'
const arr=[...str]
console.log(arr)