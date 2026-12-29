import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import Cart from './pages/Cart'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import './App.css'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import About from './pages/About'
import Contact from './pages/Contact'
import { ShopKartProvider } from './context/ShopKartContext'




function App() {
  return (

    <ShopKartProvider>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />}> </Route>

        <Route path="/products" element={<Products />} />

        <Route path="/products/:id" element={<ProductDetails />} />


        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

      </Routes>

      <Footer />

    </ShopKartProvider>
  )
}



export default App

// index.html  -> main.jsx -> App.jsx  

// BrowserRouter -> Routes -> Route 
