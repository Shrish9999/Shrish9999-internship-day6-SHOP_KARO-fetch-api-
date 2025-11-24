import { createContext, useReducer, useContext, useEffect, useCallback } from "react";

// 1. Context Create karna
const ShopContext = createContext();

// 2. Initial State with 12 Products
const initialState = {
  products: [
    { id: 1, name: "Nike Air Max", price: 12000, img: "👟" },
    { id: 2, name: "iPhone 15 Pro", price: 130000, img: "📱" },
    { id: 3, name: "Macbook Air M2", price: 95000, img: "💻" },
    { id: 4, name: "Sony Headphones", price: 15000, img: "🎧" },
    { id: 5, name: "Smart Watch", price: 4000, img: "⌚" },
    { id: 6, name: "RayBan Sunglasses", price: 6000, img: "🕶️" },
    { id: 7, name: "Gaming Console", price: 45000, img: "🎮" },
    { id: 8, name: "Travel Backpack", price: 2500, img: "🎒" },
    { id: 9, name: "DSLR Camera", price: 55000, img: "📷" },
    { id: 10, name: "Mechanical Keyboard", price: 8000, img: "⌨️" },
    { id: 11, name: "Sports Cap", price: 500, img: "🧢" },
    { id: 12, name: "Office Chair", price: 12000, img: "🪑" },
  ],
  cart: [],
  total: 0,
};

// ------------------------------------------------------------------
// 📍 SCENE 3: THE BRAIN (DIMAG) - REDUCER
// Yahan Dispatch se bheja hua order process hota hai.
// Ye decide karta hai ki State (Data) kaise badlega.
// ------------------------------------------------------------------
const shopReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART":
      // Check karte hain item pehle se hai ya nahi
      const existingItem = state.cart.find((item) => item.id === action.payload.id);

      if (existingItem) {
        // Agar hai, toh bas quantity badhao
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id ? { ...item, qty: item.qty + 1 } : item
          ),
        };
      } else {
        // Agar naya hai, toh list mein add karo with qty: 1
        return {
          ...state,
          cart: [...state.cart, { ...action.payload, qty: 1 }],
        };
      }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((c) => c.id !== action.payload.id),
      };

    case "CHANGE_QTY":
      return {
        ...state,
        cart: state.cart.filter((c) =>
          c.id === action.payload.id ? (c.qty = action.payload.qty) : c.qty
        ),
      };

    case "UPDATE_TOTAL":
      return { ...state, total: action.payload };

    default:
      return state;
  }
};

// 4. Provider Component
export const ShopProvider = ({ children }) => {
  // Hook: useReducer
  const [state, dispatch] = useReducer(shopReducer, initialState);

  // ------------------------------------------------------------------
  // 📍 SCENE 4: THE SPY (JASOOS) - useEffect
  // Ye chupke se 'state.cart' ko dekhta rehta hai.
  // Jaise hi Cart update hoti hai (Scene 3 ke baad), ye Total calculate karta hai.
  // ------------------------------------------------------------------
  useEffect(() => {
    // Calculation Logic
    const totalAmount = state.cart.reduce(
      (acc, curr) => acc + Number(curr.price) * curr.qty,
      0
    );

    // Wapas ek naya order bhejta hai Reducer ko Total update karne ke liye
    dispatch({ type: "UPDATE_TOTAL", payload: totalAmount });
  }, [state.cart]); // <--- Dependency: Jab ye badlega, tabhi effect chalega


  // -----------------------------------------------------
  // Optimised Functions using useCallback
  // -----------------------------------------------------

  // ------------------------------------------------------------------
  // 📍 SCENE 2: COMMAND CENTER - Dispatch Trigger
  // ProductList se call aayi (addToCart).
  // Humne 'dispatch' use karke Reducer (Scene 3) ko message bheja.
  // ------------------------------------------------------------------
  const addToCart = useCallback((product) => {
    // "Dispatch" ek postman hai jo Action leke Reducer ke paas jata hai
    dispatch({ type: "ADD_TO_CART", payload: product });
  }, []);

  const removeFromCart = useCallback((product) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: product });
  }, []);

  const updateQty = useCallback((id, qty) => {
    dispatch({ type: "CHANGE_QTY", payload: { id, qty } });
  }, []);

  // Context Value
  const value = {
    products: state.products,
    cart: state.cart,
    total: state.total,
    addToCart,
    removeFromCart,
    updateQty,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

// 5. Custom Hook for easy access
export const useShop = () => {
  return useContext(ShopContext);
};