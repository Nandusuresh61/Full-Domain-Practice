


// //illegal shadowing

// let value = 10 ;

// {
//     var value = 20;
// }





//variable shadowing 


// let x = 10;

// {
//     let x = 29
//     console.log(x)
// }

// console.log(x)


// let n = 10;
// function demo(){
//     let n = 100;
//     console.log(n)
// }

// demo();
// console.log(n) /// first prints 100 then 10



// function composition 

// function sum(n){
//     let s = 0
//     for(let i = 1; i<=n; i++){
//         s+=i
//     }
//     return s
// }

// function display(callback){
//     console.log(callback)
// }


// display(sum(10))


// null pointer exception

// let obj = null;

// console.log(obj.name) // this is null point execption , when try to access or use an object which reference is null



// nullish coersion


// let nameis = undefined;  // if the value is null or undefined it will assign the right side value to the variable

// let user = nameis ?? 'sumesh'


// console.log(user)




// method chainging - multiple methods using in to a single js object 

// let arr = [1,2,3,4];

// let result = arr.filter((n) => n%2==0).reduce((acc,elem) => acc+elem)
// console.log(result )


// what is rest operator ?


// it collect the rest of the element and store in to a variable 


// used in side a parameter

// function findSum(...n){
//     return n.reduce((acc,elem) => acc+elem,0)
// }

// console.log(findSum(1,2,3,4,5,56,76,7))


// array object destructre

// const obj = {
//     name:'nandu',
//     city:'kannur',
//     state:'kerala',
//     pin:670702
// }
// const {name,...address} = obj;

// console.log(name)
// console.log(address)


// block scope 

// Block scope is a variable declared in a {.....}(block) that is only accessible inside that block , it can't access from out iside,
// let and const are block scope


// {
//     const n =200;
// let m = 10;
// }

// console.log(n) - it shows an error

// eg: if, while , for  all are using block like simple curly braces called block {}








// function scope


// in function scope variable is declared only accessible inside the function 



// var n = 10;

// function func(){
//    var n=100
//     console.log(n)
// }

// func()
// console.log(n)






// what is this keyword ?


// its refers to a object that is currently execution inside a function.
// its value is not fixed , its depends upon the context how the function is executed

// console.log(this)

// function con(){
//     console.log(this)
// }
// con()


// in constructor function this 


// function Person(name) {
//   this.name = name;
// }
// const p = new Person("Nandu");
// console.log(p.name); // Nandu


// // in Object
// const user = {
//   name: "Nandu",
//   greet() {
//     console.log("Hello " + this.name);
//   }
// };
// user.greet(); // Hello Nandu (this → user object)






// this in arrow function

// arrow function do not have their on this , they lexicaly inherits this form the surroundings scope where they are defined
// in one word - arrow function borrow this from their parent 

// const Person = (name) => {
//   this.name = name;
// };
// const p = new Person("Nandu"); // ❌ TypeError: Person is not a constructor



// const obj = {
//   name: "Nandu",
//   normal: function() {
//     console.log(this.name);
//   },
//   arrow: () => {
//     console.log(this.name);
//   }
// };

// obj.normal(); // "Nandu" ✅
// obj.arrow();  // undefined ❌ (arrow inherits from global, not obj)



// "this" substitution 

// this substitution is a rule in js if the this is null or undefined it will substitute by its global object




// private constructor function 

// it used to create and initialize objects(like a template)

// but it cannot be directly accesible from the outside on a class


// 2. Where is it used?

// Singleton pattern → to make sure only one instance of a class exists.

// Factory pattern → force object creation through a special method.

// Encapsulation → hide internal implementation from the user.

// Used in frameworks/libraries where uncontrolled instantiation should be avoided.


// Spread operator

// using spread this expands to elements of an array /String / object

// It’s the opposite of the rest operator:

// Rest → collects into one.

// Spread → expands into many.



