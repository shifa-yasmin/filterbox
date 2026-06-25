
import { useState } from "react"
import axios from "axios"
const Sifa = () => {
  const [name,setName]=useState([]);
  const [active,setActive]=useState("")
  const handle=async(type)=>{
  try{
    if(name.length===0){
      let res=await axios.get("http://localhost:3000/users")
      setName(res.data)
    }
    setActive(active===type?"":type)
  }catch(err){
       console.log(err)
  }
}
  return (
    
    <div className="flex justify-center items-center  min-h-screen bg-pink-200 ">
        <div className="bg-pink-50 p-8 rounded-3xl w-[350px] border border-pink-500">
        <div className="flex flex-col gap-4 ">
           <button onClick={()=>handle("All")} className="bg-gray-300 py-3  rounded-2xl">All</button>
           {active==="All"&&(
            <div className="flex flex-col items-center justify-center">
            {name?.map((n)=>(
            <p>{n.name}</p>
          ))}
           </div>
           )}
           <button onClick={()=>handle("Employee")} className="bg-gray-300 py-3 rounded-2xl">Employee</button>
           {active==="Employee"&&(
            <div className="flex flex-col items-center justify-center">
              {name.filter((item)=>item.role==="Employee").map((n)=>(
                <p>{n.name}</p>
              ))}
           </div>
           )}
             <button onClick={()=>handle("Teacher")} className="bg-gray-300 py-3 rounded-2xl">Teachers</button>
             {active==="Teacher"&&(
              <div className="flex flex-col items-center justify-center">
             {name.filter((item)=>item.role==="Teacher").map((n)=>(
              <p>{n.name}</p>
             ))}
             </div>
             )}
              <button onClick={()=>handle("Student")} className="bg-gray-300 py-3 rounded-2xl">Students</button>
              {active==="Student"&&(
                 <div className="flex flex-col items-center justify-center">
              {name.filter((item)=>item.role==="Student").map((n)=>(
              <p>{n.name}</p>
             ))}
             </div>
              )}
            </div>   
         </div>
        </div>
  )
}

export default Sifa