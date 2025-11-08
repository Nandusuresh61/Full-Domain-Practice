class TrieNode{
    constructor(){
        this.children = {};
        this.isEnd = false
    }
}
class Trie {
    constructor(){
        this.root = new TrieNode();
    }
    insert(word){
        let node = this.root;
        for(let char of word){
            if(!node.children[char]){
                node.children[char] = new TrieNode();
            }
            node = node.children[char];
        }

        node.isEnd = true
    }

    autocomplete(prefix){
        let node = this.root;
        let result = [];
        for(let char of prefix){
            if(!node.children[char]){
                console.log('no autocopletion');
                return
            }
            node = node.children[char];
        }
        this.collectWord(prefix, node, result);
        console.log(result);
    }
    collectWord(prefix,node,result =[]){
        if(node.isEnd){
            result.push(prefix)
        }
        for(let char in node.children){
            this.collectWord(prefix+char,node.children[char],result);
        }
    }
    delete(word){
        this.deleteWord(this.root,word,0);
    }
    deleteWord(node,word,index){

        if(index=== word.length){
            if(node.isEnd){
                node.isEnd = false;
            }
            return Object.keys(node.children).length === 0;
        }


        const char = word[index]
        if(!node.children[char]){
            console.log("word not found");
            return  false
        }

        const shouldDeleteChild = this.deleteWord(node.children[char],word,index+1);


        if(shouldDeleteChild){
            delete node.children[char];
            return Object.keys(node.children).length === 0 && !node.isEnd
        }
        return false
    }
}
const trie = new Trie();

trie.insert('nandu');
trie.insert('cat')
trie.insert('category')

trie.autocomplete("ca")

trie.delete("nandu")
console.log(JSON.stringify(trie,2,0))