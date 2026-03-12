import "./Fasted.css";

function Fasted({ items }) {
  return (
    <div className="container">
      <section className="fasted">
        <div className="fasted__wrapper">
          {items.map((item, index) => (
            <div className="fasted__item" key={index}>
              <div className="fasted__icon">
                <img src={item.icon} alt="" />
              </div>

              <div className="fasted__content">
                <h4 className="fasted__title">{item.title}</h4>
                <p className="fasted__text">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Fasted;
