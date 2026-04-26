import React from 'react'
import Navbar from './components/Navbar'
import { Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import Coin from './pages/Coin'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='min-h-screen color-white bg-gradient-to-br from-emerald-700 via-teal-700 to-cyan-800'>
      <Navbar />
      <Routes>
        <Route path='/'element={<Home />}/>
        <Route path='/coin/:coinId'element={<Coin />}/>
      </Routes>
      <Footer />
    </div>
  )
}

export default App
