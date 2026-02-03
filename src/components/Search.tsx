import { use, useState } from "react";


type SearchBarProps = {
    placeholder?: string
    onSearch?: (value: string) => void
}

export default function Search({
    placeholder = "Search...",
    onSearch,
}: SearchBarProps) {
    const [value, setValue] = useState("");

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const newValue = e.target.value
        setValue(newValue)
        onSearch?.(newValue)
    }

    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="flex justify-end gap-2">
                <input
                    placeholder={placeholder}
                    value={value}
                    onChange={handleChange}
                    className=" 
                        w-64
                        rounded-lg
                        border border-slate-300
                        px-4 py-2
                        focus:outline-none
                        focus:ring-2
                        focus:ring-blue-500/40"
                    type="text" />
                <button className="
                    px-4 py-2
                    rounded-lg
                    bg-slate-900
                    text-white
                    hover:bg-slate-800
                    transition
                    "
                >GO</button>
            </div>
        </div >
    )
}   