import { UserIcon } from "./UserIcon";

export function Appbar() {
  return (
    <>
      <div className="flex justify-between  items-center py-1 px-4 shadow">
        <span>PayTM App</span>
        <div className="flex items-center gap-2">
          <p>Hello</p>
          <UserIcon name="U" />
        </div>
      </div>
    </>
  );
}
