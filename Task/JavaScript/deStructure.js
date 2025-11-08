const obj = {
    name:"nandu",
    age: 21,
    address:{
        city:"kannur",
        state:"kerala"
    }
}

const {name, age, address} = obj;

console.log(name,age,address)


const {name:username,...otherDetails} = obj;
console.log(username)