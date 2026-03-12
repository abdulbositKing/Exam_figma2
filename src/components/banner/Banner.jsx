import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import "./Banner.css";

function Banner({ titleTop, title, sale, bgImage, BannerImage }) {
  return (
    <div className="container">
      <section className="banner">
        <div className="banner__wrapper">
          <img src={bgImage} alt="" className="banner__bg" />

          <button className="banner__arrow banner__arrow-left">
            <IoIosArrowBack />
          </button>

          <div className="banner__content">
            <p className="banner__subtitle">{titleTop}</p>
            <h1 className="banner__title">{title}</h1>
            <p className="banner__sale">{sale}</p>

            <div className="banner__dots">
              <span className="banner__dot banner__dot-active"></span>
              <span className="banner__dot"></span>
              <span className="banner__dot"></span>
              <span className="banner__dot"></span>
              <span className="banner__dot"></span>
              <span className="banner__dot"></span>
              <span className="banner__dot"></span>
            </div>
          </div>

          <div className="banner__image">
            <img src={BannerImage} alt="" />
          </div>

          <button className="banner__arrow banner__arrow-right">
            <IoIosArrowForward />
          </button>
        </div>
      </section>
    </div>
  );
}

export default Banner;
