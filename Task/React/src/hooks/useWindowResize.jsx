import { useEffect } from "react";
import { useState } from "react";

export default function useWindowResize() {

    const [size, setSize] = useState({
        height: window.innerHeight,
        width: window.innerWidth
    })

    useEffect(() => {
        const handleresize = () => {
            setSize({
                height: window.innerHeight,
                width: window.innerWidth
            })
        }
        window.addEventListener("resize",handleresize);
        return ()=> window.removeEventListener("resize",handleresize);
    },[])

    return size;
}