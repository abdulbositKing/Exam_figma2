import React, { useState } from "react";
import "./Zara.css";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    title: "ZARA Suit Blazer Midnight Black Cotton",
    price: 125,
    rating: 4.7,
    reviews: 21671,
    img: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7",
  },
  {
    id: 2,
    title: "ZARA Black SunGlasses Anti Dust Resistant",
    price: 125,
    rating: 4.7,
    reviews: 21671,
    img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
  },
  {
    id: 3,
    title: "Black Boots with Glossy Finishing Travel",
    price: 125,
    rating: 4.7,
    reviews: 21671,
    img: "https://images.unsplash.com/photo-1549298916-b41d501d3772",
  },
  {
    id: 4,
    title: "ZARA Suit Blazer Midnight Black Cotton",
    price: 125,
    rating: 4.7,
    reviews: 21671,
    img: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10",
  },
  {
    id: 5,
    title: "ZARA Black SunGlasses Anti Dust Resistant",
    price: 125,
    rating: 4.7,
    reviews: 21671,
    img: "https://images.unsplash.com/photo-1556906781-9a412961c28c",
  },
  {
    id: 6,
    title: "Black Boots with Glossy Finishing Travel",
    price: 125,
    rating: 4.7,
    reviews: 21671,
    img: "https://images.unsplash.com/photo-1519741497674-611481863552",
  },
  {
    id: 7,
    title: "ZARA Suit Blazer Midnight Black Cotton",
    price: 125,
    rating: 4.7,
    reviews: 21671,
    img: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10",
  },
  {
    id: 8,
    title: "ZARA Black SunGlasses Anti Dust Resistant",
    price: 125,
    rating: 4.7,
    reviews: 21671,
    img: "https://images.unsplash.com/photo-1556906781-9a412961c28c",
  },
  {
    id: 9,
    title: "Black Boots with Glossy Finishing Travel",
    price: 125,
    rating: 4.7,
    reviews: 21671,
    img: "https://images.unsplash.com/photo-1519741497674-611481863552",
  },
];

const Zara = () => {
  const [brands, setBrands] = useState({
    nike: false,
    reebok: false,
    zara: true,
    gearo: false,
    indi: false,
    aei: false,
    lulu: false,
    beast: false,
  });

  const handleCheck = (brand) => {
    setBrands({ ...brands, [brand]: !brands[brand] });
  };

  return (
    <div className="zara-page">
      <div className="breadcrumb">
        <span>Home</span>
        <span>›</span>
        <span>Shop</span>
        <span>›</span>
        <span>Shop Grid</span>
        <span>›</span>
        <span>Electronics Devices</span>
        <span>›</span>
        <span className="active-breadcrumb">Macbook Pro</span>
      </div>

      <div className="top-bar">
        <div className="top-bar-left">
          <Link to={"/categoriesPage"}>
            <button className="back-btn">{"<"}</button>
          </Link>
          <h2>ZARA</h2>
          <span>Showing 1 - 40 of 145 items</span>
        </div>

        <div className="top-bar-right">
          <span>To Show:</span>
          <select style={{ width: "56px", height: "52px" }}>
            <option>9</option>
            <option>12</option>
            <option>24</option>
          </select>

          <select style={{ width: "328px", height: "56px" }}>
            <option>Position</option>
            <option>Name</option>
            <option>Price</option>
          </select>
        </div>
      </div>

      <div className="content">
        <div className="sidebar">
          <div className="filter">
            <div className="filter-header">
              Size <span style={{ fontSize: "28px" }}>+</span>
            </div>
          </div>

          <div className="filter">
            <div className="filter-header">
              Brand <span style={{ fontSize: "28px" }}>-</span>
            </div>

            <div className="checkbox-list">
              {Object.keys(brands).map((b) => (
                <label key={b}>
                  <input
                    type="checkbox"
                    checked={brands[b]}
                    onChange={() => handleCheck(b)}
                  />
                  {b.charAt(0).toUpperCase() + b.slice(1)}
                </label>
              ))}
            </div>
          </div>

          <div className="filter">
            <div className="filter-header">
              Brand <span style={{ fontSize: "28px" }}>+</span>
            </div>
          </div>

          <div className="filter">
            <div className="filter-header">
              Price Range <span style={{ fontSize: "28px" }}>+</span>
            </div>
          </div>

          <div className="filter">
            <div className="filter-header">
              Discount <span style={{ fontSize: "28px" }}>+</span>
            </div>
          </div>

          <div className="filter">
            <div className="filter-header">
              Availability <span style={{ fontSize: "28px" }}>+</span>
            </div>
          </div>
        </div>

        <div className="products">
          {products.map((p) => (
            <div key={p.id} className="product-card">
              <div className="product-img">
                <img src="" alt="" />

                <div className="hover-icons">
                  <Link to={"/cart"}>
                    <div className="circle-icon">🛒</div>
                  </Link>

                  <div style={{ fontSize: "50px" }} className="circle-icon">
                    <Link to={"/electronic"}>+</Link>
                  </div>
                </div>
              </div>

              <h4>{p.title}</h4>

              <div className="rating">
                ⭐⭐⭐⭐⭐
                <span style={{ color: "#191C1F" }}>{p.rating}</span>
                <span>({p.reviews} Ratings)</span>
              </div>

              <button className="deal-btn">🔥 GET DEAL - ${p.price}</button>

              <button className="buy-btn">BUY NOW - ${p.price}</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Zara;
