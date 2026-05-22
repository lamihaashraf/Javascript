


// function getNumber(){
//     return new Promise((resolve)=>{
//         setTimeout(()=> resolve(10),2000)
//     })
// }
// async function showNumber(){
//     console.log("getting number..")
//     let result=await getNumber()
//     console.log("result:",result)
// }
// showNumber()


// async function fetchData(){
//     const response=await fetch("https://jsonplaceholder.typicode.com/users/1")
//     const result=response.json()
//     console.log(result)
// }
// fetchData()

async function fetchData(){
    const response=await fetch("https://jsonplaceholder.typicode.com/users")
    const result=response.json()
    console.log(result)
}



async function fetchData(){
    const response=await fetch("https://jsonplaceholder.typicode.com/ss/1")
    if(!response.ok)throw new Error('server error')
        console.log(response)
    
    const result=response.json()
    // console.log(result)
}
fetchData()