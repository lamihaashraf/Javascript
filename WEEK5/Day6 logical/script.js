

let arr=[1,2,3,5]
let missing=''
for(let i=0;i<=arr.length;i++){
    if(arr[i+1]!==arr[i]+1){
       missing=arr[i]+1
       break
    }
}
console.log(missing)