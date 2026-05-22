// forEach()

// let numbers=[1,2,3];
// let items=numbers.forEach((item)=>{
//     console.log(item)
// })



// let numbers=[1,2,3];
// let items=numbers.forEach((items)=>{
//     console.log(items+10) 
    
// })

// map()

// const number=[2,3,4]
// const result=number.map((num)=>num*2)
// console.log(result)


// const number=[2,3,4]
// const result=number.map((num)=>num+5)
// console.log(result)



// filter ()

// let arr=[1,2,3,4,5,6]
// const result=arr.filter(item=>item%2==0)
// console.log(result)

// let arr=[1,12,3,14,5,6]
// const result=arr.filter(item=>item>10)
// console.log(result)

// let str=['apple', 'banana', 'pear']
// const res=str.filter((item=>item.length>5))
// console.log(res)

// some ()

// let arr=[1,2,3,4,15]
// let result=arr.some((item)=>item>10)
// console.log(result)

// let arr=[1,2,3,4,15]
// let result=arr.some((item)=>item2==0)
// console.log(result)


// every()

// let arr=[1,2,3,4,5]
// let result=arr.every((item)=>item>0)
// console.log(result)

// let arr=[10,2,3,4,99]
// let result=arr.every((item)=>item<100)
// console.log(result)

// find ()


// const arr=[1, 4, 7]
// const result=arr.find(item=>item%2==0)
// console.log(result)


// const arr=[5, 12, 3]
// const result=arr.find(item=>item>10)
// console.log(result)


// reduce ()

// let arr=[1,2,3,4,5]
// const sum=arr.reduce((acc,curr)=>{
//     return acc+curr
// },0)
// console.log(sum)

let arr=[2, 3, 4]
const sum=arr.reduce((acc,curr)=>{
    return acc*curr
},0)
console.log(sum)