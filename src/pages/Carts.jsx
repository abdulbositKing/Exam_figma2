import { RiDeleteBin6Line } from "react-icons/ri";
import "./Carts.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import CartCardImg1 from "../assets/Cart-card-img1.png";
import CartCardImg2 from "../assets/Cart-card-img2.png";
import CartCardImg3 from "../assets/Cart-card-img3.png";
import CartBottomImg1 from "../assets/Cart-bottom-img1.png";
import CartBottomImg2 from "../assets/Cart-bottom-img2.png";
import CartBottomImg3 from "../assets/Cart-bottom-img4.png";
import CartBottomImg4 from "../assets/Cart-bottom-img4.png";

const Carts = () => {
  const [items, setItems] = useState([
    {
      id: 1,
      title: "2 Pieces Mango set - Regular fit",
      price: 25.99,
      qty: 1,
      img: CartCardImg1,
    },
    {
      id: 2,
      title: "3 Pieces Mango set - Casual fit",
      price: 32.99,
      qty: 1,
      img: CartCardImg2,
    },
    {
      id: 3,
      title: "Zara Cardigan-Regular fit",
      price: 40.25,
      qty: 1,
      img: CartCardImg3,
    },
  ]);

  const plus = (id) => {
    setItems(items.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));
  };

  const minus = (id) => {
    setItems(
      items.map((i) =>
        i.id === id && i.qty > 1 ? { ...i, qty: i.qty - 1 } : i,
      ),
    );
  };

  const remove = (id) => {
    setItems(items.filter((i) => i.id !== id));
  };

  const subtotal = items.reduce((a, b) => a + b.price * b.qty, 0);

  const shipping = 0;
  const tax = 0;
  const gift = 10.9;

  const total = subtotal + shipping + tax + gift;

  return (
    <div>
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

      <div className="cart">
        <div className="cart__left">
          <div className="cart__header">
            <div className="cart__header--back">
              <Link to={"/zara"}>
                <button className="back-btn">{"<"}</button>
              </Link>
              <h3>Back</h3>
            </div>

            <h1 className="cart__title">My Cart</h1>
            <p className="cart__subtitle">Let's create your account</p>
          </div>

          <p className="cart__count">
            Number of Items <span>{items.length}</span>
          </p>

          <div className="cart__list">
            {items.map((item) => (
              <div className="cart__item" key={item.id}>
                <img src={item.img} className="cart__img" />

                <div className="cart__info">
                  <p>{item.title}</p>
                </div>

                <p style={{ marginLeft: "-100px" }} className="cart__price">
                  ₹{item.price}
                </p>

                <div className="cart__qty">
                  <button onClick={() => minus(item.id)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => plus(item.id)}>+</button>
                </div>

                <p style={{ marginLeft: "-67px" }} className="cart__price">
                  ₹{(item.price * item.qty).toFixed(2)}
                </p>

                <button
                  className="cart__delete"
                  onClick={() => remove(item.id)}
                >
                  <RiDeleteBin6Line />
                </button>
              </div>
            ))}
          </div>

          <div className="recommend">
            <h3 className="recommend__title">YOU MIGHT ALSO LIKE</h3>

            <div className="recommend__list">
              <div className="recommend__card">
                <img src={CartBottomImg1} className="recommend__img" />

                <div className="recommend__content">
                  <p className="recommend__name">SHORT PRINTED DRESS</p>
                  <div className="recommend__prices">
                    <span className="recommend__price">₹69.99</span>
                    <span className="recommend__old">₹129.99</span>
                    <span className="recommend__sale">-40%</span>
                  </div>

                  <div className="recommend__bottom">
                    <button className="recommend__btn">₹39 Add to cart</button>
                  </div>
                </div>
              </div>

              <div className="recommend__card">
                <img src={CartBottomImg2} className="recommend__img" />

                <div className="recommend__content">
                  <p className="recommend__name">SHORT PRINTED DRESS</p>

                  <div className="recommend__prices">
                    <span className="recommend__price">₹69.99</span>
                    <span className="recommend__old">₹129.99</span>
                    <span className="recommend__sale">-40%</span>
                  </div>

                  <div className="recommend__bottom">
                    <button className="recommend__btn">₹65 Add to cart</button>
                  </div>
                </div>
              </div>

              <div className="recommend__card">
                <img src={CartBottomImg3} className="recommend__img" />

                <div className="recommend__content">
                  <p className="recommend__name">SHORT PRINTED DRESS</p>

                  <div className="recommend__prices">
                    <span className="recommend__price">₹69.99</span>
                    <span className="recommend__old">₹129.99</span>
                    <span className="recommend__sale">-40%</span>
                  </div>

                  <div className="recommend__bottom">
                    <button className="recommend__btn">₹42 Add to cart</button>
                  </div>
                </div>
              </div>

              <div className="recommend__card">
                <img src={CartBottomImg4} className="recommend__img" />

                <div className="recommend__content">
                  <p className="recommend__name">SHORT PRINTED DRESS</p>

                  <div className="recommend__prices">
                    <span className="recommend__price">₹69.99</span>
                    <span className="recommend__old">₹129.99</span>
                    <span className="recommend__sale">-40%</span>
                  </div>

                  <div className="recommend__bottom">
                    <button className="recommend__btn">₹28 Add to cart</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="cart__summary">
          <h3>Order Summary</h3>

          <div className="cart__row">
            <span>Price</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>

          <div className="cart__row">
            <span>Shipping</span>
            <span>₹0</span>
          </div>

          <div className="cart__row">
            <span>Tax</span>
            <span>₹0</span>
          </div>

          <div className="cart__row">
            <span>Discount price</span>
            <span>₹47.10</span>
          </div>

          <div className="cart__row">
            <span>Pack in a Gift Box</span>
            <span>₹10.90</span>
          </div>

          <hr />

          <div className="cart__total">
            <span>Total Price</span>
            <span>₹{total.toFixed(2)}</span>
          </div>

          <button className="cart__checkout">SHOP NOW</button>
        </div>
      </div>
    </div>
  );
};

export default Carts;