// let arr = [1,2,3]
// console.log(...arr)



//Thread workers 



// thread worker are the script that run at the backround thread seperate from main js execution thread(ui thread)


// Normally JS runs in a single-threaded event loop (main thread).

// A Web Worker runs on a separate thread → it doesn’t access DOM directly.

// Communication happens via message passing (postMessage and onmessage).

// When main thread sends data → worker does computation → sends result back.

//  Advantages

// ✅ Prevents UI freezing during heavy tasks.
// ✅ Allows true parallelism in JS.
// ✅ Makes web apps more responsive and smooth.









// function currying


// curry if a process that takes a multiple arguments function and transform into a set of function that only take single arguement at a time 


// function sum(x){
//     return function (y){
//         return function (z){
//             console.log(x+y+z)
//         }
//     }
// }

// sum(2)(3)(4)


// const curr = a => b => c => a+b+c;
// console.log(curr(1)(2)(4))


// partial application

// const add = a => b => a + b;
// const addFive = add(5); 

// console.log(addFive(10)); // 15
// console.log(addFive(20)); // 25



// write a function to convert a obj to string
// let obj = {
// name: 'hi',
// age: 20
// }
// output = "name=hi&age=20"


// function convert(obj){
//     return Object.entries(obj).map(([key,value]) => `${key}=${value}`).join('&')
// }
// console.log(convert(obj))




// function search2DMatrixRecursive(matrix, target, row = 0, col = null) {
//     if (col === null) col = matrix[0].length - 1; 

//     if (row >= matrix.length || col < 0) return false;

//     if (matrix[row][col] === target) {
//         return true;
//     } else if (matrix[row][col] > target) {
//         return search2DMatrixRecursive(matrix, target, row, col - 1); 
//     } else {
//         return search2DMatrixRecursive(matrix, target, row + 1, col); 
//     }
// }

// let array = [
//     [1, 2, 4],
//     [5, 7, 9],
//     [12, 34, 45]
// ];

// console.log(search2DMatrixRecursive(array, 9)); 
// console.log(search2DMatrixRecursive(array, 8)); 








// immutable datatype 


// immutable datatypes are values that cannot be changed once created.

// string 
// number 
// boolean 
// undefined
// null
// BigInt
// Symbol




// what is runtime ?

// Runtime is a enviroment where js will be executed ,
// it porvides api feature and all other mechanisms
// browser and node js are the example of runtime for js


//  reallife example - think js runtime as a restaurant 

// js engine is the head chef
// memoryheap pantry with increadiants(Object)
// callstack cooking order process
// eventloop - waiter
// web api kichen tool



// truthy values and falsy values


// falsy values 

// false 
// 0
// -0
// NaN
// ""
// null
// undefined
// 0n


// truthy 

// true 
// 1 
// -1
// []
// {}
// function(){}
// symbol()
// 'hellow'
// '0'









// what is mark and sweep ?

// mark and sweep is a grabage collection algorithm used to automatically free memory 
// its find the object that no longer reachable  and remove them to prevent memory leak

// how it works ?

// step 1 : Mark phase
// the engine starts from the root(global) and mark all the reachable elements (if the element have reference then marks it)

// step 2 : Sweep phase
//  any object not marked in the mark phase , it will remove from the sweep phase, the engine remove it from the heap memory


//  nb: heap memory where object and array functions are stored 






// string prototype boxing 

// strings are not an object because they are primitve , but for accessing properties and method of them  , js temporary wrap to an object after the use the temporary object will removeEventListener

// let str = 'jello'
// console.log(str.toUpperCase())  // temp wrapping


// eval()

// eval() is a global function that evaluate a string into js code


// eval("console.log('iam nandu')")





// 1 | 2 and 1||2


// console.log(1 | 2)  // its an bitwise operator  it will take 1 - 01 and 2 to 10 and compare which is the largest value then return it in to number like in this case it return 3
// console.log(1 || 2)






