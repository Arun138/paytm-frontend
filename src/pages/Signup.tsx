import { useState } from "react";
import { BottomWarning } from "../Comnonents/BottomWarning";
import { Button } from "../Comnonents/Button";
import { Heading } from "../Comnonents/Heading";
import { InputBox } from "../Comnonents/InputBox";
import { SubHeading } from "../Comnonents/SubHeading";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export function Signup() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");

  const signup = async () => {
    await axios
      .post("http://localhost:3000/api/v1/user/signup", {
        username,
        firstName,
        lastName,
        password,
      })
      .then((response) => {
        setStatus(response?.data?.status);
        navigate('/signin')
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
    <div className="bg-gray-200 p-4 w-screen h-screen flex flex-col justify-center items-center ">
      <div className=" w-72 text-center h-12 text-xs flex flex-col">
        {status === "200" ? (
          <span>Sign up successful </span>
        ) : (
          <span>{status}</span>
        )}
      </div>
      <div className="bg-white rounded-md w-64 p-3 pt-5 ">
        <Heading title={"Sign up"} />
        <SubHeading title={"Enter your information to create an account"} />
        <div className="pt-4 text-sm">
          <InputBox
            lebel="First Name"
            placeholder="John"
            onChange={(e) => {
              setFirstName(e.target.value);
            }}
          />
          <InputBox
            lebel="Last Name"
            placeholder="Doe"
            onChange={(e) => setLastName(e.target.value)}
          />
          <InputBox
            lebel="Username"
            placeholder="john_doe"
            onChange={(e) => setUsername(e.target.value)}
          />
          <InputBox
            type="password"
            lebel="Password"
            placeholder="12345678"
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button title="Sign up" onClick={() => signup()} />
          <BottomWarning
            title="Already have an account?"
            linkName="Sign in"
            path={"/signin"}
          />
        </div>
      </div>
    </div>
  );
}
