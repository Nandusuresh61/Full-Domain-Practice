// function binarySearch(arr,target){
//     let left = 0;
//     let right = arr.length-1;

//     while(left <= right){
//         let mid = Math.floor((left+right)/2);
//         if(arr[mid] == target){
//             return mid
//         }else if(arr[mid] < target){
//             left = mid+1
//         }else{
//             right = mid-1
//         }
//     }
//     return -1
// }


// console.log(binarySearch([1,2,3,4],3))
// console.log(binarySearch([2,3,4,5,6,7],9))



// function binarySearchRecusion(arr,target,left = 0,right =arr.length-1){
//     if(left >= right) return -1

//     let mid = Math.floor((left+right)/2);
//         if(arr[mid] == target){
//             return mid;
//         }else if(arr[mid] < target){
//             return binarySearchRecusion(arr,target,left=mid+1,right)
//         }else{
//             return binarySearchRecusion(arr,target,left,right = mid-1)
//         }
// }


// console.log(binarySearchRecusion([1,2,3,4],3))
// console.log(binarySearchRecusion([2,3,4,5,6,7],9))


// function fibonacci(n){
//     if(n === 0) return 0;
//     if(n=== 1) return 1;

//     return fibonacci(n-1) + fibonacci(n-2)
// }


// console.log(fibonacci(3))

// function digitSum(n){
//     if(n === 0) return 0;
//     return (n%10) + digitSum(Math.floor(n/10))
// }


// console.log(digitSum(1234))



// function palindrome(str,left = 0, right = str.length-1){
//     if(left >= right) return true;
//     if(str[left] !== str[right]) return false;
//     return palindrome(str,left+1,right-1)
// }

// console.log(palindrome ("nandu"))
// console.log(palindrome ("malayalam"))
// console.log(palindrome("qweewq"))

class Node {
    constructor(value) {
        this.value = value;
        this.next = null
    }
}


class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }
    prepend(value) {
        const node = new Node(value);
        if (!this.head) {
            this.head = node;
        } else {
            node.next = this.head;
            this.head = node;
        }
        this.size++
    }
    append(value){
        const node = new Node(value);
        if(!this.head){
            this.head = node;
        }else{
            let curr = this.head ;
            while(curr.next){
                curr = curr.next;
            }
            curr.next = node
        }
        this.size++
    }
    print() {
        let curr = this.head;
        let list = [];
        while (curr) {
            list.push(curr.value);
            curr = curr.next;
        }
        console.log(list.join(" -> "))
    }
    remove(value) {
        if (!this.head) {
            return null;
        }
        if (this.head.value === value) {
            this.head = this.head.next;
            this.size--;
        }
        let curr = this.head;
        let prev = curr.next;
        while (curr && curr.next.value !== value) {
            prev = curr
            curr = curr.next;
        }
        if (!curr) {
            console.log("value not found in the list")
            return;
        }
        prev.next = curr.next;
        this.size--
    }
    findMid() {
        let slow = this.head;
        let fast = this.head;

        while (fast && fast.next) {
            slow = slow.next;
            fast = fast.next.next;
        }

        console.log(slow.value)
    }
    removeMid() {
        let prev = null;
        let slow = this.head;
        let fast = this.head;
        while (fast && fast.next) {
            prev = slow;
            slow = slow.next;
            fast = fast.next.next;
        }
        prev.next = slow.next;
    }
    reverseList(){
        let curr = this.head;
        let prev = null;
        let next = null;

        while(curr){
            next = curr.next;
            curr.next = prev;
            prev = curr;
            curr =next;
        }
        this.head = prev
    }
}


let list = new LinkedList();

list.prepend(10)
list.prepend(20)
list.prepend(30)
list.prepend(40)
list.prepend(50)
list.prepend(60)
list.print()

list.remove(40);
list.print()
list.findMid()
list.removeMid()
list.print()
list.reverseList()
list.print()

list.append(231)
list.print()

