export function Button({title,onClick}:{title:string,onClick?:()=>void}){
    return <>
    <div className="py-1">
        <button className="bg-black text-white w-full
        rounded-lg text-sm p-2 cursor-pointer" onClick={onClick}>{title}</button>
    </div>
    </>
}