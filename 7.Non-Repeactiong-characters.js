
//firstnonrepeactingcharacters
function  firstnonrepeactingcharacters(str){
   const frequencymap={};

   for(let char of str){
    if(frequencymap[char]){
        frequencymap[char]++
    }else{
        frequencymap[char]=1
    }
   }

   for(let char of str){
       if(frequencymap[char]==1){
        return char
       }
   }
}
console.log(firstnonrepeactingcharacters('madam'))

//Find All nonrepeactingcharacters

function  nonrepeactingcharacters(str){
   let frequencymap={};

   for(let char of str){
    if(frequencymap[char]){
        frequencymap[char]++
    }else{
        frequencymap[char]=1
    }
   }
     let nonrepeactingcharacters=[]
   for(let char of str){
       if(frequencymap[char]==1){
        nonrepeactingcharacters.push(char)
       }
   }
   return nonrepeactingcharacters
}
console.log(nonrepeactingcharacters('welcome'))

//find All repeacting values 
function  repeactingcharacters(str){
   let frequencymap={};

   for(let char of str){
    if(frequencymap[char]){
        frequencymap[char]++
    }else{
        frequencymap[char]=1
    }
   }
     let nonrepeactingcharacters=[]
   for(let char of str){
       if(frequencymap[char]!=1){
        nonrepeactingcharacters.push(char)
       }
   }
   return [...new Set(nonrepeactingcharacters)]
}
console.log(repeactingcharacters('welcome'))
