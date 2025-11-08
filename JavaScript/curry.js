function sum(x){
    return function (y){
        return function(z){
            return x+y+z
        }
    }
}


console.log(sum(7)(34)(12))