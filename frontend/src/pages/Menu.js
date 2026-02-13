import React from "react";
import "./Menu.css";

const dishes = [
  {
    name: "Paneer Butter Masala",
    price: "₹220",
    image: "paneer.jpg"
  },
  {
    name: "Chicken Biryani",
    price: "₹260",
    image: "https://source.unsplash.com/400x300/?biryani"
  },
  {
    name: "Veg Pizza",
    price: "₹199",
    image: "https://source.unsplash.com/400x300/?pizza"
  },
  {
    name: "Pasta Alfredo",
    price: "₹210",
    image: "https://source.unsplash.com/400x300/?pasta"
  }
];

const Menu = () => {
  return (
    <div className="menu-page">
      <h1 className="menu-title">Our Special Menu</h1>

      <div className="menu-grid">
        {dishes.map((dish, index) => (
          <div className="menu-card" key={index}>
           <img src={`/images/${dish.image}`} />


            <div className="menu-info">
              <h3>{dish.name}</h3>
              <p className="price">{dish.price}</p>

              <button className="order-btn">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
