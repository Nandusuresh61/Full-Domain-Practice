class Graph{
    constructor(){
        this.adjList = {};
    }
    addVertex(vertex){
        if(!this.adjList[vertex]){
            this.adjList = [];
        }
    }
    addEge(v1,v2){
        this.addVertex(v2);
        this.addVertex(v1);

        this.adjList[v2].push(v1);
        this.adjList[v1].push(v2)
    }

    
}