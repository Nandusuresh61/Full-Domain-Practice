class HashTable{
    constructor(size = 50){
        this.table = new Array(size);;
    }
    hash(key){
        let hash = 0;
        for(let char of key ){
            hash += char.charCodeAt(0)
        }
        return hash % this.table.length;
    }
    set(key, value){
        const index = this.hash(key);
        if(!this.table[index]){
            this.table[index] = [];
        }
        this.table[index].push([key,value])
    }
    get(key){
        const index = this.hash(key);
        if(this.table[index]){
            for(let pair of this.table[index]){
                if(pair[0] === key){
                    return pair[1];
                }
            } 
        }
        return undefined;
    }
    remove(key){
        const index = this.hash(key);
        if(this.table[index]){
            this.table[index] = this.table[index].filter((elem) =>elem[0] !== key);
        }
    }
}


const hashTable = new HashTable();


hashTable.set('name','nandu');
console.log(hashTable.get('name'));

hashTable.remove('name');
console.log(hashTable.get('name'))