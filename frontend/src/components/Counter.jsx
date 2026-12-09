import {useEffect, useState} from "react";
import { Button } from "./ui/button";
function Counter()
{
    const [count,setcount]=useState(0);
    function increase()
    {
        setcount(count+1);
    }
    function decrease()
    {
        setcount(count-1);
    }
    useEffect(()=>{
        console.log("count is updated");
    },[count])

    return(
<>
<h1> Counter App </h1>
<h2>{count}</h2>
<Button onClick={increase}>Increase</Button>
<Button onDoubleClick={decrease}>Decrease</Button>

</>
    )
}
export default Counter