

function findmissingnumber(arr){

    let missingnumbers=[]
    let orginalarr=new Set(arr)

    for(let i=0 ; i<=arr.length+1;i++){
   if(!orginalarr.has(i+1)){
            missingnumbers.push(i+1)
        }
    }

    return missingnumbers
}

console.log(findmissingnumber([2,3,5]))