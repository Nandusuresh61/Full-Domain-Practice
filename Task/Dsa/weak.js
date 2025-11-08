/**
 * Its like Set but it stores only object no primitive datas are allowed
 * also if there is no longer it need , the garbage collector catch its automaticaly 
 */
// weakSet()

const user = {name:"nandu",age:21}

const weakSet = new WeakSet();

weakSet.add(user);
console.log(weakSet.has(user));
weakSet.delete(user)
console.log(weakSet.has(user))



// weakMap() -method set get

const person = { name:"nandu", age:22}

const weakMap = new WeakMap();

weakMap.set(person,"Developer");

console.log(weakMap.get(person))