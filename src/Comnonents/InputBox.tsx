export function InputBox({type="text",lebel,placeholder,fontWeight,onChange}:{type?:string ,lebel?:string,placeholder?:string,fontWeight?:string | "text-sm",onChange?:(e?:any)=>void}) {
    return <>
    <div className={`${fontWeight} flex flex-col gap-1 py-1 w-full`}>
        <span className="font-semibold ">{lebel} </span>
        <input onChange={onChange} type={type} placeholder={placeholder} className="border border-gray-300 rounded px-2 py-0.5"  />
    </div>
    </>
}