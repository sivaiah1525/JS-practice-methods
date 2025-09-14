
function findcharaterscount(str) {
    let finlresut = {};
    //method -1 
    // str.split('').forEach(element => {
    //     if(finlresut[element]){
    //         finlresut[element]++
    //     }else{
    //         finlresut[element]=1;
    //     }
    // });

    // method -2 
    // for(let x of str){
    //         if(finlresut[x]){
    //        finlresut[x]++
    //      }else{
    //          finlresut[x]=1;
    //      }
    // }
    // return finlresut

    for(let element of str) {
        if (finlresut[element]) {
            finlresut[element]++
        } else {
            finlresut[element] = 1
        }
    };
    return finlresut
}
console.log(findcharaterscount('level'))