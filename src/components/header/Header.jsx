import { HiBars3BottomLeft } from "react-icons/hi2";
import "./Header.css";
import { FaRegUser } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import HeaderMegaMiddleImg1 from "../../assets/Header-mega-middle-img1.png";
import HeaderMegaMiddleImg2 from "../../assets/Header-mega-middle-img2.png";
import HeaderMegaMiddleImg3 from "../../assets/Header-mega-middle-img3.png";
import HeaderMegaRightImg from "../../assets/Header-mega-right-img.png";

function Header({ HeaderTopLogo }) {
  const navigate = useNavigate();
  const [showMega, setShowMega] = useState(false);

  return (
    <div className="container">
      <header>
        <div className="header__top">
          <div className="header__left">
            <div className="header__menu">
              <HiBars3BottomLeft />
            </div>

            <div className="header__logo">
              <span className="header__logo-text">UNITED DEALS</span>
              <img src={HeaderTopLogo} alt="Logo" />
            </div>
          </div>

          <div className="header__search">
            <input
              type="text"
              placeholder="Search essentials, groceries and more..."
              className="header__search-input"
            />
          </div>

          <div className="header__right">
            <a href="#" className="header__link1">
              My Deals
            </a>
            <a href="#" className="header__link2">
              <FaRegUser /> Sign Up/Sign In
            </a>
            <a href="#" className="header__link3">
              <IoCartOutline className="header__cart-icon" /> Cart
            </a>
          </div>
        </div>

        <div className="header__bottom">
          <button onClick={() => navigate("/categoriesPage")}>Groceries</button>

          <div
            className="mega-wrapper"
            onMouseEnter={() => setShowMega(true)}
            onMouseLeave={() => setShowMega(false)}
          >
            <button>Premium Fruits</button>

            {showMega && (
              <div className="mega-menu">
                <div className="mega-left">
                  <ul>
                    <li>Computer & Laptop</li>
                    <li>Computer Accessories</li>
                    <li className="active">SmartPhone</li>
                    <li>Headphone</li>
                    <li>Mobile Accessories</li>
                    <li>Gaming Console</li>
                    <li>Camera & Photo</li>
                    <li>TV & Homes Appliances</li>
                    <li>Watches & Accessories</li>
                    <li>GPS & Navigation</li>
                    <li>Warable Technology</li>
                  </ul>
                </div>

                <div className="mega-left-right">
                  <ul>
                    <li>All</li>
                    <li className="active">iPhone</li>
                    <li>Samsung</li>
                    <li>Realme</li>
                    <li>Xiaomi</li>
                    <li>Oppo</li>
                    <li>Vivo</li>
                    <li>OnePlus</li>
                    <li>Huawei</li>
                    <li>Infinix</li>
                    <li>Tecno</li>
                  </ul>
                </div>

                <div className="mega-middle">
                  <div className="mega-title">FEATURED PHONES</div>

                  <div className="mega-product">
                    <img src={HeaderMegaMiddleImg1} />
                    <div>
                      <p>Samsung Electronics Samsung Galaxy S21 5G</p>
                      <span>Rs 160</span>
                    </div>
                  </div>

                  <div className="mega-product">
                    <img src={HeaderMegaMiddleImg2} />
                    <div>
                      <p>Simple Mobile 5G LTE Galaxy 12 Mini</p>
                      <span>Rs 1,500</span>
                    </div>
                  </div>

                  <div className="mega-product">
                    <img src={HeaderMegaMiddleImg3} />
                    <div>
                      <p>Sony DSCHX8 High Zoom Point & Shoot Camera</p>
                      <span className="discount">Rs 2,300</span>
                    </div>
                  </div>
                </div>

                <div className="mega-right">
                  <div className="mega-sale">
                    <img src={HeaderMegaRightImg} />
                    <h3>21% Discount</h3>
                    <p>
                      Escape the noise, it's time to hear the magic with Xiaomi
                      Earbuds
                    </p>
                    <span className="price">$99 USD</span>
                    <button>SHOP NOW</button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button>Home & Kitchen</button>
          <button>Fashion</button>
          <button>Electronics</button>
          <button>Beauty</button>
          <button>Home Improvement</button>
          <button>Sports, Toys & Luggage</button>
        </div>
      </header>
    </div>
  );
}

export default Header;
