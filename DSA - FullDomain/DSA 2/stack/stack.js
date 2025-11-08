class Stack{
    constructor(){
        this.item = [];
    }
    insert(value){
        this.item.push(value);
    }
    remove(){
        if(!stack.length){
            console.log('stack underflow');
            return ;
        }
        let popped = this.item[this.item.length-1];
        this.item.pop();
        return popped;
    }
    printStack(){
        console.log(this.item);
    }
    peek(){
        if(!this.item.length){
            console.log('stack underflow');
            return ;
        }
        return this.item[this.item.length-1]
    }
}

const stack = new Stack();

stack.peek()
stack.printStack()

stack.insert(345)
stack.insert(96)
stack.insert(235)
stack.insert(12540)
stack.insert(112340)
stack.insert(10)
stack.insert(4560)

stack.printStack()

console.log(stack.peek())