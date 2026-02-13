import { useState } from "react";
import { BottomWarning } from "../Comnonents/BottomWarning";
import { Button } from "../Comnonents/Button";
import { Heading } from "../Comnonents/Heading";
import { InputBox } from "../Comnonents/InputBox";
import { SubHeading } from "../Comnonents/SubHeading";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export function Signin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
    const [status, setStatus] = useState("");


  const signin = async () => {
    await axios
      .post("http://localhost:3000/api/v1/user/signin", {
        username,
        password,
      })
      .then((response) => {
        const token = response.data?.token
        localStorage.setItem('token',token)
        setStatus('200')

        navigate('/')
      })
      .catch((err) => {
        if (err.response) {
          setStatus(err.response?.data?.message);
        } else {
          console.log("Network error:", err);
        }
      });
  };

  return (
    <>
      <div className="bg-gray-200 p-4 w-screen h-screen flex flex-col justify-center items-center ">
        <div className=" w-72 text-center h-12 text-xs flex flex-col">
        {status === "200" ? (
          <span>Login successful </span>
        ) : (
          <span>{status}</span>
        )}
      </div>
        <div className="bg-white rounded-md w-64 p-3 pt-5 ">
          <Heading title={"Sign in"} />
          <SubHeading title={"Enter your information to sign in"} />
          <div className="pt-4">
            <InputBox lebel="Username" placeholder="john_doe" onChange={(e)=>{setUsername(e.target.value)}} />
            <InputBox type="password" lebel="Password" placeholder="12345678" onChange={(e)=>{setPassword(e.target.value)}} />
            <Button title="Sign in" onClick={()=> signin()} />
            <BottomWarning
              title="Doesn't have an account?"
              linkName="Sign up"
              path={'/signup'}
            />
          </div>
        </div>
      </div>
    </>
  );
}
