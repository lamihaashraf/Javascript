
// or 

// let str="hello"
// for(let item of str){
//     console.log(item)
// }


// let arr=[10,80,20,50]
// for(let item of arr){
//     console.log(item)
// }


// in 
let arr=[10,80,20,50]
for(let item in arr){
    console.log(item)
}

// let obj={
//     name:'Lamiha',
//     age:23,
//     city:'mkd'
// }
// for(let item in obj){
//     console.log(item)
// }


let obj={
    name:'Lamiha',
    age:23,
    city:'mkd'
}
for(let item in obj){
    console.log(obj[item])
}


let fruits=['apple','banana','mango'];
for(let index in fruits){
    console.log(index);
    console.log(fruits[index])
}



// nested loop

for(let i=0;i<3;i++){
    console.log("outerloop")
    for(j=0;j<2;j++){
        console.log("inner loop")
    }
}



// Break

for(let i=1;i<=10;i++){
    if(i===5){
        break;
    }
    console.log(i);
}


// continue

for(let i=1;i<=10;i++){
    if(i===5){
        continue;
    }
    console.log(i);
}