import React from "react"
import { Form, Link ,useParams} from 'react-router-dom';
import { useState } from "react";
import { Eye,EyeOff } from "lucide-react";
export default function Listdetail(){
    
    const{name}=useParams();
    const[items,setItems]=useState([])
    const[newItem,setnewItem]=useState("")

    const addItem=()=>{
        if(newItem.trim()==="")return
        setItems([...items,newItem])
        setnewItem("")
    }

    return(
        <div className="p-6 min-h-screen w-screen bg-gradient-to-br from-orange-100 to-white">
        <Link to="/" className="text-blue-500 hover:underline">Back</Link>
        <h2 className="text-2xl font-black text-black mb-4">{name} Tasks</h2>

        {/* Rendering existing items */}
        <div className="space-y-2 flex-row flex-wrap mb-4 flex">
            {items.map((item,idx)=>(
                <div>

                    <div key={idx} className="bg-black m-4  h-50 w-50">
                        {item}
                    </div>
                </div>
            ))}
        </div>

        {/* adding new item */}

        <div className="flex items-center space-x-2">
            <input
            type="text"
            placeholder="Add new Task"
            className="flex-1 w-sm border-black p-2 text-black rounded"
            value={newItem}
            onChange={(e)=>setnewItem(e.target.value)}
            />
        </div>

        <button
        onClick={addItem}
        className="bg-blue-600 text-white p-4 py-2 rounded hover:bg-blue-800"
        >
            +
        </button>
        </div>
    )
}

