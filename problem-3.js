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
console.log(bestTeam({ name: "Brazil", foul: 5, cardY: 1, cardR: 0 },
{ name: "Argentina", foul: 7, cardY: 0, cardR: 0 }))
console.log(bestTeam({ name: "Germany", foul: 12, cardY: 0, cardR: 0 },
{ name: "Sweden", foul: 7, cardY: 4, cardR: 1 }))
console.log(bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 },
{ name: "France", foul: 10, cardY: 2, cardR: 1 }))
console.log(bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 },"France"))
