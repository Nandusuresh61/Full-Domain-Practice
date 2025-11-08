




////////////////////Seperate Chaining/////////////////////////////////////////////




// class HashTable{
//     constructor(size=10){
//         this.table = new Array(size);
//         this.size = size;
//     }
//     hash(key){
//         let hash = 0;
//         for(let char of key){
//             hash += char.charCodeAt(0);
//         }
//         return hash%this.size;
//     }
//     set(key,value){
//         let index = this.hash(key);
//         if(!this.table[index]){
//             this.table[index] =[];
//         }
//         this.table[index].push([key,value]);
//     }
//     print(){
//         console.log(this.table)
//     }
//     get(key){
//         let index = this.hash(key);
//         if(this.table[index]){
//             for(let pair of this.table[index]){
//                 if(pair[0] == key){
//                     return pair[1]
//                 }
//             }
//         }
//         return undefined;
//     }
// }

// const table = new HashTable(10);

// table.set("name","nandu")
// table.set("mane","aswin")


// console.log(table.get("mane"))


/////////////////////////Linear Probing//////////////////////////////////////////////

// class HashTable{
//     constructor(size = 10){
//         this.table = new Array(size);
//         this.size = size;
//     }
//     hash(key){
//         let hash = 0;
//         for(let char of key){
//             hash+=char.charCodeAt(0);
//         }
//         return hash % this.size;
//     }
//     set(key,value){
//         let index = this.hash(key);
//         while(this.table[index] !== undefined){
//            index = (index+1) % this.size;
//         }
//         this.table[index] = {key,value}
//     }
//     get(key){
//         let index = this.hash(key);
//        while(this.table[index] !== undefined){
//         if(this.table[index].key === key){
//             return this.table[index].value;
//         }
//         index = (index+1)%this.size
//        }
//        return undefined
//     }
// }
// const hash = new HashTable(10);

// hash.set("name","nandu");
// console.log(hash.get("mane"))
// console.log(hash.get("name"))