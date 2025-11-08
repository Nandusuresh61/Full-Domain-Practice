// sum of prime numbers 
// let arr = [1,2,3,4,5,7];
// function sumOfPrime(arr){
//     let prime = [];
//     for(let x of arr){
//         if(x < 2) continue
//         let flag = true 
//         for(let i = 2; i <=x/2; i++){
//             if(x%i == 0){
//                 flag = false
//                 break;
//             }
//         }
//         if(flag){
//             prime.push(x)
//         }
//     }
//     return prime.reduce((acc,elem) => acc+elem,0)
// }


// console.log(sumOfPrime(arr))

// vowel count string ;

// let str = 'nandu suresh';


// function countVowels(str){
//     let vowels = 'aeiouAEIOU';
//     let count = 0;
//     for(let x of str){
//         for(let y of vowels){
//             if(x === y){
//                 count++
//             }
//         }
//     }
//     return count
// }

// console.log(countVowels(str))



// Remove multiples of three from an array 


// let arr = [54,23,6,7,3457,24,7,5,34,56,456,76,246,6,657,12]


// function RemoveMultOfThree(arr){
//     for(let i = 0; i<arr.length; i++){
//         if(arr[i]%3 === 0){
//             arr.splice(i,1);
//         }
//     }
//     return arr
// }

// console.log(RemoveMultOfThree(arr))


//write a function to find the second largest and second smallest 


// let arr = [1,2,3,4,5,6];


// function findSecond(arr){

//     let firstLargest = -Infinity;
//     let secondLargest = -Infinity;

//     let firstSmallest = Infinity;
//     let secondSmallest = Infinity;


//     for(let x of arr){
//         if(x >firstLargest){
//             firstLargest=x;
//         }
//         if(x < firstSmallest){
//             firstSmallest = x;
//         }
//     }

//     for(let x of arr){
//         if(x > secondLargest && x < firstLargest){
//             secondLargest = x ;
//         }
//         if(x < secondSmallest && x > firstSmallest){
//             secondSmallest = x;
//         }
//     }
//     return secondSmallest + secondLargest;
// }


// console.log(findSecond(arr))


// lets sort array of objects 


// let arr = [{name:"nandu",age:22},{name:"aswin",age:23},{name:"hari",age:19}];


// arr.sort((a,b) => a.age - b.age)
// console.log(arr)



// let arr = [1,2,3,4,2,4,5,6,5,6,3,3,6,9,7,8]

// function findElement(arr,n,m){
//     let count = 0;
//     for(let x of arr){
//         if(x === n || x == m){
//             count++;
//         }
//     }
//     return count >=2
// }
//     console.log(findElement(arr,7,10))

  