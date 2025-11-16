import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
// ractt toastify 
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import PhotoUpload from './components/PhotoUpload.jsx';
import Solution from './components/Solution.jsx';
function App() {

  return (
    <>
    <div className='h-screen bg-cyan-900'>
        <ToastContainer />
         <Navbar/>
         <PhotoUpload/>
         <Solution/>
      
    </div>
    </>
  )
}

export default App
