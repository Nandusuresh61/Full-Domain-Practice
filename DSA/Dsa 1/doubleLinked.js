class Node{
    constructor(value){
        this.value = value;
        this.next = null;
        this.prev = null;
    }
}


class DoubleLinkedList{
    constructor(){
        this.head = null;
        this.tail = null;
        this.size = 0
    }
    append(value){
        const node = new Node(value)
        if(!this.head){
            this.head = this.tail = node;
        }else{
            this.tail.next = node;
            node.prev = this.tail;
            this.tail = node;
        }
        this.size++
    }
    prepend(value){
        const node = new Node(value);
        if(!this.head){
            this.head = this.tail = node;
        }else{
            node.next = this.head;
            this.head.prev = node; 
            this.head = node;
        }
        this.size++
    }
    print(){
        let curr = this.head;
        let list = [];

        while(curr){
            list.push(curr.value);
            curr = curr.next 
        }
        console.log(list.join(" <-> "))
    }
    deleteNode(value){
        if(!this.head) return null;

        let curr = this.head;

        while(curr){
            if(curr.value !== value){
                curr = curr.next;
            }else{
                if(curr === this.head){
                    this.head = this.head.next;
                    if(this.head)this.head.prev = null;
                    else this.tail = null
                    this.size--
                }else if(curr == this.tail){
                    this.tail = this.tail.prev;
                    this.tail.next = null
                }else{
                    let next = curr.next;
                    let prev = curr.prev;
                    prev.next = next;
                    next.prev = prev;
                }
                return curr.value;
                this.size--
            }
        }
        return null
    }
}

const double = new DoubleLinkedList()


double.append(10)
double.append(20)
double.append(30)
double.append(40)
double.append(50)

double.print()

double.prepend(0)
double.print()
double.deleteNode(30)
double.print()

