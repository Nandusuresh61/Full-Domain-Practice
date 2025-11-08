class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    }
}
class linkedList{
    constructor(){
        this.head = null;
        this.size = 0;
    }
    append(value){
        let newNode = new Node(value);
        if(!this.head){
            this.head = newNode
        }else{
            let curr = this.head;
            while(curr.next){
                curr = curr.next;
            }
            curr.next = newNode;
        }
        this.size++;
    }
    prepend(value){
        let newNode =  new Node(value);
        newNode.next = this.head;
        this.head = newNode;
        this.size++
    }
    deleteNode(value){
        if(!this.head){
            return null
        }
         if(this.head.value === value){
            this.head = this.head.next;
            this.size--;
            return ;
        }
        let curr = this.head;
        while(curr.next && curr.next.value !== value){
            curr = curr.next
        }
        if(curr.next){
            curr.next = curr.next.next;
            this.size--
        }
    }
    print(){
        let curr = this.head;
        let list = [];
        while(curr){
            list.push(curr.value);
            curr = curr.next;
        }
        console.log(list)
    }
    search(value){
        let curr = this.head;
        while(curr){
            if(curr.value == value) return true
            curr = curr.next
        }
        return false
    }
    findMid(){
        if(!this.head){
            return null;
        }
        let fast = this.head;
        let slow = this.head;

        while(fast && fast.next){
            fast = fast.next.next;
            slow = slow.next
        }
        return slow.value
    }
    reverse(){
       let curr = this.head;
       let prev = null;
       let next = null;
       
       while(curr){
        next = curr.next;
        curr.next = prev;
        prev =  curr;
        curr = next;
       }
       this.head = prev
    }
    removeMid(){
        if(!this.head){
            return null;
        }
        let fast = this.head;
        let slow = this.head;
        let prev = null;

        while(fast && fast.next){
            prev = slow;
            slow = slow.next;
            fast = fast.next.next;
        }
        prev.next = slow.next       
        this.size--
    }
}

const list = new linkedList();

list.append(10)
list.append(20)
list.append(30)
list.append(40)
list.append(50)

// list.print()

// list.prepend(0)

// list.print()

// console.log(list.search(40))
// console.log(list.search(1000))

// list.deleteNode(20)
list.print()

console.log(list.findMid())
list.removeMid();
list.print()

list.reverse()
list.print()