// what is bind() ?

// it is an method on function.
// creating an new function with fixed "this" value
// unlike call() and apply() it does not immediately invoke the function.



// Basic syntax
// function displayName(){
//     console.log(`hi .. ${this.name}`)
// }
// const obj = {
//     name:'nandu'
// }

// const main = displayName.bind(obj);
// main()

// Borrowing 

// const obj = {
//     name: 'nandu',
//     age: 21,
//     greet:function (){
//         console.log(`my name is ${this.name} & iam ${this.age} years old`)
//     }
// }

// const person = {
//     name:'aswin',
//     age: 24
// }

// const b = obj.greet.bind(person);
// b()





// function greet(place,state){
//     console.log(`hi ${this.name} and iam from ${place} and state ${state}`)
// }

// let person = {
//     name: 'nandu'
// }

// greet.call(person,"kannur","kerala") // function immediately invoked also we can pass arguements indvidualy 

// greet.apply(person,["kannur","kerala"]); // function immediately invoking also we can pass arguements inside and array 


// const func = greet.bind(person,"kannur","kerala"); // function not calling immediately, creating a new function with a fixed this
// func()




// shallow copy object but exclude a key


// method one 
// const obj = {
//     name: 'nandu',
//     age:21,
//     place:'kannur'
// }

// const {place,...copy} = obj;


// console.log(copy)
//  method 2
// const shallow = Object.fromEntries(Object.entries(obj).filter(([key,value]) => key !== "place"));
// console.log(shallow)












//  print current time without printing date


// const now = new Date();
// console.log(now)
// console.log(now.toLocaleTimeString())



// - build object from array of keys and array of values but ignore null values


// let key = ["id", "name", "age","email"]

// let values =[1,'nandu', null,"nandu@gmail.com"]

// let obj = {};

// key.forEach((key,i) => {
//     if(values[i] !== null){
//         obj[key] = values[i]
//     }
// })

// console.log(obj)





// Getter and Setter 



// const obj = {
//     firstname:'nandu',
//     lastname:'suresh',
//     set fullname(name){
//         [this.firstname,this.lastname] = name.split(" ");
//     },
//     get fullname(){
//         console.log('getting name')
//         return `${this.firstname} ${this.lastname}`
//     }
// }

// console.log(obj.fullname)
// obj.fullname = "aswin ms"
// console.log(obj.fullname)



// "use strict"

// let x = 10
// console.log(x)


// function main(){
//     "use strict"
//      let x= 1345
//     console.log(x)
// }

// main()



// pure function 

// it is a function that give same output for the same input

// function pure(a,b){
//     console.log(a+b)
// }

// pure(1,2)
// pure(4,5)
// pure(1,2)


// impure function 

// let total = 0;

// function findTotal(n){
//     total+=n
//     console.log(total)
// }

// findTotal(10)
// findTotal(10)
// findTotal(10)
// findTotal(10)



// current date month year

// const today = new Date()
// console.log(today)

// console.log(today.getDate(),today.getMonth(),today.getFullYear())








// execute a callback function every n seconds up to 10 times

// function main(callback,n){
//     let count = 0;
//     const inter = setInterval(() =>{
//         count++
//         callback(count);

//         if(count >= 10){
//             clearInterval(inter)
//         }
//     },1000)
// }

// function back(count){
//  console.log('Execurion count',count);
// }

// main(back,2)






// what is a generator function 

// A generator function is a special function that can pause and resume the execution 

// define the function with function* 
// uses yield keyword to pause and return values 
// exexution is controlled by and iterating object (.next());

// normal function start => end || generator function step by step execution 



// eg:

// function* generator(){
//     yield 'first'
//     yield 'second'
//     yield 'third'
// }

// const gen = generator();
// console.log(gen.next()) // first
// console.log(gen.next()) //second
// console.log(gen.next()) //third
// console.log(gen.next()) //undefined


