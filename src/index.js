'use strict'

const createFilter = function(callback){
    return function(array) {
        return array.filter(callback);
    }
}

const arrNumb = [1, 2, 3, 4, 6, 8, 24, 11, 2];
const getEvenNumbers = createFilter((el) => el % 2 === 0);
const getGreateTenNumbers = createFilter((el) => el > 10);

console.log(getEvenNumbers(arrNumb).toString());
console.log(getGreateTenNumbers(arrNumb).toString());
