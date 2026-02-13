import { useNavigate } from "react-router-dom";
import { Button } from "./Button";
import { UserIcon } from "./UserIcon";

export function User({ user }) {
  const navigate = useNavigate();

  return <>
   <div className=" flex justify-between border border-gray-200 py-2 px-3 my-2 ">
    <div className=" flex items-center gap-2">
      <UserIcon name={user.firstName} />
      <p>
        {user.firstName} {user.lastName}{" "}
      </p>
      <p className="text-xs">({user.username}) </p>
      <p className="text-xs">({user.id}) </p>
    </div>
    <div className="w-32">
      <Button
        title="Send Money"
        onClick={() => {
          navigate(`/send?id=${user.id}&name=${user.firstName}`);
        }}
      />
    </div>
  </div>
  </>
  ;
}
