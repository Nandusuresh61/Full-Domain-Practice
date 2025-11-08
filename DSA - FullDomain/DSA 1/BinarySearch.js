let arr = [1,2,3,4,5,6];
let target = 4;
function binarySearch(arr,target){
    let left = 0;
    let right = arr.length-1;
    while(left <= right){
        let mid = Math.floor((left+right)/2);

        if(arr[mid] === target){
            return mid;
        }else if(arr[mid] < target){
            left = mid +1;
        }else{
            right = mid-1;
        }
    }
    return -1
};

console.log(binarySearch(arr, target))
console.log(binarySearch(arr, 7))


console.log("-------- using recursion");

function binarySearchUsingRecursion(arr,target,left = 0,right = arr.length-1){
    if(left > right) return -1
    let mid = Math.floor((left+right)/2);

    if(arr[mid] === target){
        return mid;
    }else if(arr[mid] < target){
        return binarySearchUsingRecursion(arr,target,mid+1,right)
    }else{
        return binarySearchUsingRecursion(arr,target,left,mid-1);
    }
}

console.log(binarySearchUsingRecursion(arr, target))
console.log(binarySearchUsingRecursion(arr, 11))