// Exception handling /Error handling in jacascript

// used to catch and manage errors without stopping program 


// try{
//     code that may cause error
// }catch(error){
//     handle error
// }



// try{
//     let num=x+10
//     console.log(num)
// }catch(error){
//     console.log("error:",error.message)
// }



// try{
//     let value =10/0
//     console.log(value)
// }




// finally block 
//  runs whether error occurs or not 


// try{
//     let num=x+10
//     console.log(num)
// }catch(error){
//     console.log(error.message)
// }finally{
//     console.log("end")
// }



// custom Error

let age=15
try{
    if (age<18){
        throw new Error("age must be greater than 18")
    }
}catch(err){
    console.log(err.message)
}