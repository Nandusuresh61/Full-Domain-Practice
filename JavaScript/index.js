/**
 * immutable datatypes - 
 * string
 * number
 * boolean
 * null
 * undefined
 * symbol
 * bigint
 * 
 * Mutable data Types
 * 
 * array
 * object
 * functions
 * 
 * 
 * features of js runtime - 
 * 
 * it provides all the tools ,API and engine that js need to run.
 * Browser - js engine + web Api
 * Node - v8 engine + node Api
 * 
 * features 
 * 
 * single thread 
 * event driven
 * callstack - event loop - callback queue
 * memory management (stack,queue)
 * Async Programing support
 * bult in api
 * module and dependency management 
 * 
 * 
 * 
 * 
 * truthy falsy values
 * 
 * 
 * truthy --- 
 * 
 * []
 * {}
 * non - zeronumbers 
 * function 
 * infinity
 * -infintiy
 * non empty strings "heloo" "0"
 * true
 * 
 * falsy ---
 * 
 * false
 * null
 * undefined 
 * 0
 * -0
 * 0n
 * ''
 * 
 * 
 * mark and sweep 
 * 
 * is a garbage collection algorithm that used to free up unwanted memory,
 * there are 2 phases mark phase and sweep phase in mark phase it marks the varible and function that have references, after that sweep
 * will work it removes non reference values 
 * 
 * string prototype boxing 
 * 
 * string prototype boxing is technic that used to make a string to a js object , if we using any string method 
 * js binds the string as an object, its a temporary binding , after the operation the temp object will removes
 * 
 * 
 * const str = 'nandu'
 * 
 * let up = str.toUpperCase()
 * this is an example for that
 * 
 * eval()
 * 
 * it is a function that used to convert string to js code 
 *  
 * but it is very dangerous due to some 
 * 
 * 
 */

// const time = new Date();
// console.log(time.toLocaleTimeString())



let arr = [1,2,3,4,3,2,4,5]

function* generator(arr){
    let freq = {};
    
    for(let x of arr){
        freq[x] = (freq[x] || 0) +1;
    }
    for(let x of arr){
        if(freq[x] == 1){
            yield x;
        }
    }
    throw new Error('unique numbers over')
}


const gen = generator(arr);

try{
    console.log(gen.next())
    console.log(gen.next())
    console.log(gen.next())
}catch(err){
    console.log(err.message)
}





