import React, { useEffect, useState } from 'react'



// 2 methods
// const Form = () => {

//     const [userName, setUsername] = useState("")
//     const [password, setPassword] = useState("")

//     console.log(userName)
//     console.log(password)

//     function handleSubmit() {
//         alert("data sunmitted successfully")
//     }

//     return (
//         <div>
//             <form action="">
//                 <lable htmlFor="">Username</lable>
//                 <input type="text" onChange={(e) => setUsername(e.target.value)}></input>

//                 <lable htmlFor="">Password</lable>
//                 <input type="text" onChange={(e) => setPassword(e.target.value)}></input>

//                 <button onClick={handleSubmit}>submit</button>
//             </form>
//         </div>
//     )
// }

// export default Form





const Form = () => {
    const [formData, setFormdata] = useState({
        usaername: "",
        password: "",
        age: "",
        mail: "",
    })

    console.log(formData)
    function handleChange(e) {
        console.log(e.target.name, e.target.value)

        setFormdata({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    function handleSubmit() {
        alert("data submitted successfully")
    }


    function fechData(){
      console.log("hi")
    }

    


    useEffect(() => {
      fechData()
    }, [formData.password])


    return (
        <div>
            <form action="">
                <label htmlFor="">Username</label>
                <input type='text' name='username' onChange={handleChange} />

                <label htmlFor="">Password</label>
                <input type='text' name='password' onChange={handleChange} />

                <label htmlFor="">age</label>
                <input type='text' name='age' onChange={handleChange} />

                <label htmlFor="">email</label>
                <input type='text' name='mail' onChange={handleChange} />

                <button onClick={handleSubmit}>submit</button>

            </form>
        </div>
    )

}
export default Form




// function Form() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");

//   //  Handle form submission
//   function handleSubmit(event) {
//     event.preventDefault(); // prevent page reload
//     console.log("Form Submitted!");
//     console.log("Name:", name);
//     console.log("Email:", email);
//   }

//   //  Handle clear button
//   function handleClear() {
//     console.log("Form Cleared!");
//     setName("");
//     setEmail("");
//   }

//   return (
//     <div style={{ margin: "30px", fontFamily: "Arial" }}>
//       <h2>React Form Example (Console Log)</h2>

//       {/* onSubmit */}
//       <form onSubmit={handleSubmit}>
//         {/* onChange for inputs */}
//         <div>
//           <label>Name: </label>
//           <input
//             type="text"
//             placeholder="Enter your name"
//             value={name}
//             onChange={(e) => {
//               setName(e.target.value);
//               console.log("Name Changed:", e.target.value);
//             }}
//           />
//         </div>

//         <div style={{ marginTop: "10px" }}>
//           <label>Email: </label>
//           <input
//             type="email"
//             placeholder="Enter your email"
//             value={email}
//             onChange={(e) => {
//               setEmail(e.target.value);
//               console.log("Email Changed:", e.target.value);
//             }}
//           />
//         </div>

//         <div style={{ marginTop: "15px" }}>
//           <button type="submit">Submit</button>
//           {/* onClick */}
//           <button type="button" onClick={handleClear} style={{ marginLeft: "10px" }}>
//             Clear
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }

// export default Form;



// (counter, toggle, input, form)

// function Form() {
//   // Counter state
//   const [count, setCount] = useState(0);

//   // Toggle state
//   const [isVisible, setIsVisible] = useState(true);

//   // Input state
//   const [name, setName] = useState("");

//   // Form state
//   const [email, setEmail] = useState("");

//   // Form submit handler
//   const handleSubmit = (e) => {
//     e.preventDefault(); // prevents page reload
//     alert(`Form submitted!\nEmail: ${email}`);
//   };

//   return (
//     <div style={{ textAlign: "center", marginTop: "40px", fontFamily: "Arial" }}>
//       <h1>React useState & Event Handlers Demo</h1>

//       {/* ---------------- Counter Section ---------------- */}
//       <div style={{ margin: "20px" }}>
//         <h2> Counter</h2>
//         <h3>{count}</h3>
//         <button onClick={() => setCount(count + 1)}>Increase</button>{" "}
//         <button onClick={() => setCount(count - 1)}>Decrease</button>{" "}
//         <button onClick={() => setCount(0)}>Reset</button>
//       </div><br></br><br></br>

//       {/* ---------------- Toggle Section ---------------- */}
//       <div style={{ margin: "20px" }}>
//         <h2> Toggle Display</h2>
//         <button onClick={() => setIsVisible(!isVisible)}>
//           {isVisible ? "Hide" : "Show"} Text
//         </button>
//         {isVisible && <p>This text is now visible!</p>}
//       </div><br></br><br></br>
      

//       {/* ---------------- Input Section ---------------- */}
//       <div style={{ margin: "20px" }}>
//         <h2> onChange Example</h2>
//         <input
//           type="text"
//           placeholder="Enter your name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />
//         <p>Hello, {name || "type your name above"} </p>
//       </div><br></br><br></br>

//       {/* ---------------- Form Section ---------------- */}
//       <div style={{ margin: "20px" }}>
//         <h2> onSubmit Example</h2>
//         <form onSubmit={handleSubmit}>
//           <input
//             type="email"
//             placeholder="Enter your email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />{" "}
//           <button type="submit">Submit</button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Form;
