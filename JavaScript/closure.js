function outer(){
    let val =0;
    return function innner(){
        console.log(val);
        val++
    }
}

const inc = outer();

inc()
inc()
inc()
inc()


