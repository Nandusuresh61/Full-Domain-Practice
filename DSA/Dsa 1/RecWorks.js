// factorial of a number

function factorial(n){
    if(n==0 || n==1) return 1;
    return n * factorial(n-1);
}

console.log(factorial(5))


// Fibanacci number

function Fibanacci(n){
    if(n==0) return 0;
    if(n==1) return 1;

    return Fibanacci(n-1) + Fibanacci(n-2);
}

console.log(Fibanacci(6))

// sum of first n natural numbers 

function naturalNum(n){
    if(n ==0 ) return 0;
    return n + naturalNum(n-1);
}
console.log(naturalNum(5))



//reverse string using recursion

function reverseStr(str){
    if(str.length == 0) return '';
    return reverseStr(str.slice(1)) + str[0];
}
console.log(reverseStr('nandu'));

// string palindrome

function palindromeStr(str, left = 0, right = str.length-1){
    if(left>=right) return true;
    if(str[left] !== str[right]) return false;

    return palindromeStr(str,left+1,right-1)
}

console.log(palindromeStr('malayalam'))
console.log(palindromeStr('english'))  
console.log(palindromeStr('racecar'))

//count digits of number

function digitsOfnum(n){
    if(n==0) return 0;
    return 1 + digitsOfnum(n-1)
}

console.log(digitsOfnum(5))