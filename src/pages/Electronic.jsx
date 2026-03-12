import { useState } from "react";
import "./Electronic.css";
import MainImg from "../assets/Electronic-main-img.png";
import ElectronicImg1 from "../assets/Electronic-img1.png";
import ElectronicBtmImg from "../assets/Electronic-bottom-img.png";

import BoughtsImg1 from "../assets/Boughts-img1.png";
import BoughtsImg2 from "../assets/Boughts-img2.png";
import BoughtsImg3 from "../assets/Boughts-img3.png";
import BoughtsImg4 from "../assets/Boughts-img4.png";
const BoughtsCards = [
  {
    img: BoughtsImg1,
    subTitle: "Flash Deal Ends in 5 Hours !",
    className1: "blue",
    title: "ADIDAS 4DFWD X PARLEY RUNNING SHOES",
    btnText: "BUY NOW - ",
  },

  {
    img: BoughtsImg2,
    subTitle: "Flash Deal Ends in 1 Hours !",
    className2: "red",
    title: "ADIDAS 4DFWD X PARLEY RUNNING SHOES",
    btnText: "BUY NOW - ",
  },

  {
    img: BoughtsImg3,
    subTitle: "Flash Deal Ends in 5 Hours !",
    className1: "blue",
    title: "ADIDAS 4DFWD X PARLEY RUNNING SHOES",
    btnText: "BUY NOW - ",
  },

  {
    img: BoughtsImg4,
    subTitle: "Flash Deal Ends in 1 Hours !",
    className2: "red",
    title: "ADIDAS 4DFWD X PARLEY RUNNING SHOES",
    btnText: "BUY NOW - ",
  },
  {
    img: BoughtsImg1,
    subTitle: "Flash Deal Ends in 5 Hours !",
    className1: "blue",
    title: "ADIDAS 4DFWD X PARLEY RUNNING SHOES",
    btnText: "BUY NOW - ",
  },

  {
    img: BoughtsImg2,
    subTitle: "Flash Deal Ends in 1 Hours !",
    className2: "red",
    title: "ADIDAS 4DFWD X PARLEY RUNNING SHOES",
    btnText: "BUY NOW - ",
  },

  {
    img: BoughtsImg3,
    subTitle: "Flash Deal Ends in 5 Hours !",
    className1: "blue",
    title: "ADIDAS 4DFWD X PARLEY RUNNING SHOES",
    btnText: "BUY NOW - ",
  },

  {
    img: BoughtsImg4,
    subTitle: "Flash Deal Ends in 1 Hours !",
    className2: "red",
    title: "ADIDAS 4DFWD X PARLEY RUNNING SHOES",
    btnText: "BUY NOW - ",
  },
  {
    img: BoughtsImg1,
    subTitle: "Flash Deal Ends in 5 Hours !",
    className1: "blue",
    title: "ADIDAS 4DFWD X PARLEY RUNNING SHOES",
    btnText: "BUY NOW - ",
  },

  {
    img: BoughtsImg2,
    subTitle: "Flash Deal Ends in 1 Hours !",
    className2: "red",
    title: "ADIDAS 4DFWD X PARLEY RUNNING SHOES",
    btnText: "BUY NOW - ",
  },

  {
    img: BoughtsImg3,
    subTitle: "Flash Deal Ends in 5 Hours !",
    className1: "blue",
    title: "ADIDAS 4DFWD X PARLEY RUNNING SHOES",
    btnText: "BUY NOW - ",
  },

  {
    img: BoughtsImg4,
    subTitle: "Flash Deal Ends in 1 Hours !",
    className2: "red",
    title: "ADIDAS 4DFWD X PARLEY RUNNING SHOES",
    btnText: "BUY NOW - ",
  },
];

import BrandsBgImg1 from "../assets/Brands-bg1.png";
import BrandsBgImg2 from "../assets/Brands-bg2.png";
import BrandsBgImg3 from "../assets/Brands-bg3.png";
import BrandsLogo1 from "../assets/Brands-logo1.png"
import BrandsLogo2 from "../assets/Brands-logo2.png"
import BrandsLogo3 from "../assets/Brands-logo3.png"
import BrandsProduct1 from "../assets/Brands-product1.png"
import BrandsProduct2 from "../assets/Brands-product2.png"
import BrandsProduct3 from "../assets/Brands-product3.png"
const OffersData = [
  {
    bg: BrandsBgImg1,
    logo: BrandsLogo1,
    name: "IPHONE",
    sale: "UP to 80% OFF",
    product: BrandsProduct1,
  },
  {
    bg: BrandsBgImg2,
    logo: BrandsLogo2,
    name: "REALME",
    sale: "UP to 80% OFF",
    product: BrandsProduct2,
  },
  {
    bg: BrandsBgImg3,
    logo: BrandsLogo3,
    name: "XIAOMI",
    sale: "UP to 80% OFF",
    product: BrandsProduct3,
  },
];

