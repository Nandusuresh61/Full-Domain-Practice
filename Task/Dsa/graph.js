class Graph {
    constructor() {
        this.adjList = {};
    }

    addVertex(vertex) {
        if (!this.adjList[vertex]) {
            this.adjList[vertex] = [];
        }
    }
    addEdge(v1, v2) {
        this.addVertex(v1);
        this.addVertex(v2);

        this.adjList[v1].push(v2);
        this.adjList[v2].push(v1);
    }

    printGraph() {
        for (let vertex in this.adjList) {
            console.log(`${vertex} => ${this.adjList[vertex]}`)
        }
    }
    dfs(start) {
        const stack = [start];
        const visited = new Set([start]);
        const result = [];

        while (stack.length) {
            const vertex = stack.pop();
            result.push(vertex);

            for (let neighbor of this.adjList[vertex]) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    stack.push(neighbor);
                }
            }
        }
        return result;
    }
    bfs(start) {
        const queue = [start];
        const visited = new Set([start]);
        const result = [];

        while (queue.length) {
            const vertex = queue.shift();
            result.push(vertex);
            for (let neighbor of this.adjList[vertex]) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }
        return result
    }
    shortestPath(start, end) {
        const queue = [[start]];
        const visited = new Set([start]);
        while (queue.length) {
            const path = queue.shift();
            const node = path[path.length - 1];

            if (node == end) {
                return path
            }
            for (let neighbor of this.adjList[node]) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push([...path, neighbor])
                }
            }
        }
        return null
    }
    // hasCycle() {
    //     const visited = new Set();
    //     const dfs = (vertex, parent) => {
    //         visited.add(vertex);

    //         for (let neighbor of this.adjList[vertex]) {
    //             if (!visited.has(neighbor)) {
    //                 if (dfs(neighbor, vertex)) {
    //                     return true
    //                 }
    //             } else if (neighbor !== parent) {
    //                 return true;
    //             }
    //         }
    //         return false;
    //     }
    //     for (let vertex in this.adjList) {
    //         if (!visited.has(vertex)) {
    //             if (dfs(vertex, null)) return true;
    //         }
    //     }
    //     return false;
    // }
    hasCycle(){
        const visited = new Set();
        const dfs = (vertex,parent) => {
            visited.add(vertex);

            for(let neighbor of this.adjList[vertex]){
                if(!visited.has(neighbor)){
                    if(dfs(neighbor,vertex)){
                        return true
                    }
                }else if(neighbor !== parent){
                    return true
                }
            }
            return false
        } 
        for(let vertex in this.adjList){
            if(!visited.has(vertex)){
                if(dfs(vertex,null)) return true
            }
        }
        return false 
    }

}


const graph = new Graph();


// graph.addEdge('A', 'B')
// graph.addEdge('A', 'C') 
// graph.addEdge('A', 'E')
// graph.addEdge('B', 'E')
// graph.addEdge('E', 'D')

// for cycle detection
graph.addEdge('A', 'B')
graph.addEdge('B', 'C') 
graph.addEdge('C', 'D')
graph.addEdge('D', 'E')
// graph.addEdge('E', 'A')

graph.printGraph()

console.log(graph.dfs("A"))
console.log(graph.bfs("A"))

console.log(graph.shortestPath("A", "D"))

console.log(graph.hasCycle())