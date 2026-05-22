

// let fruits=['apple','banana','mango'];
// console.log(fruits.length)


// toString

// console.log( typeof fruits)
// console.log(fruits.toString());
// console.log(typeof fruits.toString());

// at()
// console.log(fruits.at(2))
// console.log(fruits.at(-3))


// join()
// console.log(fruits.join('+'))
// console.log(fruits.join('*'))


// pop()
// let fruit=['apple','banana','mango'];
// let remove=fruit.pop()
// console.log(fruit)
// console.log(remove)


// Push()
// let fruits=['apple','banana','mango'];
// fruits.push('kiwi','orange','pappaya')
// console.log(fruits)


// shift()
// let fruits=['apple','banana','mango'];
// fruits.shift()
// console.log(fruits);



// unshift()
// let fruits=['apple','banana','mango'];
// fruits.unshift()
// console.log(fruits);

// delete 
// let fruits=['apple','banana','mango'];
// delete fruits[1];
// console.log(fruits)

// let arr=['a','b']
// arr[50]='c'
// console.log(arr)


// Concat()
// let a=['apple','banana']
// let b=['mango','grapes']
// let result=a.concat(b);
// console.log(result)


// nested array 
// let arr=[1,2[3,5],[5]]

// flat()
// let arr=[1,[2,[3]]];
// console.log(arr.flat());
// console.log(arr.flat(2));

// slice(start-index,end-length)
// let arr=['a','b','c','d']
// console.log(arr.slice(1,3))

//splice()
// let arr=['a','b','c','d','fazilloveshama😘❤️']
//remove
// arr.splice(1,2)
// console.log(arr)
//add
// arr.splice(1,1,'x','y')
// console.log(arr)

//ascending order
// let num=[2,5,7,1]
// console.log(num.sort())

//ascending order
// let num=[2,5,7,1,3,4,6]
// console.log(num.sort((a,b)=>a-b))

//descending order
// let num=[2,5,7,1,3,4,6]
// console.log(num.sort((a,b)=>b-a))

// let num=['a','d','e','b','c']
// console.log(num.sort())


//array iteration method

//map=to add 2=new array return with same length,transform array values

// const number=[2,3,4]
// const result=number.map((num)=>num+2)
// console.log(result)



//to add 5
// const num=[5,10,15]
// const results=num.map((num)=>num*5)
// console.log(results)

//greater than or equalto
// const no=[5,10,15]
// const res=no.map((num)=>num<=5)
// console.log(res)


// const add =[5,10,15]
// const addre=add.map((add)=>add+5)
// console.log(addre)



// const numbers = [2 , 3, 4 ]
// const result = numbers.map((num , index)=> {
//     // console.log(num)
//     console.log(numbers[index])
// })  
// console.log(result)




// const marks=[25,30,35]
// const marksres=marks.map((m)=>{
//       if(m>25){
//         return "pass"
//     }
//     else{
//       return  "fail"
//     }
// })
// console.log(marksres)




// filter()


// items>3
// let arr=[1,2,3,4,5,6]
// const result=arr.filter(item=>item>3)
// console.log(result)




// even numbers 
// let number=[1,2,3,4,5,6,7]
// const even=number.filter((item) => item%2==0)
// console.log(even)



// let word=['cat','elephant','dog','tiger']
// const result=word.filter(item =>item.length>3)
// console.log(result)




// const user=[
//         {id:1,name:'lami'},
//         {id:2,name:'jsl'},
//         {id:3,name:'shama'},
//         {id:4,name:'nisha'},
//         {id:5,name:'abc'}

//     ]
// let result=user.filter(item=>item.id !==2)
// console.log(result)


// find()

// const arr=[1,2,3,4,5]
// const result=arr.find(item=>item>3)
// console.log(result)

// const arr=[1,2,3,4,5]
// const result=arr.find(item=>item<5)
// console.log(result)


// reduce

// sum of numbers 

// let arr=[1,2,3,4,5]
// const sum=arr.reduce((acc,curr)=>{
//     return acc+curr
// },0)
// console.log(sum)

// let arr=[1,2,3,4,5]
// const sum=arr.reduce((acc,curr)=>{
//       return acc+curr
// },10)
// console.log(sum)


// ForEach method 

// let fruits=['apple','banana','mango'];
// let items=fruits.forEach((item)=>{
//     console.log(item)
// })


// some

// let arr=[1,2,3,4,5]
// let result=arr.some((item)=>item>3)
// console.log(result)

// let arr=[1,2,3,4,5]
// let result=arr.some((item)=>item>7)
// console.log(result)

// every

// let arr=[1,2,3,4,5]
// let result=arr.every((item)=>item>0)
// console.log(result)

