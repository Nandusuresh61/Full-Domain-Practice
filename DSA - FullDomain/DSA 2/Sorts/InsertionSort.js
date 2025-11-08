let arr = [1,5,6,4,2,3]


function insertionSort(arr){
    for(let i = 1; i< arr.length; i++){
        let key  = arr[i];
        let j = i;
        while(j>=0 && key < arr[j-1]){
            arr[j] = arr[j-1];
            j--
        }
        arr[j] = key
    }
    return arr
}

console.log(insertionSort(arr))