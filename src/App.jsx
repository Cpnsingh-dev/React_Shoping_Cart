import React from 'react';
import Navbar from './Components/Navbar';
import ProductCard from './Components/ProductCard';
import ProductList from './Pages/ProductList';
import Cart from './Pages/Cart';
import CheckOut from './Pages/CheckOut';
import ProductDetail from './Pages/ProductDetail';
import Footer from './Components/Footer';

import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom';
import { ToastContainer, toast, Bounce } from 'react-toastify';

const App = () => {
  return (
    <>
      <Router>
        <ToastContainer
          position="top-right"
          autoClose={1500}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
          transition={Bounce}
        />
        <div className='min-h-screen bg-gray-950 font-sans-serif '>
          <Navbar />

          <Routes>
            <Route path='/' element={<ProductList />} />
            <Route path='/product/:id' element={<ProductDetail />} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/checkout' element={<CheckOut />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </>
  )
}

export default App

