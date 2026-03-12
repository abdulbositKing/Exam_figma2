import "./CategoriesPage.css";
import CategoriesPageImg1 from "../assets/Categories-img1.png";
import CategoriesPageImg2 from "../assets/Categories-img2.png";
import CategoriesPageImg3 from "../assets/Categories-img3.png";
import CategoriesPageImg4 from "../assets/Categories-img4.png";
import CategoriesPageImg5 from "../assets/Categories-img5.png";
import CategoriesPageImg6 from "../assets/Categories-img6.png";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Mobile",
    img: CategoriesPageImg1,
  },
  {
    name: "Cosmetics",
    img: CategoriesPageImg2,
  },
  {
    name: "Electronics",
    img: CategoriesPageImg3,
  },
  {
    name: "Furniture",
    img: CategoriesPageImg4,
  },
  {
    name: "Watches",
    img: CategoriesPageImg5,
  },
  {
    name: "Decor",
    img: CategoriesPageImg6,
  },
];

const Categories = () => {
  const gridItems = new Array(6).fill(categories).flat();

  return (
    <div className="categories-page">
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

      <div className="categories-header">
        <div className="header-left">
          <Link to={"/"}>
            <button className="back-btn">{"<"}</button>
          </Link>
          <h2>All Categories</h2>

          <p className="showing">Showing 1 - 40 of 145 items</p>
        </div>

        <div className="header-right">
          <div className="filters">
            <label>To Show:</label>
            <select style={{ width: "56px", height: "52px" }}>
              <option>9</option>
              <option>18</option>
              <option>36</option>
            </select>

            <select style={{ width: "328px", height: "56px" }}>
              <option>Position</option>
              <option>Name</option>
              <option>Price</option>
            </select>
          </div>
        </div>
      </div>

      <div className="categories-grid">
        {gridItems.map((item, index) => (
          <div key={index} className="category-card">
            <div className="circle">
              <Link to={"/zara"}>
                <img style={{ width: "55px" }} src={item.img} alt={item.name} />
              </Link>
            </div>

            <p>{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
