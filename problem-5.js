function  resultReport( marks ) {
          // You have to write your code here
          if( !Array.isArray(marks)){
            return "Invalid";
          }
          else if (marks.length === 0){
            return { finalScore: 0 , pass: 0 , fail: 0 }
          }
        let sum = 0;
        for(const mark of marks){
          sum = sum + mark;
        }
       const avgMark = Math.floor(sum / marks.length ); 
       let pass = 0;
       let fail = 0;
       for(const passOrFail of marks){
        if (passOrFail>= 40){
          pass++;
        }
        else if (passOrFail < 40){
          fail++;
        }
       }
       return { finalScore: avgMark , pass: pass , fail: fail }
 }
console.log(resultReport([]))
console.log(resultReport([98, 87, 67, 91, 92, 33, 87]))
console.log(resultReport([99, 87, 67, 12 ,87]))
console.log(resultReport([99]))
console.log(resultReport(100))
