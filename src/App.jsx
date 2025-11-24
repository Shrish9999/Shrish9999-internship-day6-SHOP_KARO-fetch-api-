import { useState } from "react";
import { ShopProvider } from "./context/ShopContext";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import CartPage from "./components/CartPage";

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <ShopProvider>
      <div className="App">
        <Header setIsCartOpen={setIsCartOpen} />
        <main>
          {isCartOpen ? <CartPage /> : <ProductList />}
        </main>
      </div>
    </ShopProvider>
  );
}

export default App;