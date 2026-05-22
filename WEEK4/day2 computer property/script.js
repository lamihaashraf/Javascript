// A computed property  in Javascript means usng a dynamic key (property name)inside an object using square brackets[] 


const key='name'
const user={
    [key]:'riya'
}
console.log(user.name);







const keyss='name'
const key1='city'

const user={
    [keyss]:'riya',
    [key1]:'calicut'

}
console.log(user.name);
console.log(user.city);
