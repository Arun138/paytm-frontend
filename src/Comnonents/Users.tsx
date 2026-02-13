import { useEffect, useState } from "react";
import { InputBox } from "./InputBox";
import { User } from "./User";
import axios from "axios";


export function Users() {
  const [users , setUsers ] = useState([])
  const [filter, setFilter] = useState('')
  useEffect(() => {
      axios.get('http://localhost:3000/api/v1/user/bulk?filter='+filter,{headers:{Authorization:'Bearer '+localStorage.getItem('token')}})
      .then((response)=>{
        // console.log(response);
        
        setUsers(response.data.result)
      })
  }, [filter])
  

  return (
    <>
      <div className="">
        <span className="text-lg">
          <InputBox lebel="Users" placeholder="Search users..." onChange={(e)=>{setFilter(e.target.value)}} />
        </span>
        <div className=" py-2">
          {users.map((user) => 
          
          <User user={user} key={user?.id}  />
          )}
        </div>
      </div>
    </>
  );
}
