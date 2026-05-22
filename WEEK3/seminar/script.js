// properties 

// const student = { 
//      name: "Aisha",
//      age: 21,
//      greet: function() {  
//        return "Hello";  } };

//      console.log(student.name);
//      console.log(student.greet());





    //  Object.keys()
    // const user = {
    //      name: "John", 
    //      age: 25 
    // }; 
    // console.log(Object.values(user));




    //  Object.values()
    // const user = { 
    //     name: "John", 
    //     age: 25 
    // }; 
    // console.log(Object.values(user));






    // Object.entries()
// const user = { 
//     name: "John", 
//     age: 25 
// }; 
// console.log(Object.entries(user));





// Object.freeze()
// const obj = { 
//     name: "Sam" 
// }; 
// Object.freeze(obj); 
// obj.name = "Alex";
// console.log(obj.name);





// Object.seal()
// const obj = { 
//     name: "Sam" 
// }; 
// Object.seal(obj); 
// obj.name = "Alex"; 
// obj.age = 22; 
// console.log(obj);




// Object.fromEntries()
// const data = [["name","John"],["age",25]]; 
// const obj = Object.fromEntries(data); 
// console.log(obj);




// Object.hasOwnProperty()
const user = { 
    name: "John" 
}; 
console.log(user.hasOwnProperty("name")); 
console.log(user.hasOwnProperty("age"));