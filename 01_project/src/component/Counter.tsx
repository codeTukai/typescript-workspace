import { useState } from "react"


export function Counter(){

    const [count, setCount] = useState<number | string>("")
    return(
        <>
        <p>ordered: {count}</p>
        <button onClick={()=>setCount((c:any)=>c+1)}>
            add one more
        </button>
        </>
    )
}