import { tenkiConfig } from '../../data/landingData';

export function TopBar() {
  return (
    <div className="top-bar-area top-bar-style-one bg-dark text-light">
      <div className="container">
        <div className="row align-center">
          <div className="col-xl-6 col-lg-8 offset-xl-3 pl-30 pl-md-15 pl-xs-15">
            <ul className="item-flex">
              <li>
                <i className="fas fa-map-marker-alt" /> {tenkiConfig.address}
              </li>
              <li>
                <a href={`tel:${tenkiConfig.phone}`}>
                  <i className="fas fa-phone-alt" /> {tenkiConfig.phone}
                </a>
              </li>
            </ul>
          </div>
          <div className="col-xl-3 col-lg-4 text-end">
            <div className="social">
              <ul>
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
    </div>
  );
}
