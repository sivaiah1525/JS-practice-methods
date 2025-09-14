
const value='121';
// const value='radar';
// const value='level';
var checkpalidromevalue=checkpalidrome(value)
console.log(checkpalidromevalue)
function checkpalidrome(str){
    let finalvalue=''
    for(let i=str.length-1; i>=0; i--){
        finalvalue+=str[i]
    }
     const result=finalvalue.toLocaleLowerCase()==str.toLocaleLowerCase()
     return result
}