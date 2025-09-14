
function isbelanceCheck(str){
    //create empty array
    let emptyarray=[];
    for (const char of str) {
        if(char=='('){
            emptyarray.push(char)
        }else if(char==')'){
           if(emptyarray.length==0){
            return false
           }
            emptyarray.pop()
        }
    }
    return emptyarray.length==0
}

console.log(isbelanceCheck(')('))