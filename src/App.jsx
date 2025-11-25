import { ShopProvider } from "./context/ShopContext";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import CartPage from "./components/CartPage";
import { Routes, Route } from 'react-router-dom'; // Routing imports

function App() {
  // State ki ab zaroorat nahi hai

  return (
    <ShopProvider>
      <div className="App">
        <Header /> 
        <main>
          <Routes>
            {/* Home Page Route */}
            <Route path="/" element={<ProductList />} />
            
            {/* Cart Page Route */}
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </main>
      </div>
    </ShopProvider>
  );
}

export default App;