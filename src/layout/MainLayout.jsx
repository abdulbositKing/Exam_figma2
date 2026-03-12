import Header from "../components/header/Header";
import HeaderTopLogo from "../assets/Header-top-logo.png";
const Headercategories = [
  "Groceries",
  "Premium Fruits",
  "Home & Kitchen",
  "Fashion",
  "Electronics",
  "Beauty",
  "Home Improvement",
  "Sports, Toys & Luggage",
];

import Footer from "../components/footer/Footer";
import FooterImg1 from "../assets/Footer-img1.png";
import FooterImg2 from "../assets/Footer-img2.png";
const FooterCategories = [
  "Computer & Laptop",
  "SmartPhone",
  "Headphone",
  "Accessories",
  "Camera & Photo",
  "TV & Homes",
];

const FooterLinks = [
  "Shop Product",
  "Shoping Cart",
  "Wishlist",
  "Refund Policy",
  "Shipping Policy",
  "Privacy Policy",
  "Terms of Service",
];

const FooterTags = [
  "Game",
  "iPhone",
  "TV",
  "Asus Laptops",
  "Macbook",
  "SSD",
  "Graphics Card",
  "Power Bank",
  "Smart TV",
  "Speaker",
  "Tablet",
  "Microwave",
  "Samsung",
];

import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div>
      <Header categories={Headercategories} HeaderTopLogo={HeaderTopLogo} />
      <Outlet />
      <Footer
        logo="UNITED DEAL"
        phone="(629) 555-0129"
        address="4517 Washington Ave. Manchester, Kentucky 39495"
        email="info@kinbo.com"
        categories={FooterCategories}
        links={FooterLinks}
        tags={FooterTags}
        playStore={FooterImg1}
        appStore={FooterImg2}
      />
    </div>
  );
}

export default MainLayout;
