import React, { useState } from "react";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";

const foodItems = [
  { name: "Chicken Biryani", price: 200, image: "https://www.cubesnjuliennes.com/wp-content/uploads/2020/07/Chicken-Biryani-Recipe.jpg" },
  { name: "Ice Cream", price: 50, image: "https://funcakes.com/content/uploads/2023/06/Ice-cream-recipe-960x960-c-default.jpg" },
  { name: "Pani Puri", price: 30, image: "https://static01.nyt.com/images/2024/01/17/multimedia/ND-Pani-Puri-mflg/ND-Pani-Puri-mflg-mediumSquareAt3X.jpg" },
  { name: "Pizza", price: 250, image: "https://cdn.loveandlemons.com/wp-content/uploads/2025/02/white-pizza.jpg" }
];

function Home() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  // ADD TO CART
  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  // CALCULATE TOTAL BILL
  const totalBill = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container">
      <h2>Food Items</h2>

      <div className="food-list">
        {foodItems.map((item) => (
          <div className="food-card" key={item.name}>
            <img src={item.image} alt={item.name} className="food-img" />
            <h3>{item.name}</h3>
            <p>Price: ₹{item.price}</p>

            <Button type="primary" onClick={() => addToCart(item)}>
              Add to Cart
            </Button>
          </div>
        ))}
      </div>

      {/* CART SECTION */}
      <div style={{ marginTop: "30px", padding: "20px", border: "1px solid #ccc" }}>
        <h2>Your Cart ({cart.length} items)</h2>

        {cart.map((item, index) => (
          <p key={index}>
            {item.name} - ₹{item.price}
          </p>
        ))}

        <h2>Total Bill: ₹{totalBill}</h2>
      </div>

      <Button onClick={() => navigate("/profile")}>Profile</Button>
      <Button danger onClick={logout}>Logout</Button>
    </div>
  );
}

export default Home;
