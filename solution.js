


function totalFine( fare ) {
          // You have to write your code here
          if(fare <= 0 || typeof fare !== 'number'){
            return 'Invalid';
          }
          const extraCharge = 30;
          const sharCharge = fare * 20;
          const totalSharCharge = sharCharge / 100;
          const totalFine = fare + totalSharCharge + extraCharge;

        return totalFine;
}


function  onlyCharacter( str ) {
          // You have to write your code here
          if(typeof (str) !== 'string'){
                return 'Invalid';
          }
          const string = str.toUpperCase( ).split(" ").join("");
            return string;
}

function  bestTeam( player1, player2 ) {
  // You have to write your code here
  const player1Total = player1.foul + player1.cardY + player1.cardR;
  const player2Total = player2.foul + player2.cardY + player2.cardR;
  if(typeof (player1,player2) !== "object"){
    return 'Invalid';
  }
         else if(player1Total == player2Total){
            return 'Tie';
          }
        else if(player1Total > player2Total  ){
            return player2.name;
        }
        else if(player1Total < player2Total){
          return player1.name;
        }
          
}


function  isSame(arr1 , arr2 ) {
          // You have to write your code here
          if(!Array.isArray(arr1) || !Array.isArray(arr2)){
            return "Invalid";
          }
          if (arr1.length !== arr2.length){
          return false;
          }
          
            for(let i= 0; i< arr1.length; i++){
              if(arr1[i] !== arr2[i]){
                return false;
              }
            }
          return true;
}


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
           return { finalScore: avgMark , pass: pass , fail: fail };
      }

console.log(totalFine(200))
console.log(totalFine(0))
console.log(totalFine(50))
console.log(totalFine(552))
console.log(totalFine(-35))
console.log(totalFine("65"))

console.log(totalFine("Gorib tai ticket katinai"))