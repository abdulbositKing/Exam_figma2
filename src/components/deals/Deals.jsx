import "./Deals.css";

const Deals = ({
  DealsCards,
  DealsTitle,
  DealsRightP,
  DealsRightH3,
  DealsRightBtn,
}) => {
  return (
    <div className="container">
      <section className="deals">
        <div className="deals__top">
          <div className="deals__top--left">
            <h2>{DealsTitle}</h2>
          </div>

          <div className="deals__top--right">
            <p>{DealsRightP}</p>
            <h3>{DealsRightH3}</h3>
            <button>{DealsRightBtn}</button>
          </div>
        </div>

        <div className="deals__products">
          {DealsCards.map((card, index) => (
            <div className="deals__product" key={index}>
              <img src={card.img} alt={card.title} />
              <p>{card.subTitle}</p>
              <h3>{card.title}</h3>
              <button>
                {card.btnText} <span style={{color: "#FFA52F"}}>₹125</span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Deals;
