let arr = [1,3,2,4,7,6,5]

function BubbleSort(arr){
    for(let i = 0; i< arr.length; i++){
        for(let j = 0; j< arr.length; j++){
            if(arr[j]> arr[j+1]){
                [arr[j],arr[j+1]] = [arr[j+1],arr[j]]
            }
        }
    }
    return arr;
}

console.log(BubbleSort(arr))