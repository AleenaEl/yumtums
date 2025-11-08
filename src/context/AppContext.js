'use client';
import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  
  const [cart, setCart] = useState([]);


  useEffect(() => {
    
      const storedUser = localStorage.getItem('foodDeliveryUser');
  
      const storedCart = localStorage.getItem('foodDeliveryCart');

      if (storedUser) setUser(JSON.parse(storedUser));
    
      if (storedCart) setCart(JSON.parse(storedCart));
  }, []);

  useEffect(() => {
  
      localStorage.setItem('foodDeliveryCart', JSON.stringify(cart));
    
  }, [cart]);

;



  const register = (name, email, password) => {
    const registeredUsers =
      JSON.parse(localStorage.getItem("foodDeliveryRegisteredUsers")) || [];

    const alreadyExists = registeredUsers.some((u) => u.email === email);
    if (alreadyExists) {
      throw new Error("Account already exists. Please login.");
    }

    const newUser = { name, email, password };
    registeredUsers.push(newUser);
    localStorage.setItem(
      "foodDeliveryRegisteredUsers",
      JSON.stringify(registeredUsers)
    );
    return newUser;
  };

  
  const login = (email, password) => {
    const registeredUsers =
      JSON.parse(localStorage.getItem("foodDeliveryRegisteredUsers")) || [];

    const existingUser = registeredUsers.find((u) => u.email === email);

    if (!existingUser) {
      throw new Error("Account not found. Please register first.");
    }

    if (existingUser.password !== password) {
      throw new Error("Incorrect password.");
    }

    setUser(existingUser);
    localStorage.setItem("foodDeliveryUser", JSON.stringify(existingUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('foodDeliveryUser');
  };

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => setCart([]);

  const getCartTotal = () =>
    cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const getCartItemsCount = () =>
    cart.reduce((sum, i) => sum + i.quantity, 0);

  const value = {
    user,
    cart,
    login,
    register,
    logout,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,

  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
