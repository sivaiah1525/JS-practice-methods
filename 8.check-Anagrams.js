
var str1freq={}
var str2freq={}


function checkAnagrams(str1,str2){
     str1=str1.replace(/\s+/g,'')
     str2=str2.replace(/\s+/g,'')

    if(str1.length!=str2.length){
        return false 
    }

    for(let char of str1){
        if(str1freq[char]){
            str1freq[char]++
        }else{
            str1freq[char]=1
        }
    }
        for(let char of str2){
        if(str2freq[char]){
            str2freq[char]++
        }else{
            str2freq[char]=1
        }
    }
 for(let char of str1){
    if(str1freq[char]!=str2freq[char]){
        return false
    }
 }

    return true
}


console.log(checkAnagrams('listen','silent'))