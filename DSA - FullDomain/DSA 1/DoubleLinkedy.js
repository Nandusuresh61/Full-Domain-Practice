class Node{
    constructor(value){
        this.value = value;
        this.prev = null;
        this.next = null;
    }
}

class DoubleLinkedy{
    constructor(){
        this.head = null;
        this.tail = null;
        this.size = 0;
    }
    append(value){
        const node = new Node(value);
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
            node.next = this.head
            this.head.prev = node;
            this.head = node
        }
        this.size++
    }
    remove(value){
        if(!this.head){
            return;
        }
        let curr = this.head;

        if(curr.value === value){
            this.head = curr.next;
            if(this.head) this.head.prev = null;
            this.size--;
            return;
        }

        while(curr &&    curr.value !== value){
            curr = curr.next  
        }
        if(!curr) return ;
        if(curr.next) curr.next.prev = curr.prev;
        if(curr.prev) curr.prev.next = curr.next;
        this.size--
    }
    print(){
        let list = [];
        let curr = this.head;
        while(curr){
            list.push(curr.value);
            curr = curr.next;
        }
        console.log(list.join(" <-> "))
    }
}



const dl = new DoubleLinkedy();


dl.append(10)
dl.append(30)
dl.append(49)

dl.print();
dl.prepend(59)
dl.prepend(49)
dl.prepend(298)

dl.print()

  

dl.remove(30)

dl.print() 