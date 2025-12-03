import { useState } from "react";
import ChildComponent from "../ChildComponent";

 export function Counter() {

    const [count, setCount] = useState(0)
    console.log(count)

return(
    <div>
      <ChildComponent count={count} setCount={setCount}/>
        <h1>{count}</h1>
        <button onClick={() => setCount(count + 1)}>Increase</button>
        <button onClick={() => setCount(count - 1)}>Decrease</button>
        <button onClick={() => setCount(0)}>Reset</button>
    </div>
)

}





// export function Counter() {
//   // Step 1: Declare state variable
//   const [count, setCount] = useState(0);

//   // Step 2: Create event handlers
//   const increment = () => setCount(count + 1);
//   const decrement = () => setCount(count - 1);
//   const reset = () => setCount(0);

//   // Step 3: Return JSX
//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h1>React Counter App</h1>
//       <h2>{count}</h2>

//       <div style={{ marginTop: "20px" }}>
//         <button
//           onClick={decrement}
//           style={{
//             padding: "10px 20px",
//             margin: "5px",
//             backgroundColor: "#dc3545",
//             color: "white",
//             border: "none",
//             borderRadius: "8px",
//             cursor: "pointer",
//           }}
//         >
//           -
//         </button>

//         <button
//           onClick={reset}
//           style={{
//             padding: "10px 20px",
//             margin: "5px",
//             backgroundColor: "#6c757d",
//             color: "white",
//             border: "none",
//             borderRadius: "8px",
//             cursor: "pointer",
//           }}
//         >
//           Reset
//         </button>

//         <button
//           onClick={increment}
//           style={{
//             padding: "10px 20px",
//             margin: "5px",
//             backgroundColor: "#28a745",
//             color: "white",
//             border: "none",
//             borderRadius: "8px",
//             cursor: "pointer",
//           }}
//         >
//           +
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Counter;




