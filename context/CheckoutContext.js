import React, { createContext, useState, useContext } from 'react';

const CheckoutContext = createContext();

export const CheckoutProvider = ({ children }) => {
  const [checkoutDetails, setCheckoutDetails] = useState(null);

  const setCheckout = (product) => {
    setCheckoutDetails(product);
  };

  return (
    <CheckoutContext.Provider value={{ checkoutDetails, setCheckout }}>
      {children}
    </CheckoutContext.Provider>
  );
};

export const useCheckout = () => useContext(CheckoutContext);