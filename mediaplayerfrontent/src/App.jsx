
import { ToastContainer } from 'react-bootstrap'
import './App.css'
import Footer from './assets/Components/Footer'
import Header from './assets/Components/Header'
import History from './assets/Pages/History'
import Home from './assets/Pages/Home'
import Landing from './assets/Pages/Landing'
import {Route, Routes} from "react-router-dom"

function App() {

  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element={<Landing/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/history' element={<History/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
