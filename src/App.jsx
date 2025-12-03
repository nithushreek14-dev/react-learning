// import { lazy, Suspense, useCallback, useMemo, useRef, useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import MyFristComponent from './components/MyFristComponent'
// import { Counter } from './components/Counter'
// import { Toggle } from './components/Toggle'
// import Form from './components/Form'
// import ApiCall from './components/ApiCall'
// import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
// import Home from './components/Vezza/Home'
// import About from './components/Vezza/About'
// import Contact from './components/Vezza/Contact'
// import Signup from './components/Vezza/Signup'
// import Search from './components/Vezza/Search'
// import Navbar from './components/Vezza/NavBar'
// import { RefComponent } from './components/RefComponent'

// import Child from './components/Child'
// import { debounce } from 'lodash'
// import BasicButtons from './Mui'
import  ApiUserscrud from './components/cruds/ApiUserscrud'
import{ApiPostscrud} from './components/cruds/ApiPostscrud'
import Excersise1Dashboard from './components/cruds/Exersise1Dashboard'
import {ExcersiseLoginpage} from './components/cruds/ExcersiseLoginpage'
import {ApiNavTable} from './components/cruds/ApiNavTable'
import CounterRedux from './components/Redux/counterRedux'
import ProductusersRedux from './components/Redux/ProuctsusersRedux'


function App() {
// const [count, setCount] = useState(0);
// const callLimit = useRef(0);

// const handleCount =() => {
//   if (callLimit.current < 5){
//     callLimit.current += 1;

//     setCount(count + 1)
//     console.log(count)
//   } else {
//     console.log(limit)
//   }
// }



return (
    <>

      {/* <MyFristComponent></MyFristComponent> 
       <h1>App</h1>
      <Login></Login> */}
      {/* <Counter></Counter>  */}
      {/* <Toggle></Toggle> */}
      {/* <Form></Form> */}
      {/* <ApiCall></ApiCall> */}


      {/* <Router>
        <Link to={"/"}>Home</Link>
        <Link to={"/about"}>About</Link>
        <Link to={"/contact"}>contact</Link>

        <Routes>


          <Route path='/about' element={<About/>}></Route>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/contact' element={<Contact/>}></Route>
        </Routes>
      </Router> */}


      {/* VEZZA */}
{/* 
      <Router>
      <Navbar />
      <div style={{ padding: "40px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/search" element={<Search />} />
        </Routes>
      </div>
    </Router> */}



{/* CURDS */}
    {/* < ApiUserscrud></ApiUserscrud> */}
    {/* <ApiPostscrud></ApiPostscrud> */}
    {/* <Excersise1Dashboard></Excersise1Dashboard> */}
    {/* <ExcersiseLoginpage></ExcersiseLoginpage> */}
    {/* <ApiNavTable></ApiNavTable> */}
 {/* <CounterRedux></CounterRedux> */}
 < ProductusersRedux ></ProductusersRedux>


    </>
  )
}

export default App
