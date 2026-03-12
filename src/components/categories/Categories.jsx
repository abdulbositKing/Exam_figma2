import "./Categories.css";

function Categories({ CategoriesTitle, CategoriesTitleSpan, CategoriesBtnText, CategoriesItems }) {
  return (
    <div className="container">
      <section className="categories">
        <div className="categories__top">
          <h2 className="categories__title">
            {CategoriesTitle} <span>{CategoriesTitleSpan}</span>
          </h2>

          <button className="categories__btn">{CategoriesBtnText}</button>
        </div>

        <div className="categories__line"></div>

        <div className="categories__items">
          {CategoriesItems.map((item, index) => (
            <div className="categories__item" key={index}>
              <div className="categories__img">
                <img src={item.img} alt={item.title} />
              </div>

              <p className="categories__name">{item.title}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Categories;
