function fetUsers(callback){
    return new Promise((resolve) =>{
        setTimeout(() => {
            resolve("user fetching some")
            callback()
        },2000)
    })
}

function fetUserDetails(callback){
    return new Promise((resolve) =>{
        setTimeout(() =>{
            resolve('user detaills fetched') 
            callback()
        },2000)
    })
}


fetUsers()
.then(()=>fetUserDetails())
.then(() => console.log("all finished"))
.catch((err) => console.log(err))