// function* generator(){
//     yield 1
//     yield 2
//     yield 3
// }

// for(let x of generator()){
//     console.log(x)
// }




// function* generator(){
//     yield Math.floor(Math.random()*100)
// }
// const gen = generator();
// console.log(gen.next())






// function* uniqueRandomGenerator(limit = 100) {
//   const used = new Set(); // to store numbers already generated

//   while (used.size < limit) {
//     let num;
//     do {
//       num = Math.floor(Math.random() * limit);
//     } while (used.has(num)); // keep trying until we get a new number

//     used.add(num);
//     yield num;
//   }
//   // when limit is reached, generator finishes
// }

// const gen = uniqueRandomGenerator(100);

// console.log(gen.next().value); // unique number
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);



// array with unque elements with gen func each uniqe elements 
// for each 2 second execute the call back funcion 


// function main(callback , limit){
//     let count = 0;
//     const interval = setInterval(() =>{
//         count++
//         callback(count);
//         if(count >= limit){
//             clearInterval(interval);
//         }
//     },1000);
// }

// function back(value){
//     console.log('execution count',value);
// }

// main(back,10)



// function* throwUniques(arr){
//     let freq = {};

//     for(let val of arr){
//         freq[val] = (freq[val] || 0) +1;
//     }
//     for(let val of arr){
//         if(freq[val]=== 1){
//             yield val
//         }
//     }
//     throw new Error('all unique elements throwed');
// }

// let arr = [1,2,3,4,2,2,4,56,2,24,5];

// let gen = throwUniques(arr);

// try{
//     console.log(gen.next())
//     console.log(gen.next())
//     console.log(gen.next())
//     console.log(gen.next())
//     console.log(gen.next())
//     console.log(gen.next())
//     console.log(gen.next())
//     console.log(gen.next())
//     console.log(gen.next())
// }catch(err){
//     console.error(err.message)
// }



// let obj = {
//     a:"nandu",b:null,c:'aswin',d :null
// }

// function swapKeyvalue(obj){
//     let dup = {};
//     for(let [key,value] of Object.entries(obj)){
//         console.log(key,value)
//         if(value !== null){
//             dup[value] = key
//         }
//     }
//     console.log(dup)
//     return dup
// }

// const swappedOne = swapKeyvalue(obj);
// console.log(swappedOne)

// console.log(Object.entries(obj))
// console.log(Object.keys(obj))
// console.log(Object.values(obj))
// console.log(Object.fromEntries(obj))





// Asynchronous programing async/await


// js is single threaded language, some task takes times to done, so there app will be freezing 

// asynchronous programming is allow js  to run long  tasks without  blockiung other  code .

// async → marks a function as asynchronous (it always returns a Promise).

// await → pauses execution inside async function until a Promise resolves/rejects.


// example for async/await 


// function dataApi(){
//     return new Promise(resolve =>{
//         setTimeout(() => resolve("Data received Success"),5000)
//     })
// }

// async function getData(){
//     try{
//         console.log('wait for data, it being processing');
//         const data = await dataApi();
//         console.log(data);
//     }catch(error){
//         console.error(error);
//     }
// }
// getData()


// What timer functions


// timer function in js allow us to shedule code execution after a deley or repeatedly at intervals.
// also there are not directly the part of core js engine , they provided by the web api and  nodejs runtime


// type of timer


// setTimeout = its a function that executes call back at a specific delay.
// setTimeout(() => {
//     console.log("this will execute after 5 seconds")
// },5000);

// setInterval  = it will execute every intervel of time we given to this function 

// setInterval(() =>{
//     console.log('execute in every ping')
// },1000)


// clearInterval =  we can stop a setInterval function using clear interval

// const interval = setInterval(()=>{
//     console.log('after 10 second it will automatically stops the execution')
// },1000)

// setTimeout(() =>{
//     clearInterval(interval)
// },10000)


// setImmediate = run the call back immedaitely after the current event loop cycle finishes

