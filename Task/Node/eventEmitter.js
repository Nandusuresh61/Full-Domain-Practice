import { EventEmitter} from 'events';

const emiter = new EventEmitter();

emiter.on('greet',(name)=>{
    console.log("good morning",name);
})

emiter.emit('greet',"nandu")