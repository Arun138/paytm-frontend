import { Appbar } from "../Comnonents/Appbar";
import { Balance } from "../Comnonents/Balance";
import { Users } from "../Comnonents/Users";

export function Dashboard() {
  return (
    <div className="">
      <Appbar />
      <div className="p-8 flex flex-col gap-4">
        <Balance />
        <Users />
      </div>
    </div>
  );
}
