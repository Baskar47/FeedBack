import { useEffect, useState } from "react";
function DashBoard(){

    const[user,setUser]=useState([])

    useEffect(()=>{

        fetch('http://localhost:5000/api/feedback/get')
        .then((res)=>res.json())
        .then((data)=>setUser(data.data))

        
    },[user])
    return(

        <div>
           
       <table className="Table" >
            <thead className="Table-head"  >
                <tr >
                <th>Name</th>
                <th>Rating</th>
                <th>Comments</th>
                </tr>
            </thead>
            <tbody>
                
                    {user.map((item)=>(
                        <tr  key={item._id}>
                        <td>{item.name}</td>
                        <td>{item.rating}</td>
                        <td>{item.comments}</td>
                      </tr>
                    ))}
            </tbody>
           </table>



        </div>
    )
}
export default DashBoard;