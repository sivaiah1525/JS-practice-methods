
// reverse-string 
const orginalstring ='hello';

// method type -1 
// let reversefinalvalue=stringreversing(orginalstring)
// console.log(reversefinalvalue)
//  function stringreversing(str){
//      let arr=str.split('')
//      let reversearr=arr.reverse();
//      let reversevalue=reversearr.join('')
//      return reversevalue
// }

//method type -2
// let reversefinalvalue1=stringreversing1(orginalstring)
// console.log(reversefinalvalue1)
// function stringreversing1(str){
//     let reversevalue=''
//     for(let i=str.length-1; i>=0; i--){
//       reversevalue+=str[i]
//     }
//     return reversevalue
// }


function reversestring(str){
    return str.split('').reverse().join('')
}

console.log(reversestring('Hello'))