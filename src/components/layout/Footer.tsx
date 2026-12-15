import { footerTwoData, tenkiConfig } from '../../data/landingData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-dark footer-style-two text-light bg-cover"
      style={{ backgroundImage: `url(${footerTwoData.bgImage})` }}
    >
      <div className="container">
        <div className="f-items relative pt-70 pb-120 pt-xs-0 pb-xs-50">
          <div className="row">
            <div className="col-lg-4 col-md-6 footer-item pr-50 pr-xs-15">
              <div className="f-item about">
                <img className="logo" src={tenkiConfig.logoLight} alt={tenkiConfig.brandName} />
                <p>{footerTwoData.aboutText}</p>
                <ul className="footer-social">
                  {tenkiConfig.socialLinks.map((social) => (
                    <li key={social.label}>
                      <a href={social.href} aria-label={social.label}>
                        <i className={social.iconClass} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-lg-2 col-md-6 footer-item">
              <div className="f-item link">
                <h4 className="widget-title">Our Company</h4>
                <ul>
                  {footerTwoData.companyLinks.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-lg-2 col-md-6 footer-item">
              <div className="f-item link">
                <h4 className="widget-title">Our Services</h4>
                <ul>
                  {footerTwoData.serviceLinks.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 footer-item">
              <div className="f-item contact">
                <h4 className="widget-title">Get in touch</h4>
                <ul>
                  <li>
                    <i className="fas fa-map-marker-alt" />
                    <p>{footerTwoData.address}</p>
                  </li>
                  <li>
                    <i className="fas fa-phone-alt" />
                    <p>
                      {footerTwoData.phones[0]} <br /> {footerTwoData.phones[1]}
                    </p>
                  </li>
                  <li>
                    <i className="fas fa-envelope" />
                    <p>
                      {footerTwoData.emails[0]} <br /> {footerTwoData.emails[1]}
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <p>
                &copy; Copyright {currentYear}. All Rights Reserved by{' '}
                <a href="#home">{tenkiConfig.brandName}</a>
              </p>
            </div>
            <div className="col-lg-6 text-end">
              <ul>
                <li>
                  <a href="#about">Terms</a>
                </li>
                <li>
                  <a href="#about">Privacy</a>
                </li>
                <li>
                  <a href="#contact">Support</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
