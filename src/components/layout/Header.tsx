import { useState } from 'react';
import { navigationItems, tenkiConfig } from '../../data/landingData';
import { useScrollPosition } from '../../hooks/useScrollPosition';

export function Header() {
  const scrollY = useScrollPosition();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isSticky = scrollY > 100;

  return (
    <header id="home">
      <nav
        className={`navbar mobile-sidenav navbar-style-one navbar-sticky navbar-default validnavs white navbar-fixed ${
          isSticky ? 'sticked' : 'no-background'
        }`}
      >
        <div className="container">
          <div className="row align-center">
            <div className="col-xl-2 col-lg-3 col-md-2 col-sm-1 col-1">
              <div className="navbar-header">
                <button
                  type="button"
                  className="navbar-toggle"
                  onClick={() => setMobileOpen((prev) => !prev)}
                  aria-label="Toggle navigation"
                >
                  <i className={`fa ${mobileOpen ? 'fa-times' : 'fa-bars'}`} />
                </button>
                <a className="navbar-brand" href="#home">
                  <img src={tenkiConfig.logo} className="logo" alt={tenkiConfig.brandName} />
                </a>
              </div>
            </div>

            <div className="col-xl-6 offset-xl-1 col-lg-6 col-md-4 col-sm-4 col-4">
              <div className="collapse navbar-collapse show d-none d-lg-block" id="navbar-menu">
                <ul className="nav navbar-nav navbar-center">
                  {navigationItems.map((item) => (
                    <li key={item.label} className={item.children ? 'dropdown' : undefined}>
                      <a
                        href={item.href}
                        className={item.children ? 'dropdown-toggle' : undefined}
                      >
                        {item.label}
                      </a>
                      {item.children && (
                        <ul className="dropdown-menu">
                          {item.children.map((child) => (
                            <li key={child.label}>
                              <a href={child.href}>{child.label}</a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-xl-3 col-lg-3 col-md-6 col-sm-7 col-7">
              <div className="attr-right">
                <div className="attr-nav">
                  <ul>
                    <li className="button">
                      <a href={tenkiConfig.ctaButton.href}>{tenkiConfig.ctaButton.label}</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {mobileOpen && (
          <div className="tenki-mobile-nav d-lg-none w-100">
            <ul>
              {navigationItems.map((item) => (
                <li key={item.label}>
                  <a href={item.href} onClick={() => setMobileOpen(false)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
