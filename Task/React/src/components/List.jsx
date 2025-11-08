import { useState } from "react"

export default function List(){

    const data = [
        {id:1,name:"nandu"},
        {id:2,name:"aswin"},
        {id:3,name:"hari"}
    ]

    const [details,setDetails] = useState(data);

    return (
        <>
        {
            details.map((data) => (
                <input key={data.id} onChange={(e) => {setDetails(...details,dname:e.target.value)}} type="text" value={data.name} />
            ))
        }
        
        
        </>
    )
}