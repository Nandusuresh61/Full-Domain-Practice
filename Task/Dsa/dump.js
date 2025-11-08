// class Graph {
//     constructor() {
//         this.adjList = {};
//     }

//     addVertex(vertex) {
//         if (!this.adjList[vertex]) {
//             this.adjList[vertex] = [];
//         }
//     }
//     addEdge(v1, v2) {
//         this.addVertex(v1);
//         this.addVertex(v2);

//         this.adjList[v1].push(v2);
//         this.adjList[v2].push(v1);
//     }

//     printGraph() {
//         for (let vertex in this.adjList) {
//             console.log(`${vertex} => ${this.adjList[vertex]}`)
//         }
//     }
//     dfs(start) {
//         const stack = [start];
//         const visited = new Set(start);
//         const result = [];

//         while (stack.length) {
//             const vertex = stack.pop();
//             result.push(vertex);

//             for (let neighbor of this.adjList[vertex]) {
//                 if (!visited.has(neighbor)) {
//                     visited.add(neighbor);
//                     stack.push(neighbor)
//                 }
//             }
//         }
//         return result

//     }
//     bfs(start) {
//         let queue = [start];
//         let visited = new Set(start);
//         let result = [];

//         while (queue.length) {
//             let vertex = queue.shift();
//             result.push(vertex);

//             for (let neighbor of this.adjList[vertex]) {
//                 if (!visited.has(neighbor)) {
//                     visited.add(neighbor);
//                     queue.push(neighbor)
//                 }
//             }
//         }
//         return result;
//     }
//     shortestPath(start, end) {
//         const stack = [[start]];
//         const visited = new Set([start]);

//         while (stack.length) {
//             let path = stack.pop();
//             let node = path[path.length - 1];
//             if (node == end) return path;

//             for (let neighbor of this.adjList[node]) {
//                 if (!visited.has(neighbor)) {
//                     visited.add(neighbor);
//                     stack.push([...path, neighbor])
//                 }
//             }
//         }
//         return null
//     }
//     hasCycle() {
//         const visited = new Set();
//         const dfs = (vertex, parent) => {
//             visited.add(vertex);

//             for (let neighbor of this.adjList[vertex]) {
//                 if (!visited.has(neighbor)) {
//                     if (dfs(neighbor, vertex)) {
//                         return true
//                     }
//                 } else if (neighbor !== parent) {
//                     return true
//                 }
//             }
//             return false;
//         }
//         for (let vertex in this.adjList) {
//             if (!visited.has(vertex)) {
//                 if (dfs(vertex, null)) {
//                     return true
//                 }
//             }
//         }
//         return false
//     }
//     removeEdge(v1,v2){
//         this.adjList[v1] = this.adjList[v1].filter((v) => v!== v2)
//         this.adjList[v2] = this.adjList[v2].filter((v) => v!== v1)
//     }
//     remove(vertex){
//         if(!vertex) return false;
//         for(let neighbor of this.adjList[vertex]){
//             this.removeEdge(neighbor,vertex);
//         }
//         delete this.adjList[vertex]
//         return true
//     }

// }

// const graph = new Graph();

// graph.addEdge("A", "B")
// graph.addEdge("C", "B")
// graph.addEdge("A", "C")
// graph.addEdge("A", "D")
// graph.addEdge("B", "E")
// graph.addEdge("C", "E")


// // graph.addEdge("A", "B")
// // graph.addEdge("D", "C")


// graph.printGraph();


// console.log(graph.dfs("A"))
// console.log(graph.bfs("A"))

// console.log(graph.shortestPath("A", "E"))

// console.log(graph.hasCycle())



// const arr = [1,4,2,3,5]


// function mergesort(arr){
//     if(arr.length <= 1) return arr
//     let mid = Math.floor(arr.length/2);
//     let left = mergesort(arr.slice(0,mid));
//     let right = mergesort(arr.slice(mid));

//     return merge(left,right)
// }


// function merge(left,right){
//     let result = [];
//     while(left.length && right.length){
//         if(left[0] < right[0]){
//             result.push(left.shift())
//         }else{
//             result.push(right.shift())
//         }
//     }
//     return [...result,...left,...right]
// }

// console.log(mergesort(arr))



// const arr = [1,3,4,2,2,5,5]

// function quickSort(arr){
//     if(arr.length < 2) return arr;
//     let pivot = arr[arr.length-1];
//     let left = [];
//     let right = [];
//     for(let i = 0; i<arr.length-1; i++){
//         if(arr[i] <pivot){
//             left.push(arr[i])
//         }else{
//             right.push(arr[i])
//         }
//     }
//     return [...quickSort(left),pivot,...quickSort(right)]
// }

// console.log(quickSort(arr))


class TrieNode{
    constructor(){
        this.children = {};
        this.isEnd = false;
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
        node.isEnd = true;
    }
    autocomplete(prefix){
        let node = this.root;
        let result = [];
        
        for(let char of prefix){
            if(!node.children[char]){
                console.log("no auto completion");
                return;
            }
            node = node.children[char];
        }
        this.collectWords(prefix,node,result);
        console.log(result);
    }
    collectWords(prefix,node,result= []){
        if(node.isEnd){
            result.push(prefix);
        }
        for(let char in node.children){
            this.collectWords(prefix+char,node.children[char],result)
        }
    }
    delete(word){
        this.deleteWord(this.root,word,0)
    }
    deleteWord(node,word,index){
        if(index === word.length){
            if(node.isEnd){
                node.isEnd = false;
            }
            return Object.keys(node.children).length === 0;
        }
        const char = word[index];
        if(!node.children[char]){
            console.log("word not found");
            return false
        }
        const shouldDeleteChild = this.deleteWord(node.children[char],word,index+1);

        if(shouldDeleteChild){
            delete node.children[char]
            return Object.keys(node.children).length === 0 && !node.isEnd
        }
        return false
    }
}


const trie = new Trie();

trie.insert("cat")
trie.insert("category")
trie.insert("cap")


trie.autocomplete("ca")
trie.delete("cap")
trie.autocomplete("ca")












