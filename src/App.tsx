import './App.css'
import { Routes , Route } from 'react-router-dom'
import Home from './components/Home'
import Carts from './components/Carts'
import Navbar from './components/Navbar'

function App() {
  return (
    <>
    <Navbar/><br /><br />
  <Routes>
<Route path='/' element={<Home/>}/>
<Route path='/carts' element={<Carts/>}/>
  </Routes>
    </>
  )
}

export default App
