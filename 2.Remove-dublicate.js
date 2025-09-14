// Remove dublicates 
//000000000
// method -1 
// Set method 
// function Removedublicate(arr){
//  return [...new Set(arr)]
// }
// console.log(Removedublicate([1,2,2,3,4,4,5,5,6,6]))

// method -2 
//   filter and indexOf 
// function Removedublicate(arr){
//  return arr.filter((value,index)=>{
//    return arr.indexOf(value)!=index
//  })

// }
// console.log(Removedublicate([1,2,2,3,4,4,5,5,6,6]))

//11111111111111111
// find dublicates 
// method -2 
//   filter and indexOf 
// function finddublicate(arr){
//  return arr.filter((value,index)=>{
//    return arr.indexOf(value)!=index
//  })
// }
// console.log(finddublicate([1,2,2,3,4,4,5,5,6,6]))


function removedublicatevalues(arr) {
  return arr.filter((value, index) => {
    return arr.indexOf(value) == index
  })
}


console.log(removedublicatevalues([1, 2, 2, 3, 4, 4, 5, 6, 6]))




