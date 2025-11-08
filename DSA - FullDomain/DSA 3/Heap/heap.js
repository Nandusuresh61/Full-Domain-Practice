class MaxHeap {
    constructor() {
        this.heap = [];
    }
    insert(value) {
        this.heap.push(value);
        this.heapifyUp();
    }
    remove() {
        if (this.heap.length === 0) return;
        if (this.heap.length === 1) return this.heap.pop()
        let popped = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.heapifyDown(0);
        return popped;
    }
    getParent(index) {
        return Math.floor((index - 1) / 2);
    }
    getLeft(index) {
        return 2 * index + 1
    }
    getRight(index) {
        return 2 * index + 2
    }
    swap(i, j) {
        return [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]]
    }
    heapifyUp() {
        let index = this.heap.length - 1;
        while (index > 0 && this.heap[index] > this.heap[this.getParent(index)]) {
            this.swap(index, this.getParent(index));
            index = this.getParent(index);
        }
    }
    heapifyDown(index) {
        let largest = index;

        let left = this.getLeft(index);
        let right = this.getRight(index);
        if (left < this.heap.length && this.heap[left] > this.heap[largest]) {
            largest = left;
        }
        if (right < this.heap.length && this.heap[right] > this.heap[largest]) {
            largest = right;
        }

        if(index !== largest){
            this.swap(index,largest);
            this.heapifyDown(largest);
        }
    }
    printHeap(){
        console.log(this.heap)
    }
}

const heap = new MaxHeap();

heap.insert(10)
heap.insert(243)
heap.insert(124)
heap.insert(424)


heap.printHeap()

heap.remove();
heap.printHeap()
