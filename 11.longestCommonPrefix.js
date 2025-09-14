
function longestCommonPrefix(strs) {
    if (strs.length === 0) return "";
    let prefix = '';
    let firstStr= '';
    strs.forEach((element, index) => {
        if (index== 1) {
             firstStr=element
        }else{
            element.split('').forEach((chr,i) => {
                if(chr===firstStr[i]){
                    prefix+=chr
                }else{
                    if(prefix.length==0){
                        return '';
                    }else{
                    return prefix;
                    }
                }
            });
        }
    });
    return prefix;
}


console.log(longestCommonPrefix(["flower", "flow", "flight"])); // "fl"
console.log(longestCommonPrefix(["dog", "racecar", "car"]));    // ""
console.log(longestCommonPrefix(["car", "carpet", "carbon"]));  // "car"