function Electronic() {
  const [qty, setQty] = useState(1);

  return (
    <div className="">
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
      <div className="electronic">
        <div className="electronic-left">
          <img src={MainImg} className="electronic-main-img" />

          <div className="elektronic-thumbs">
            <img src={ElectronicImg1} className="thumb" />
          </div>
        </div>

        <div className="electronic-right">
          <div className="rating">
            ⭐⭐⭐⭐⭐ <p>4.7 Star Rating</p>{" "}
            <span> (21,671 User feedback)</span>
          </div>

          <h2 className="electronic-right-name">
            2020 Apple MacBook Pro with Apple M1 Chip (13-inch, 8GB RAM, 256GB
            SSD Storage) - Space Gray
          </h2>

          <p className="sku">Sku: A264671</p>

          <div className="electronic-price">
            <span className="new">Rs 125000</span>
            <span className="old">₹156000</span>
            <span className="off">21% OFF</span>
          </div>

          <span className="or-span">or</span>

          <div className="electronic-ehu">
            <p>
              Get it for <span>Rs 90,000</span>
            </p>
          </div>

          <hr />

          <div className="option">
            <div className="option-left">
              <div className="option-left1">
                <label>Color</label>
                <div className="colors">
                  <span className="col1"></span>
                  <span className="col2"></span>
                </div>
              </div>

              <div className="option-left2">
                <label>Memory</label>
                <select>
                  <option>16GB unified memory</option>
                </select>
              </div>
            </div>

            <div className="option-right">
              <div className="option-right1">
                <label>Size</label>
                <select>
                  <option>14-inch Liquid Retina XDR display</option>
                </select>
              </div>

              <div className="option-right2">
                <label>Storage</label>
                <select>
                  <option>1TB SSD Storage</option>
                </select>
              </div>
            </div>
          </div>
          <div className="cart">
            <div className="qty">
              <button
                className="qty-btn1"
                onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
              >
                -
              </button>
              <span>{qty}</span>
              <button className="qty-btn2" onClick={() => setQty(qty + 1)}>
                +
              </button>
            </div>

            <button className="dealBtn">GET DEAL (₹90K)</button>
            <button className="addBtn">ADD</button>
          </div>

          <div className="bottom">
            <span>Add to Wishlist</span>
            <span>Add to Compare</span>
            <span>Share product</span>
          </div>

          <div className="payment">
            <img src={ElectronicBtmImg} />
          </div>
        </div>
      </div>

      <div className="productTabs">
        <div className="tabHeader">
          <span className="active">DESCRIPTION</span>

          <span>ADDITIONAL INFORMATION</span>

          <span>SPECIFICATION</span>

          <span>REVIEW</span>
        </div>

        <div className="tabContent">
          <div className="tab-desc">
            <h4>Description</h4>

            <p>
              The most powerful MacBook Pro ever is here. With the blazing-fast
              M1 Pro or M1 Max chip — the first Apple silicon designed for pros
              — you get groundbreaking performance and amazing battery life. Add
              to that a stunning Liquid Retina XDR display, the best camera and
              audio ever in a Mac notebook, and all the ports you need. The
              first notebook of its kind, this MacBook Pro is a beast. M1 Pro
              takes the exceptional performance of the M1 architecture to a
              whole new level for pro users.
            </p>

            <p>
              Even the most ambitious projects are easily handled with up to 10
              CPU cores, up to 16 GPU cores, a 16-core Neural Engine, and
              dedicated encode and decode media engines that support H.264,
              HEVC, and ProRes codecs.
            </p>
          </div>

          <div className="feature">
            <h4>Feature</h4>

            <ul>
              <li>Free 1 Year Warranty</li>
              <li>Free Shipping & Fasted Delivery</li>
              <li>100% Money-back guarantee</li>
              <li>24/7 Customer support</li>
              <li>Secure payment method</li>
            </ul>
          </div>

          <div className="shopping">
            <h4>Shipping Information</h4>

            <p>Courier: 2-4 days, free shipping</p>
            <p>Local Shipping: up to one week, ₹19.00</p>
            <p>UPS Ground Shipping: 4-6 days, ₹29.00</p>
            <p>Unishop Global Export: 3-4 days, ₹39.00</p>
          </div>
        </div>
      </div>

      <div className="boughts">
        <div className="boughts__top">
          <div className="boughts__top--left">
            <h2>frequently bought together</h2>
          </div>

          <div className="boughts__top--right">
            <button>VIEW ALL</button>
          </div>
        </div>

        <div className="boughts__products">
          {BoughtsCards.map((card, index) => (
            <div className="boughts__product" key={index}>
              <img src={card.img} alt={card.title} />
              <h3>{card.title}</h3>
              <div className="rating">
                ⭐⭐⭐⭐⭐
                <span style={{ color: "#191C1F" }}>4.7</span>
                <span>(21,671 Ratings)</span>
              </div>
              <button>
                {card.btnText} <span style={{ color: "#FFA52F" }}>₹125</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="offers">
        <div className="offers__top">
          <h2 className="offers__title">TOP Offers in Electronics</h2>

          <button className="brands__btn">VIEW ALL</button>
        </div>

        <div className="offers__cards">
          {OffersData.map((brand, index) => (
            <div
              className="brands__card"
              key={index}
              style={{ backgroundImage: `url(${brand.bg})` }}
            >
              <div className="brands__content">
                <span className="brands__name">{brand.name}</span>

                <div className="brands__logo">
                  <img src={brand.logo} alt="" />
                </div>

                <p className="brands__sale">{brand.sale}</p>
              </div>

              <div className="brands__product">
                <img src={brand.product} alt="" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Electronic;
