import "./Shop.css";

function Shop({ brands }) {
  return (
    <div className="container">
      <div className="shop">
        <h2 className="shop__title">SHOP BY BRANDS</h2>

        <div className="shop__grid">
          {brands.map((item, index) => (
            <div key={index} className="shop__card">
              <img src={item.img} className="shop__img" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Shop;
