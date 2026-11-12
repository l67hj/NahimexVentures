import React from 'react'
 import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";


import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

import products from "./data/products.json";

// Replace this with your actual WhatsApp business number.
// Use your country code without the + sign.
const WHATSAPP_NUMBER = "2348130658164";

// =====================================================
// QUOTATION CONTEXT
// =====================================================

const QuoteContext = createContext();

export const useQuote = () => useContext(QuoteContext);



function CartProvider({ children }) {
  const [quoteItems, setQuoteItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("nahimex-quote")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("nahimex-quote", JSON.stringify(quoteItems));
  }, [quoteItems]);

  const addToQuote = (product) => {
    setQuoteItems((current) => {
      const existing = current.find(
        (item) => String(item.id) === String(product.id)
      );

      if (existing) {
        return current.map((item) =>
          String(item.id) === String(product.id)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  };

  const removeFromQuote = (id) => {
    setQuoteItems((current) =>
      current.filter((item) => String(item.id) !== String(id))
    );
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;

    setQuoteItems((current) =>
      current.map((item) =>
        String(item.id) === String(id)
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearQuote = () => setQuoteItems([]);

  const totalItems = quoteItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const value = {
    quoteItems,
    addToQuote,
    removeFromQuote,
    updateQuantity,
    clearQuote,
    totalItems,
  };
  return (
   <>
 

    <QuoteContext.Provider value={value}>
      {children}
    </QuoteContext.Provider>

   </>
  )
}

export default CartProvider