// class Node{
//     constructor(value){
//         this.value = value;
//         this.next = null
//     }
// }

// class LinkedList{
//     constructor(){
//         this.head = null;
//         this.size = 0;
//     }
//     append(value){
//         let newNode = new Node(value);
//         if(!this.head){
//             this.head = newNode;
//         }else{
//             let curr = this.head;
//             while(curr.next){
//                 curr = curr.next;
//             }
//             curr.next = newNode
//         }
//         this.size++
//     }
//     prepend(value){
//         let newNode = new Node(value);
//         newNode.next = this.head;
//         this.head = newNode
//         this.size++
//     }
//     deleteNode(value){
//         if(!this.head) return;

//         if(this.head.value == value){
//             this.head = this.head.next;
//             this.size--
//             return ;
//         }

//         let curr = this.head;
//         while(curr.next && curr.next.value !== value){
//             curr = curr.next
//         }
//         if(curr.next){
//             curr.next = curr.next.next;
//             this.size--
//             return ;
//         }
//     }
//     removeMid(){
//         if(!this.head) return null;
//         let fast = this.head;
//         let slow = this.head;
//         let prev = null;

//         while(fast && fast.next){
//             prev = slow;
//             fast = fast.next.next;
//             slow = slow.next;
//         }
//         prev.next = slow.next;
//     }
//     findMid(){
//         if(!this.head) return null;
//         let fast = this.head;
//         let slow = this.head;

//         while(fast && fast.next){
//             fast = fast.next.next;
//             slow = slow.next;
//         }
//         console.log(slow.value);
//     }
//     print(){
//         let curr = this.head;
//         let list = [];
//         while(curr){
//             list.push(curr.value)
//             curr = curr.next
//         }
//         console.log(list.join('->'))
//     }
//     reverseList(){
//         let curr = this.head;
//         let prev = null;
//         let next = null;

//         while(curr){
//             next = curr.next;
//             curr.next = prev
//             prev = curr
//             curr = next
//         }
//         this.head = prev
//     }
// }

// const list = new LinkedList();


// list.append(10)
// list.append(20)
// list.append(30)
// list.print()
// // list.prepend(0)
// // list.print()
// // list.deleteNode(30)
// // list.print()

// // list.findMid()
// // list.removeMid();
// // list.print()


// list.reverseList()
// list.print()

// class Node{
//     constructor(value){
//         this.value = value;
//         this.next = null
//     }
// }

// class linkedList{
//     constructor(){
//         this.head = null;
//         this.size = 0;
//     }
//     append(value){
//         let newNode = new Node(value)
//         if(!this.head){
//             this.head = newNode;
//         }else{
//             let curr = this.head;
//             while(curr.next){
//                 curr = curr.next;
//             }
//             curr.next = newNode;
//         }
//         this.size++
//     }
//     prepend(value){
//         let newNode = new Node(value);
//         newNode.next = this.head
//         this.head = newNode;
//         this.size++
//     }
//     print(){
//         let curr = this.head;
//         let list = [];

//         while(curr){
//             list.push(curr.value);
//             curr = curr.next;
//         }
//         console.log(list.join('->'))
//     }
//     removeNode(value){
//         if(!this.head){
//             return null;
//         }
//         if(this.head && this.head.value === value){
//             this.head = this.head.next;
//             this.size--
//             return ;
//         }
//         let curr = this.head;
//         while(curr.next && curr.next.value !== value){
//             curr = curr.next;
//         }
//         if(curr.next){
//             curr.next = curr.next.next;
//             this.size--
//         }
//     }
// }

// const list = new linkedList();

// list.append(10)
// list.append(20)
// list.append(30)
// list.print()
// list.prepend(0)
// list.print()

// list.removeNode(20)
// list.print()



// class Node{
//     constructor(value){
//         this.value = value;
//         this.next = null;
//     }
// }

// class LinkedList{
//     constructor(){
//         this.head = null;
//         this.size = 0;
//     }
//     append(value){
//         let node = new Node(value);
//         if(!this.head){
//             this.head = node
//         }else{
//             let curr = this.head;
//             while(curr.next){
//                 curr = curr.next;
//             }
//             curr.next = node;
//         }
//         this.size++
//     }
//     prepend(value){
//         let node = new Node(value);
//         node.next = this.head;
//         this.head = node;
//         this.size++
//     }
//     print(){
//         let curr = this.head;
//         let list = [];
//         while(curr){
//             list.push(curr.value);
//             curr = curr.next;
//         }
//         console.log(list.join(' -> '))
//     }
//     deleteNode(value){
//         if(!this.head){
//             return;
//         }
//         if(this.head.value === value){
//             this.head = this.head.next
//             this.size--
//             return 
//         }
//         let curr = this.head ;
//         while(curr.next && curr.next.value !== value){
//             curr = curr.next;
//         }
//         if(curr.next){
//             curr.next = curr.next.next;
//             this.size--
//         }
//     }
//     removeMid(){
//         let fast = this.head;
//         let slow = this.head;
//         let prev = null
//         while(fast && fast.next){
//             prev = slow;
//             slow = slow.next;
//             fast = fast.next.next;
//         }
//         prev.next = slow.next;
//         this.size--
//     }
//     reverseList(){
//         let curr = this.head;
//         let prev = null;
//         let next = null
//         while(curr){
//             next = curr.next;
//             curr.next = prev;
//             prev = curr;
//             curr = next 
//         }
//         this.head = prev.next;
//     }
// }

// const list = new LinkedList();

// list.append(10)
// list.append(20)
// list.append(30)
// list.append(40)
// list.append(50)

// list.print()

// list.removeMid();
// list.print()


// // list.deleteNode(20)

// // list.print()
// list.reverseList()
// list.print()




class Node {
    constructor(value) {
        this.value = value;
        this.prev = null;
        this.next = null;
    }
}
class Double {
    constructor() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }
    append(value) {
        let node = new Node(value);
        if (!this.head) {
            this.head = this.tail = node;
        } else {
            this.tail.next = node;
            node.prev = this.tail;
            this.tail = node
        }
        this.size++
    }
    prepend(value) {
        const node = new Node(value);
        if (!this.head) {
            this.head = this.tail = node;
        } else {
            node.next = this.head;
            this.head.prev = node;
            this.head = node;
        }
        this.size++
    }
    print() {
        let curr = this.head;
        let list = []
        while (curr) {
            list.push(curr.value);
            curr = curr.next;
        }
        console.log(list.join(' <-> '))
    }
    deleteNode(value) {
        if (!this.head) return null;

        let curr = this.head

        while (curr) {
            if (curr.value !== value) {
                curr = curr.next;
            } else {
                if (curr === this.head) {
                    let next = curr.next;
                    this.head = next;
                    if (this.head) this.head.prev = null;
                    else this.tail = null;
                } else if (curr === this.tail) {
                    let prev = curr.prev;
                    prev.next = null;
                    this.tail = prev;
                } else {
                    let prev = curr.prev;
                    let next = curr.next;
                    prev.next = next;
                    next.prev = prev
                }
                this.size--
                return curr.value
            }

        }
        return null
    }
}


const double = new Double()



double.append(20)
double.append(30)
double.append(40)
double.append(50)


double.print();
double.prepend(10)

double.print()


double.deleteNode(20)

double.print()