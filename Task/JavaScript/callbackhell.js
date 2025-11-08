function getPost(callback){
    setTimeout(() =>{
        console.log("post fetch success");
        callback()
    },2000)
}

function getLikes(callback){
    setTimeout(()=>{
        console.log("Likes fetched success")
        callback();
    },2000)
}

function getComment(callback){
    setTimeout(() =>{
        console.log("comment fetch success");
        callback();
    },2000)
}






getPost(()=>{
    getLikes(() =>{
        getComment(()=>{
            console.log("all task finished")
        })
    })
})