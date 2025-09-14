

// function findlogestword(sentance){

//     let veriable =sentance.split(' ');
//     let longestword=''
//     for(let x of veriable){
//        if(longestword.length!=0){
//          if(longestword.length<x.length){
//             longestword=x
//          }
//        }else{
//         longestword=x
//        }
//     }
//     return longestword
// }

const sentance ='find the longest word in the sentance';

console.log(findlogestword(sentance))

function findlogestword(sentence){
   let variables=sentence.split(' ')
   let result=''
   variables.forEach(element => {
      if(result.length!=0){
         if(result.length<element.length){
            result=element
         }
      }else{
         result=element
      }
   });
   return result
}