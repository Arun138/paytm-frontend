import { useSearchParams } from "react-router-dom";
import { Button } from "../Comnonents/Button";
import { InputBox } from "../Comnonents/InputBox";
import { UserIcon } from "../Comnonents/UserIcon";
import { useState } from "react";
import axios from "axios";

export function Send() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const name = searchParams.get("name");

  const [amount, setAmount] = useState(0);
  const [status , setStatus ] = useState('')

  const sendAmount = async () => {
    await axios
      .post(
        "http://localhost:3000/api/v1/account/transfer",
        {
          to: id,
          amount: Number(amount),
        },
        {
          headers: { Authorization: "Bearer " + localStorage.getItem("token") },
        },
      )
      .then((res) => {
        setAmount(0)
        setStatus(res.data.message)

      })
      .catch((err) => {console.log(err?.response?.message)
    setStatus('Transaction failed')}
    );
  };

  return (
    <div className="bg-gray-200  w-screen h-screen flex justify-center items-center">
      <div className="w-72 bg-white rounded-lg shadow-lg flex flex-col items-center p-8 ">
        <p className="font-bold text-2xl">Send Money</p>
        <div className="mt-4 text-sm  w-full
         h-5 text-center items- ">
          <p>{status}</p>
        </div>

        <div className="w-full mt-6">
          <span className="flex items-center gap-3">
            <UserIcon name={"A"} />
            <p className="font-bold text-lg">{name}</p>
          </span>
          <div className=" text-xs pt-2 w-full">
            <InputBox
              lebel="Amount (in Rs)"
              placeholder="Amount"
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <Button title="Initiate Transfer" onClick={() => sendAmount()} />
        </div>
      </div>
    </div>
  );
}
