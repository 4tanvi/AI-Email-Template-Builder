import { Input } from "postcss";
import React from "react";

function InputStyleField({label,value,onHandleStyleChange,type='px'}){
    
    const FormattedValue=(value)=>{
        return Number(value_.toString().replace(type,''));
    }
    return(
        <div>
            <label>{label}</label>
            <div className="flex">
            <Input value={FormattedValue(value)}
                onChange={(e)=>onHandleStyleChange(e.target.value+type)}
            />
            <h2 className="p-1.5 bg-gray-100 rounded-r-lg -ml-2">{type}</h2>
            </div>
        </div>
    )
}

export default InputStyleField