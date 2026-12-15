import { useState, type FormEvent } from 'react';
import { footerData, tenkiConfig } from '../../data/landingData';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      id="contact"
      className="bg-dark text-light bg-cover"
      style={{ backgroundImage: `url(${footerData.bgImage})` }}
    >
      <div className="footer-shape">
        <div className="item">
          <img src={footerData.shape1} alt="Shape" />
        </div>
        <div className="item">
          <img src={footerData.shape2} alt="Shape" />
        </div>
      </div>

      <div className="container">
        <div className="f-items relative pt-70 pb-120 pt-xs-0 pb-xs-50">
          <div className="row">
            <div className="col-lg-4 col-md-6 footer-item pr-50 pr-xs-15">
              <div className="f-item about">
                <img className="logo" src={tenkiConfig.logoLight} alt={tenkiConfig.brandName} />
                <p>{footerData.aboutText}</p>
                <div className="opening-hours">
                  <h5>Opening Hours</h5>
                  <ul>
                    {footerData.hours.map((item) => (
                      <li key={item.day}>
                        <div className="working-day">{item.day}</div>
                        <div className="marker" />
                        <div className="working-hour">{item.hour}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-lg-2 col-md-6 footer-item">
              <div className="f-item link">
                <h4 className="widget-title">Our Company</h4>
                <ul>
                  {footerData.companyLinks.map((link) => (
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
                  {footerData.serviceLinks.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 footer-item">
              <h4 className="widget-title">Newsletter</h4>
              <p>{footerData.newsletterText}</p>
              <div className="f-item newsletter">
                <form onSubmit={handleSubmit}>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="form-control"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit" aria-label="Subscribe">
                    <svg
                      width="20"
                      height="18"
                      viewBox="0 0 20 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M1 17L17 1H7.8" stroke="#232323" strokeWidth="2" />
                    </svg>
                  </button>
                </form>
                {subscribed && (
                  <p className="text-info mt-2 mb-0">Subscribed successfully!</p>
                )}
              </div>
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
