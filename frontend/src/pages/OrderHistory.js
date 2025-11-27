import React from "react";

function OrderHistory() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Previous Order History</h2>

      {orders.length === 0 ? (
        <p>No previous orders found.</p>
      ) : (
        orders.map((order) => (
          <div 
            key={order.id} 
            style={{ 
              border: "1px solid #ccc", 
              padding: "15px", 
              marginBottom: "15px" 
            }}
          >
            <h3>Order ID: {order.id}</h3>
            <p>Date: {order.date}</p>

            <h4>Items:</h4>
            {order.items.map((item, index) => (
              <p key={index}>
                {item.name} - ₹{item.price}
              </p>
            ))}

            <h3>Total: ₹{order.total}</h3>
          </div>
        ))
      )}
    </div>
  );
}

export default OrderHistory;
