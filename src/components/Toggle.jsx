import { useState } from "react";



//  export function Toggle() {
//   const [isVisible, setIsVisible] = useState(false);

//   function handleToggle() {
//     setIsVisible(!isVisible); // toggle true/false
//   }

//   return (

//     
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h2>Toggle Display Example</h2>
//       <button onClick={handleToggle}>
//         {isVisible ? "Hide Text" : "Show Text"}
//       </button>

//       {/* Conditional Rendering */}
//       {isVisible && <p>This text appears when you click "Show".</p>}
//     </div>
//   );

  
// }

// export default Toggle;



export function Toggle() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {/* Toggle Button */}
      <button
        onClick={toggleMenu}
        style={{
          background: "#007bff",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        {isOpen ? "Close Menu" : "Open Menu"}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          style={{
            marginTop: "15px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            width: "200px",
            margin: "15px auto",
            textAlign: "left",
            background: "#f9f9f9",
           
          }}
        >
          <ul style={{ listStyle: "none", padding: "10px", margin: 0 }}>
            <li style={{ padding: "8px 10px", cursor: "pointer" }}>Home</li>
            <li style={{ padding: "8px 10px", cursor: "pointer" }}>About</li>
            <li style={{ padding: "8px 10px", cursor: "pointer" }}>Services</li>
            <li style={{ padding: "8px 10px", cursor: "pointer" }}>Contact</li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default Toggle;



