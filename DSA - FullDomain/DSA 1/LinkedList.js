class Node {
    constructor(value) {
        this.value = value;
        this.next = null
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0
    }
    append(value) {
        const node = new Node(value);
        if (!this.head) {
            this.head = node;
        } else {
            let curr = this.head;
            while (curr.next) {
                curr = curr.next;
            }
            curr.next = node;
        }
        this.size++
    }
    prepend(value) {
        const node = new Node(value);
        node.next = this.head;
        this.head = node;
        this.size++;
    }
    print() {
        let list = [];
        let curr = this.head;
        while (curr) {
            list.push(curr.value);
            curr = curr.next;
        }
        console.log(list.join(" -> "));
    }
    remove(value) {
        if (!this.head) {
            return;
        }
        if (this.head.value === value) {
            this.head = this.head.next;
            this.size--;
            return;
        }
        let curr = this.head;
        while (curr.next && curr.next.value !== value) {
            curr = curr.next;
        }
        if (curr.next) {
            curr.next = curr.next.next;
        }
    }
    findMid(){
        let slow = this.head;
        let fast = this.head;
        while(fast.next){
            fast = fast.next.next;
            slow = slow.next;
        }
        console.log(slow.value)
    }
    removeMid(){
        let slow = this.head;
        let fast = this.head;
        let prev = null; 

        while(fast.next){
            prev = slow;
            slow = slow.next;
            fast = fast.next.next;
        }
        prev.next = slow.next;
    }
    reverseList(){
        let prev = null;
        let curr = this.head;

        while(curr){
            let next = curr.next; 
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        this.head = prev
    }
}



const list = new LinkedList();

list.append(10)
list.append(90)
list.append(30)

list.print();


list.prepend(24)
list.prepend(78)
list.prepend(23)
list.print()

list.remove(78)
list.print()

list.findMid()

list.removeMid()

list.print()

list.reverseList()

list.print() 