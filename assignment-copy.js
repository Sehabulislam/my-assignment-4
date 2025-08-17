/**
 * -------------> problem - 1
 */

function cubeNumber(number) {
    if(typeof number !== 'number'){
        return 'Invalid';
    }
    const cube = Math.pow(number,3);
    return cube;
}
// console.log(cubeNumber(3))
// console.log(cubeNumber(4))

/**
 * -------------> problem - 2
 */
function matchFilder(str1, str2){
    if(typeof (str1) !== 'string' && typeof (str2) !== 'string'){
        return 'Invalid';
    }
    if(str1.includes(str2)){
        return true;
    }
    else {
        return false;
    }
}
// console.log(matchFilder('John Doe', 'ohn'))
// console.log(matchFilder('JavaScript', 'Code'))
// console.log(matchFilder('Peter Parker', 'Pen'))
// console.log(matchFilder('Peter Parker','pet'))

/**
 * -------------> problem - 3
 */

function sortMaker(arr) {
    const [a , b] = arr;
    if( typeof a === 'number' &&  typeof b === 'number'){
        return '"equal"';
    }
  if ( a > b){
    return [a , b];
  }
  else{
    return [b,a];
  }
}
console.log(sortMaker([2, 3]))
console.log(sortMaker([4,2]))
console.log(sortMaker([4,4]))
console.log(sortMaker([1,2]))
// console.log(sortMaker([4,-2]))
