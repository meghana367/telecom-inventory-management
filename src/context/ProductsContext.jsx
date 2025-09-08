import React, { createContext, useContext, useState } from "react";

const ProductsContext = createContext();

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);

  return (
    <ProductsContext.Provider
      value={{ products, setProducts, transactions, setTransactions }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

// ✅ Hook to use in pages
export function useProducts() {
  return useContext(ProductsContext);
}
