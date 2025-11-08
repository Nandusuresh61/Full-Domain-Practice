class TrieNode{
    constructor(){
        this.children = {};
        this.isEnd = false
    }
}

class Trie{
    constructor(){
        this.root = new TrieNode()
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
        let result = []
        for(let char of prefix){
            if(!node.children[char]){
                console.log('no auto completion');
                return ;
            }
            node = node.children[char];
        }
        this.collectWord(prefix, node, result);
        console.log(result)
    }
    collectWord(prefix, node,result = []){
        if(node.isEnd){
            result.push(prefix);
        }
        for(let char in node.children){
            this.collectWord(prefix+char,node.children[char],result)
        }
    }
}


const trie = new Trie();

trie.insert('nandu')
trie.insert('navya')

trie.insert ('cat')
trie.insert ('category')
trie.insert ('Dog')


trie.autocomplete('ca')

trie.autocomplete('n')

trie.autocomplete('no')