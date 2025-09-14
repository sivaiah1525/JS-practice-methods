function 
findintersection(arr1,arr2){

    let set1=new Set(arr1);

    let result= arr2.filter((item)=>{
        return set1.has(item)
    })

    return [...new Set(result)]
}
console.log(findintersection([1,2,3,4],[3,4,5,6]))