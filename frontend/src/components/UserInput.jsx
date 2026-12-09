import React from 'react'
import { useEffect,useState } from 'react'

const UserInput = () => {
    const [Name,setName]=useState("");
    useEffect(()=>
    {
    console.log("changing",Name);
    },[Name])
  return (                                                         
    <div>
        <h3>User Input</h3>
        <input
        type="text"
        value={Name}
        onChange={(e)=>{setName(e.target.value)}}
        placeholder="please enter value"
        />
        <p> Welcome {Name}</p>
    </div>
  )
}

export default UserInput