import "./Brands.css";

function Brands({ title, titleSpan, btnText, brands }) {
  return (
    <div className="container">
      <section className="brands">
        <div className="brands__top">
          <h2 className="brands__title">
            {title} <span>{titleSpan}</span>
          </h2>

          <button className="brands__btn">{btnText}</button>
        </div>

        <div className="brands__line"></div>

        <div className="brands__cards">
          {brands.map((brand, index) => (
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

        <div className="brands__dots">
          <span className="brands__dot brands__dot-active"></span>
          <span className="brands__dot"></span>
          <span className="brands__dot"></span>
          <span className="brands__dot"></span>
          <span className="brands__dot"></span>
          <span className="brands__dot"></span>
          <span className="brands__dot"></span>
        </div>
      </section>
    </div>
  );
}

export default Brands;