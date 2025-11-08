 let stack = [34, 3, 31, 98, 92, 23];

function sortStack(stack){
    let tempStack = [];

    while(stack.length){
        let temp = stack.pop();
        while(tempStack.length && tempStack[tempStack.length-1] > temp){
            stack.push(tempStack.pop());
        }
        tempStack.push(temp)
    }
    stack.push(...tempStack);
    console.log(stack)
}

 sortStack(stack)
