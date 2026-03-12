import { IoMdHeartEmpty } from "react-icons/io";
import "./Bought.css";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { FiShoppingCart } from "react-icons/fi";

function Bought({ title, button, bigProduct, products }) {
  return (
    <div className="container">
      <section className="bought">
        <div className="bought__top">
          <h2 className="bought__title">{title}</h2>
          <button className="bought__view">{button}</button>
        </div>

        <div className="bought__grid">
          <div className="bought__big">
            <span className="bought__badge bought__badge--yellow">
              {bigProduct.discount}
            </span>
            <span className="bought__badge bought__badge--red">
              {bigProduct.hot}
            </span>

            <img src={bigProduct.img} className="bought__big-img" />

            <div className="bought__rating">
              {bigProduct.stars} <span>{bigProduct.reviews}</span>
            </div>

            <p className="bought__name">{bigProduct.name}</p>

            <div className="bought__prices">
              <span className="bought__old">{bigProduct.oldPrice}</span>
              <span className="bought__price">{bigProduct.price}</span>
            </div>

            <p className="bought__desc">{bigProduct.desc}</p>

            <div className="bought__buttons">
              <button className="bought__icon">
                <IoMdHeartEmpty />
              </button>
              <button className="bought__cart">
                <FiShoppingCart style={{fontSize: "19px"}}/>
                {bigProduct.button}
              </button>
              <button className="bought__icon">
                <MdOutlineRemoveRedEye />
              </button>
            </div>
          </div>

          <div className="bought__cards">
            {products.map((item, index) => (
              <div className="bought__card" key={index}>
                {item.badge && (
                  <span className="bought__badge bought__badge--gray">
                    {item.badge}
                  </span>
                )}

                <img src={item.img} className="bought__img" />

                <p className="bought__card--p">{item.name}</p>

                <div className="bought__prices">
                  {item.old && <span className="bought__old">{item.old}</span>}
                  <span className="bought__price2">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Bought;
