const obj ={
    name:"nandu",
    age:22
}


const proxy = new Proxy(obj,{
    get(target,prop){
        console.log("getting data");
        return target[prop]
    },
    set(target,prop,value){
        if(prop === 'age' && typeof value !== "number"){
            console.log("age number be a number");
            return ;
        }
        return target[prop] = value;
    }
})


console.log(proxy.name)
console.log(proxy.age)


proxy.age = "nandu"


console.log(proxy.age)

proxy.age = 23;
console.log(proxy.age)