// setImmediate(()=>{
//     console.log("run after current event loop ")
// })

// process.nextTick(() => console.log('runs before the setImmedaite....'))





// let duration = 10;

// const interval = setInterval(() =>{
//     console.log(duration)
//     duration--;
//     if(duration < 0){
//         clearInterval(interval);
//         console.log('Time Over U Failed....')
//     }
// },1000)




// What is proxy object 

// Proxy object is an object that wr?aps another object and allow us to intercept and customize operations on that object



// const proxy = new Proxy(target, handler);

// target - the original object and  handler an object with  " traps"(a function that can intercept operations);


// let user = {name: "nandu", age: 21};

// let proxyUser = new Proxy(user, {
//     get(target, prop){
//         console.log(`getting property ${prop}`);
//         return target[prop]
//     },
//     set(target,prop,value){
//         if(prop === 'age' && typeof value !=='number'){
//             throw new Error('age must be a number')
//         }
//         target[prop] = value
//     }
// })

// console.log(proxyUser.name)
// proxyUser.age = 76
// console.log(proxyUser.age)



// const person = {name:"nandu",age:21};

// const newProxy = new Proxy(person, {
//     get(target,prop){
//         console.log(`getting the ${target[prop]}`);
//         return target[prop];
//     },
//     set(target,prop,value){
//         if(prop === 'age' && typeof value !== 'number'){
//             console.error('age is a number ');
//         }
//         target[prop] = value;
//     }
// })


// console.log(newProxy.name)

// newProxy.age = 24
// console.log(newProxy.ag)






// const weakmap = new WeakMap();

// const obj = {name:"nandu"};

// weakmap.set(obj,'Developer');
// console.log(weakmap.get(obj))


// what is weakmap ?

// a collection of key value pairs 
// key must be an object 
// key is weakly held, if there is no reference it will automatically collected by garbage collector 





// WeakSet() - collection of unique elements 
//             only objects are allowed (no primitives);
//             object are stored weakly - if not referenced elsewhere, they get garage collected.



// const weak = new WeakSet();
// let obj = {name:"nandu"}
// weak.add(obj)

// console.log(weak.has(obj))

// obj = null
// console.log(weak.has(obj))


// const obj = {name:"nandu"};
// let o = structuredClone(obj);
// let copy = JSON.parse(JSON.stringify(obj));
// o.name = 'aswin'
// copy.name = 'deneesh'
// console.log(obj)

// const person = {name:"nandu",address:{place:"kannur"}}
// console.log(person)

// console.log(person.address.place)


// function fullname(place){
//   return this.firstname + " " + this.lastname +" from " + place
// }

// const person = {firstname: "nandu",lastname:"suresh"};

// console.log(fullname.call(person,"kannur"))

// const user = {firstname:'aswin',lastname:'ms'};

// console.log(fullname.apply(person,['kannur']))


// const main = fullname.bind(person,'kannur');

// console.log(main())



// const arr = [1, 2, 3, 4, 5, 6, 7]

// let result = arr.reduce((acc, elem) => {
//     if (elem % 2 !== 0) {
//         if(elem > acc.first){
//             acc.second = acc.first;
//             acc.first = elem;
//         }else if(elem > acc.second && elem < acc.first){
//             acc.second = elem;
//         }
//     }
//     return acc
// },{first:-Infinity,second: -Infinity})

// console.log(result.second)

// function SecondLargest(arr){
//     let first = -Infinity;
//     let second = -Infinity;

//     for(let x of arr){
//         if(x>first){
//             second = first;
//             first = x;
//         }else if(x > second && x < first){
//             second = x
//         }
//     }
//     return second
// }

// console.log(SecondLargest(arr))



// let arr = [1,2,3,4,5,6]

// console.log(arr.some((elem) => elem % 2 ==0))
// console.log(arr.every((elem) => elem % 2 ==0))
