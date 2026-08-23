import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css"
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import SignUp from "./components/SignUp";
import PrivateComponents from "./PrivateComponents";
import Login from "./components/Login"; 
import AddProduct from "./components/AddProduct";
import ProductList from "./components/ProductList";
import UpdateProduct from "./components/Update3Product";

function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>

        {/* Public Route */}
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />

        {/* Private Routes */}
        <Route element={<PrivateComponents />}>

          <Route
            path="/"
            element={<ProductList />}
          />

          <Route
            path="/add"
            element={<AddProduct />}
          />

          <Route
            path="/update/:id"
            element={<UpdateProduct />}
          />

          <Route
            path="/logout"
            element={<h1>Logout Component</h1>}
          />

          <Route
            path="/profile"
            element={<h1>Profile Component</h1>}
          />

        </Route>

      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;