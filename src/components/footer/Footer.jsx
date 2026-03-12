import "./Footer.css";

function Footer({
  logo,
  phone,
  address,
  email,
  categories,
  links,
  tags,
  playStore,
  appStore,
}) {
  return (
    <footer className="footer">
      <div className="footer__grid">
        <div className="footer__st">
          <div className="footer__logo">
            <div className="footer__circle"></div>
            <h2>{logo}</h2>
          </div>

          <p className="footer__support">Customer Supports:</p>
          <h3 className="footer__phone">{phone}</h3>

          <p className="footer__address">{address}</p>
          <p className="footer__email">{email}</p>
        </div>

        <div className="footer__st">
          <h4 className="footer__title">TOP CATEGORY</h4>

          <ul className="footer__list">
            {categories.map((item, index) => (
              <li key={index} className="footer__item">
                {item}
              </li>
            ))}
          </ul>

          <a className="footer__browse">Browse All Product →</a>
        </div>

        <div className="footer__st">
          <h4 className="footer__title">QUICK LINKS</h4>

          <ul className="footer__list">
            {links.map((item, index) => (
              <li key={index} className="footer__item">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__st">
          <h4 className="footer__title">DOWNLOAD APP</h4>

          <div className="footer__apps">
            <div className="footer__apps--app">
              <div className="apps__app--img">
                <img src={playStore} className="footer__app" />
              </div>
              <div className="apps__app--text">
                <p>Get it now</p>
                <h3>Google Play</h3>
              </div>
            </div>

            <div className="footer__apps--app">
              <div className="apps__app--img">
                <img src={appStore} className="footer__app" />
              </div>
              <div className="apps__app--text">
                <p>Get it now</p>
                <h3>App Play</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__st">
          <h4 className="footer__title">POPULAR TAG</h4>

          <div className="footer__tags">
            {tags.map((tag, index) => (
              <span key={index} className="footer__tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
