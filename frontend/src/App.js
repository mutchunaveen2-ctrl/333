


import { BrowserRouter, Routes, Route } from "react-router-dom";
import FetchData from "./FetchData";
import AxiosData from "./AxiosData";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import OrderHistory from "./pages/OrderHistory";
import LastLogin from "./components/LastLogin";
import Navbar from "./components/Navbar";

import "./styles.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/orders" element={<OrderHistory />} />
        <Route path="/last-login" element={<LastLogin />} />
        <Route path="/fetch" element={<FetchData />} />
        <Route path="/axios" element={<AxiosData />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
