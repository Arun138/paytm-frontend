import { Link } from "react-router-dom";

export function BottomWarning({ title, linkName, path }) {
  return (
    <>
      <div className="pt-2 text-center text-sm">
        <span className="">{title} </span>
        <span>
          <Link to={`${path}`} className="underline ">
            {linkName}
          </Link>
        </span>
      </div>
    </>
  );
}
