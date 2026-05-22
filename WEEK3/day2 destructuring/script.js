// Array destructuring
// without destructiring


// const numbers=[10,20,30];
// let first=numbers[0]
// let second=numbers[1]
// let third=numbers[2]
// // console.log(first)
// console.log(third)


// with destructiring

// const numbers=[10,20,30];
// const [first,second,third]=numbers;
// console.log(first);
// console.log(second);

// skip 

// const numbers=[10,20,30];
// const [first,,third]=numbers;
// console.log(first);
// console.log(second);

// default value 

// const numbers=[10,20,30];
// const [a,b,c,d=0]=numbers;
// console.log(a);


// object destructuring

// const person={ name:'Lami',age:20};
// const{name,age}=person;
// console.log(name,age)

// Nested destructuring

// const employee={
//     name:'Lami',
//     address:{
//         city:'Mkd',
//         pin:678601
//     }
// };
// const{name,address:{city,pin}}=employee;
// console.log(name);

// Destructuring in function parameters

// without destructuring

// const person={name:'Lami',age:20,city:'mkd'};

// function display(p){
//     console.log(p);
//     console.log(p.name)
//     console.log(p.age)
//     console.log(p.city)

// }
// display(person)


// with destructuring

// const person={name:'Lami',age:20,city:'mkd'};

// function display({name,age,city}){
//     console.log(name);
// }
// display(person)

// default value 

const person={name:'Lami',age:20,city:'mkd'};

function display({name,age,city, pin=12345}){
    console.log(name);
    console.log(pin)
}
display(person)