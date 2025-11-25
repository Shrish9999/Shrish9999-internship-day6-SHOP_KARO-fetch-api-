import { createContext, useReducer, useContext, useEffect, useCallback } from "react";
import axios from "axios"; // 👈 IMPORT KARNA MAT BHOOLNA

// ------------------------------------------------------------------
// 📍 SCENE 0: THE SET (SETUP)
// Yahan hum kahani ki shuruwat karte hain.
// ------------------------------------------------------------------
const ShopContext = createContext();

const initialState = {
  products: [],
  cart: [],
  total: 0,
};

// ------------------------------------------------------------------
// 📍 SCENE 3: THE BRAIN (REDUCER)
// Ye decide karta hai ki Data (State) kaise badlega.
// ------------------------------------------------------------------
const shopReducer = (state, action) => {
  switch (action.type) {
    case "SET_PRODUCTS":
      return { ...state, products: action.payload };

    case "ADD_TO_CART":
      const existingItem = state.cart.find((item) => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id ? { ...item, qty: item.qty + 1 } : item
          ),
        };
      } else {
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
  const [state, dispatch] = useReducer(shopReducer, initialState);

  // ------------------------------------------------------------------
  // 📍 SCENE 1: THE AXIOS FETCH (DATA LAANA)
  // Page load hote hi ye Internet se data mangwayega.
  // ------------------------------------------------------------------
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // 1. Axios Call (Simple .get use karte hain)
        const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
        
        // 👇 CONSOLE CHECK 1: Dekho API ne kya bheja
        console.log("🎬 SCENE 1: API Response received:", response);
        console.log("🎬 SCENE 1: Raw Data (100 posts):", response.data);

        // 2. Data Extraction
        const data = response.data; 

        // 3. Data Transformation
        // 👇 CHANGE: Maine '.slice(0, 12)' hata diya hai. Ab saare 100 products aayenge.
        const formattedData = data.map((item) => ({
          id: item.id,
          name: item.title.substring(0, 20) + "...",
          body: item.body,
          price: (item.id * 100) + 500, // Fake Price logic
          img: "📦", // Fake Emoji
        }));

        // 👇 CONSOLE CHECK 2: Dekho humne data ko kaise modify kiya
        console.log("🎬 SCENE 1: Modified Data (Ready for Shop):", formattedData);

        // 4. Dispatch to Reducer
        dispatch({ type: "SET_PRODUCTS", payload: formattedData });
        
      } catch (error) {
        // Axios errors ko handle karna
        console.error("❌ SCENE 1 FAIL: Axios Error:", error);
      }
    };

    fetchProducts();
  }, []);

  // ------------------------------------------------------------------
  // 📍 SCENE 4: THE SPY (Total Calculation)
  // Ye chupke se Cart par nazar rakhta hai aur Total update karta hai.
  // ------------------------------------------------------------------
  useEffect(() => {
    const totalAmount = state.cart.reduce(
      (acc, curr) => acc + Number(curr.price) * curr.qty,
      0
    );
    dispatch({ type: "UPDATE_TOTAL", payload: totalAmount });
  }, [state.cart]);

  // ------------------------------------------------------------------
  // 📍 SCENE 2: THE COMMAND CENTER (ACTIONS)
  // Jab User button dabata hai, toh ye functions call hote hain.
  // ------------------------------------------------------------------
  const addToCart = useCallback((product) => {
    console.log("🛒 SCENE 2: Add to Cart clicked for:", product.name); // Console log for action
    dispatch({ type: "ADD_TO_CART", payload: product });
  }, []);

  const removeFromCart = useCallback((product) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: product });
  }, []);

  const updateQty = useCallback((id, qty) => {
    dispatch({ type: "CHANGE_QTY", payload: { id, qty } });
  }, []);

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

export const useShop = () => {
  return useContext(ShopContext);
};