import React, { useRef } from 'react'

 export const RefComponent = () => {
    const inputRef = useRef(null)
    const handleFocus = () => {
        inputRef.current.focus()
        inputRef.current.style.color = "red"
    }

    const h1Ref = useRef(null);
const h1Handler = () => {
    h1Ref.current.style.color = "blue"
    
}


    return (
        <div>
            <input ref={inputRef} type="text" />
            <button onClick={handleFocus}>next</button>


            <h1 ref={h1Ref}>i am h1</h1>
            <button onClick={h1Handler}>h1 button</button>
        </div>
    )
}