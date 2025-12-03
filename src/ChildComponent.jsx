import React from "react";

const ChildComponent = ({count, setCount}) => {
    console.log(count)
    return (
        <div>
            {count}
            

            <button onClick={() => setCount(count + 6)}>child update</button>
        </div>
    )
}
export default ChildComponent