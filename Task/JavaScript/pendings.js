// let value = 10;

// {
//     let var = 29;
//     console.log(value)
// }

// console.log(value)


// var value = 10;
// function main(){
//     var value =20
//     console.log(value)
// }
// main()


// console.log(value)




// const obj ={
//     name: "nandu",
//     getname:function (){
//         return () =>{
//             console.log(this.name)
//         }
//     }
// }


// const main = obj.getname()

// main()




// function fib(n){
//     if(n == 0) return 0;
//     if(n == 1) return 1;

//     return fib(n-1) + fib(n-2)
// }


// console.log(fib(5))


// function digitSum(n){
//     if(n==0) return 0;
//     return (n%10) + digitSum(Math.floor(n/10))
// }

// console.log(digitSum(123))




// const value = 0;

// const user = value ?? "nandu";

// const user1 = value || "nandu";

// console.log(user,user1)  


// const arr = [2,34,4,54]

// const result = arr.every((elem) => elem %2 == 0);

// console.log(result)

// const arr = [1,2,3]

// const result = arr.some((elem) => elem %2 == 0)

// console.log(result)


// getters and setters 

// const user = {
//     firstname:"nandu",
//     lastname:"suresh",

//     get fullname(){
//         return this.firstname +" "+this.lastname
//     },
//     set fullname(value){
//         const [first,last] = value.split(" ");

//         this.firstname = first;
//         this.lastname =last;
//     }
// }

// console.log(user.fullname)
// user.fullname = "aswin ms"
// console.log(user.fullname)


// function fullname(place,state){
//     return this.name +" "+ this.lastname+place+state;
// }


// const user = {name:'nandu',lastname:"suresh"}

// console.log(fullname.call(user,'kannur','kerala'))


// console.log(fullname.apply(user,["kannur","kerala"]))

// const person = fullname.bind(user,"kannur","kerala")

// console.log(person())


// callback with restoperator



function main(callback,...arr){
    console.log("array values :" ,arr);

    const result = callback(...arr);

    console.log(result)
}

function calc(...value){
    return value.reduce((acc,elem) => acc+elem)
}


main(calc,1,2,3,4,5)


const value = undefined;

const j = value ?? "nandu"
console.log(j)


let username = null;
username ??="nandu";
console.log(username)