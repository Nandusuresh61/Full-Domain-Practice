let str = "nandu is  a   good boy";


function removeWhites(str,index=0,result=""){

    if(index>=str.length) return result.trim();

    let curr = str[index];
    let prev = result[result.length-1];

    if(curr === " " && prev === " "){
        return removeWhites(str,index+1,result);
    }
    return removeWhites(str,index+1,result+curr)
}

console.log(removeWhites(str))