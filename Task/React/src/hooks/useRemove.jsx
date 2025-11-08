import { useEffect } from "react";
import { useState } from "react";

export default function useRemove(str){

    const [word,setWord] = useState('');

    useEffect(()=>{
        if(typeof str === 'string'){
            const vowelsremoved = str.replace(/[aeiouAEIOU]/g,"")
            setWord(vowelsremoved)
        }
    },[str])
    return word;
}