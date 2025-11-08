const n = [1,2,3,4,5]
let result = n.reduce((acc,elem) => elem % 2 !== 0 && acc<elem ? acc + elem:0);
console.log(result)

