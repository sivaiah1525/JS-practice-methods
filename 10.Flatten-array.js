
const nestedarry=[1,[2,3,[4,5],[6,7]],8,[9,10]]




// function flattenarry(arr){
//     let flattenarr=[]

//     arr.forEach(element => {
//        if(Array.isArray(element)){
//            flattenarr=flattenarr.concat(flattenarry(element))
//        }else{
//         flattenarr.push(element)
//        } 
//     });

//     return flattenarr
// }

function flattenarry (arr){
    let filterarrvalue=[];
    for(let x of arr){
        if(Array.isArray(x)){
           flattenarry(x).forEach(element => {
            filterarrvalue.push(element)
           });
        }else{
            filterarrvalue.push(x)
        }
    }
        return filterarrvalue

}

console.log(...flattenarry(nestedarry))