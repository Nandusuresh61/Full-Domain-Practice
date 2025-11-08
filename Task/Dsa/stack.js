const stack = [2,3,4,1,5]

function sortStack(stack){
    const tempStack = [];

    while(stack.length>0){
        let temp = stack.pop();
        while(tempStack.length >0 && tempStack[tempStack.length-1] < temp){
            stack.push(tempStack.pop());
        }
        tempStack.push(temp);
    }
    while(tempStack.length > 0){
        stack.push(tempStack.pop())
    }
    return stack
}
console.log(sortStack(stack))