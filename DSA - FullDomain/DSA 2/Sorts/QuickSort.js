let arr = [234,56,343,465,33,53,2343,433,45,3]

function QuickSort(arr){
    if(arr.length === 0) return arr
    let pivot = arr[arr.length-1];
    let left = [];
    let right = [];
    for(let i =0 ; i <arr.length-1; i++){
        if(arr[i] < pivot){
            left.push(arr[i]);
        }else{
            right.push(arr[i]);
        }
    }
    return [...QuickSort(left),pivot,...QuickSort(right)]
}

console.log(QuickSort(arr))