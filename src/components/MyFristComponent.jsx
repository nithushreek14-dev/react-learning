
import { useState } from "react"
import "./MyFristCss.css"


function MyFristComponent() {
    const [display, setDisplay] = useState(false)
    console.log(!display)

function handleDisply(){
    setDisplay(!display)
}

    return (
        <div>
            {display ?
            <div style={{
                height: 100,
                width: 100,
                border: "1px solid",
                backgroundColor: "yellow"
            }}></div>

            :

            <div style={{
                height: 100,
                width: 100,
                border: "1px solid",
                backgroundColor: "red"
            }}></div>}

            <button onClick={handleDisply}>Toggle</button>
        </div>

    )
}
export default MyFristComponent






