import React from "react";

function ImageComponent({style,imageUrl,outStyle}) {
    return(
        <div style={outStyle}>
            <img src={content} alt="image" style={style}/>
        </div>
    )
}

export default ImageComponent