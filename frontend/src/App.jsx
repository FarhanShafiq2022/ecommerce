
import Navbar from "./components/navbar/navbar"
import {BrowserRouter, Route, Routes} from "react-router-dom"
import Shop from "../src/pages/Shop";
import ShopCategory from "../src/pages/ShopCategory";
import Product from "../src/pages/Product";
import Cart from "../src/pages/Cart";
import LoginSignup from "../src/pages/LoginSignup";

function App() {
  return (
    <BrowserRouter>
    <Navbar/> 
    <Routes>
      <Route path="/" element={<Shop/>}/>
      <Route path="/mens" element={<ShopCategory  category="mens"/>}/>
      <Route path="/womens" element={<ShopCategory  category="womens"/>}/>
      <Route path="/kids" element={<ShopCategory  category="kids"/>}/>
      <Route path="/product" element={<Product/>}/>
      <Route path=":productId" element={<Product/>}/>
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/login" element={<LoginSignup/>}/>
    </Routes>
    </BrowserRouter>

  )
}

export default App
