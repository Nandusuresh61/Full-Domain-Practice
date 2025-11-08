class HashTable{
    constructor(size = 10){
        this.table = new Array(size);
    }
    hash(key){
        let hash = 0;
        for(let char of key){
            hash+=char.charCodeAt(0);
        }
        return hash % this.table.length;
    }
    set(key, value){
        let index = this.hash(key);
        if(!this.table[index]){
            this.table[index] = [];
        }
        this.table[index].push([key,value])
    }
    get(key){
        let index = this.hash(key);
        if(this.table[index]){
            for(let pair of this.table[index]){
                if(pair[0] === key){
                    return pair[1]
                }
            }
        }
        return undefined;
    }
}


const hashTable = new HashTable(10);

hashTable.set('name',"nandu");
hashTable.set('mane',"aswin");
 
console.log(hashTable.get('name'))