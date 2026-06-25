import  { useState } from 'react'
import axios from "axios"
const Home = () => {
    const [user,setUser]=useState([])
        axios.get("http://localhost:3000/users")
       .then(res=>{
        console.log(res.data);
        setUser(res.data)
       }).catch(err=>{
        console.log(err)
       })
  return (
    <>
     <div>
        <h1>filter</h1>   
     {user?.map((n)=>(
        <p key={n.id}>{n.name}</p>
     ))} 
     </div>
     <div>
     <h1>students</h1>
    {user?.filter((n)=>n.role==="Student")
    .map((e)=>(
     <p key={e.id}>{e.name}</p>
   ))}
     </div>
     <div>
        <h1>Employee</h1>
        {user?.filter((n)=>n.role==="Employee").map((n)=>(
            <p>{n.name}</p>
        ))}
     </div>
    </>
   
  )
}

export default Home