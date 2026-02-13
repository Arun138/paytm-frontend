import axios from "axios";
import { useEffect, useState } from "react";

export function Balance() {
  const [balance , setBalance ] = useState(0)
  
  useEffect(() => {
    axios.get(
      "http://localhost:3000/api/v1/account/balance",
      { headers: { Authorization:"Bearer "+ localStorage.getItem("token") } },
    ).then((res)=>{
      setBalance(res.data.balance)
    })
    
  }, [])
  
  return (
    <>
      <div className="flex items-center gap-2 ">
        <span className="font-bold text-lg">Your balance :</span>
        <span className="font-semibold">Rs. {balance}</span>
      </div>
    </>
  );
}
