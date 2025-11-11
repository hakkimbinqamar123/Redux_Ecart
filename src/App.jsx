import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Cart from './Pages/Cart'
import Wishlist from './Pages/Wishlist'
import View from './Pages/View'
import PNF from './Pages/PNF'
import Footer from './Components/Footer'

function App() {

  return (
    <>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/wishlist' element={<Wishlist />} />
          <Route path='/:id/view' element={<View />} />
          <Route path='/*' element={<PNF />} />
        </Routes>
        <Footer/>

    </>
  )
}

export default App
