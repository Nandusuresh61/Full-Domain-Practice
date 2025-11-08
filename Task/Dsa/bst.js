class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BST {
    constructor() {
        this.root = null;
    }
    insert(value) {
        let node = new Node(value); 
        if (!this.root) {
            this.root = node;
        } else {
            this.insertNode(this.root, node)
        }
    }
    insertNode(root, node) {
        if (root.value > node.value) {
            if (!root.left) {
                root.left = node
            } else {
                this.insertNode(root.left, node)
            }
        } else {
            if (!root.right) {
                root.right = node;
            } else {
                this.insertNode(root.right, node);
            }
        }
    }
    preOrder(root){
        if(root){
            console.log(root.value);
            this.preOrder(root.left);
            this.preOrder(root.right);
        }
    }
    inOrder(root){
        if(root){
            this.inOrder(root.left);
            console.log(root.value);
            this.inOrder(root.right);
        }
    }
    postOrder(root){
        if(root){
            this.postOrder(root.left);
            this.postOrder(root.right);
            console.log(root.value);
        }
    }
    levelOrder(){
        let queue = [this.root]
        while(queue.length){
            let root = queue.shift();
            console.log(root.value);
            if(root.left){
                queue.push(root.left)
            }
            if(root.right){
                queue.push(root.right)
            }
        }
    }
    isBst(root , min = -Infinity,max = Infinity){
        if(!root) return true; 
        if(root.value <= min || root.value >= max ){
            return false
        }
        return this.isBst(root.left,min,root.value) && this.isBst(root.right,root.value,max)
    }
    min(root){
        if(!root.left){
            return root.value
        }else{
            return this.min(root.left)
        }
    }
    max(root){
        if(!root.right){
            return root.value;
        }else{
            return this.max(root.right)
        }
    }
    height(root){
        if(!root){
            return 0;
        }
        return 1 + Math.max(this.height(root.left),this.height(root.right))
    }
    countLeaf(root){
        if(!root) return 0;
        if(!root.left && !root.right) return 1;

        return this.countLeaf(root.left) + this.countLeaf(root.right)
    }
    countNode(root){
        if(!root){
            return 0
        }
        return 1+ this.countNode(root.left) +this.countNode(root.right)
    }
    countleftNode(root){
        if(!root.left){
            return 0
        }
        return this.countNode(root.left)
    }
    countrightNode(root){
        if(!root.right){
            return 0
        }
        return this.countNode(root.right)
    }
    invertBst(root){
        if(!root) return null;
        let node = root.left;
        root.left = root.right; 
        root.right = node

        this.invertBst(root.left);
        this.invertBst(root.right);
        return root
    }
    delete(value){
        this.deleteNode(this.root,value);
    }
    deleteNode(root,value){
        if(!root) {
            return null
        }else if(root.value > value){
            root.left = this.deleteNode(root.left,value);
        }else if(root.value < value){
            root.right = this.deleteNode(root.right,value);
        }else{
            if(!root.left && !root.right){
                return null
            }else if(!root.left){
                return root.right;
            }else if(root.right){
                return root.left
            }else{
                let min = this.min(root.right);
                root.value = min
                root.right = this.deleteNode(root.right, value)
            }
        }
        return root
    }
    kthSmallest(root,k){
        let result =[]
        function inOrder(root){
            if(!root) return 
            inOrder(root.left);
            result.push(root.value);
            inOrder(root.right)
        }
        inOrder(root)
        return result[k-1] 
    }
}

const bst = new BST(); 
 
bst.insert(10)
bst.insert(20)
bst.insert(30)
bst.insert(5)
bst.insert(50) 

console.log("---------")
bst.preOrder(bst.root)
console.log("---------")

bst.inOrder(bst.root)
console.log("---------")

bst.postOrder(bst.root)
console.log("---------")

bst.levelOrder()
console.log("---------")

console.log(bst.isBst(bst.root))

console.log("---------")
console.log(bst.min(bst.root))


console.log("---------")

console.log(bst.max(bst.root))
console.log("---------")

console.log(bst.height(bst.root))

console.log("---------")

console.log(bst.countLeaf(bst.root))

console.log("---------")
console.log(bst.countNode(bst.root))
console.log("---------")
console.log(bst.countleftNode(bst.root))
console.log("---------")
console.log(bst.countrightNode(bst.root))
console.log("---------")
// console.log(bst.invertBst(bst.root))
console.log("---------")
// console.log(JSON.stringify(bst,2,0))
console.log("---------")
bst.delete(50);
bst.inOrder(bst.root)
console.log("---------")
console.log(bst.kthSmallest(bst.root,3))