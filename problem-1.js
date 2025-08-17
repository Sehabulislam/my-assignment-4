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
console.log(totalFine(200))
console.log(totalFine(0))
console.log(totalFine(50))
console.log(totalFine(552))
console.log(totalFine(-35))
console.log(totalFine("65"))
console.log(totalFine("Gorib tai ticket katinai"))

