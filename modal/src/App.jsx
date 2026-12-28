import Modal from './Components/Modal'
import {useState} from 'react'
import "./App.css";
function App() {
const [open,setOpen]=useState(false)

  return (
     <>
     <button onClick={()=>setOpen(true)}>Open Modal</button>
     {open && <Modal onClose ={()=>setOpen(false)}/>}
     </>
  );
}

export default App
