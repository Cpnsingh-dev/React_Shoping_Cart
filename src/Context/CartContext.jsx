
import { createContext, useContext, useState, useMemo } from 'react';
import { initialProducts } from '../Data/Product';
import { ToastContainer, toast, Bounce } from 'react-toastify';

const CartContext = createContext();

import React from 'react';

export const CartProvider = (props) => {
  const [cart, setCart] = useState([]);

  const product = initialProducts;

  //Add item into cart
  const addToCart = (product) => {
    toast.success('🦄 Added To Cart', {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      } else {
        return [...prevCart, { ...product, quantity: 1 }]
      }
    });
  };

  //remove items from a cart
  const removeItem = (productId, removeAll = false) => {
    toast.success('🦄 Item Removed from Cart', {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.id === productId);
      if (!existingItem) {
        return prevCart;
      }

      if (removeAll || existingItem.quantity === 1) {
        return prevCart.filter(item => item.id !== productId)
      } else {
        return prevCart.map(item => item.id === productId ? { ...item, quantity: item.quantity - 1 } : item);
      }
    });
  };

  //Clear Card
  const clearCart = () => {
    setCart([]);
  }

  const cardCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart]);

  const totalPrice = useMemo(() => cart.reduce((total, item) => total + item.price * item.quantity, 0), [cart])

  console.log("my cart", cart);

  return (
    <CartContext.Provider value={{
      product,
      cart,
      addToCart,
      clearCart,
      removeItem,
      totalPrice,
      cardCount
    }}>
      {props.children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);





