

const usercontainer=document.getElementById('users')

fetch('https://jsonplaceholder.typicode.com/users')
.then (response=>response.json())
.then ((data)=>{
    data.forEach((user)=>{
        const useritems=document.createElement('div')
        useritems.innerHTML=`
        <p>user name:${user.name}</p>
        <p>user email:${user.email}</p>
        <hr>
        `
    usercontainer.appendChild(useritems)
    })
    
})


.catch((err)=>{
    console.log('error',err)
    usercontainer.innerHTML=`<h2>server error</h2>`
})