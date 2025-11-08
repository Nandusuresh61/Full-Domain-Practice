let arr = "nandu";



function heapify(arr,n,i){

    let largest = i;
    let left = 2 * i + 1;
    let right = 2 * i +2;

    if(left < n && arr[largest] < arr[left]){
        largest = left;
    }
    if(right < n && arr[largest] < arr[right]){
        largest = right
    }

    if(i !== largest){
        [arr[i],arr[largest]] = [arr[largest],arr[i]]
        heapify(arr,n,largest);
    }
}

function heapSort(arr){
    let newArr = arr.split("")
    let n = newArr.length;

    for(let i = Math.floor((n/2)-1);i>=0;i--){
        heapify(newArr,n,i)
    }

    for(let i = n-1; i>=0;i--){
        [newArr[0],newArr[i]] = [newArr[i],newArr[0]]   
        heapify(newArr,i,0)
    }
    return newArr.join("")
}

console.log(heapSort(arr))

console.log(heapSort("54321"))