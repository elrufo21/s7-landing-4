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
        className={`navbar mobile-sidenav navbar-sticky navbar-default validnavs navbar-fixed dark ${
          isSticky ? 'sticked' : 'no-background'
        }`}
      >
        <div className="container d-flex justify-content-between align-items-center">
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
              <img src={tenkiConfig.logo} className="logo" alt="Logo" />
            </a>
          </div>

          <div className="collapse navbar-collapse show d-none d-lg-block" id="navbar-menu">
            <div className="collapse-header">
              <img src={tenkiConfig.logo} alt="Logo" />
              <button
                type="button"
                className="navbar-toggle"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation"
              >
                <i className="fa fa-times" />
              </button>
            </div>

            <ul className="nav navbar-nav navbar-center">
              {navigationItems.map((item) => (
                <li key={item.label} className={item.children ? 'dropdown' : undefined}>
                  <a href={item.href} className={item.children ? 'dropdown-toggle' : undefined}>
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

          <div className="attr-right">
            <div className="attr-nav">
              <ul>
                <li className="contact">
                  <div className="call">
                    <div className="icon">
                      <i className="fas fa-comments-alt-dollar" />
                    </div>
                    <div className="info">
                      <p>{tenkiConfig.questionLabel}</p>
                      <h5>
                        <a href={`mailto:${tenkiConfig.questionEmail}`}>{tenkiConfig.questionEmail}</a>
                      </h5>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className={`overlay-screen ${mobileOpen ? 'opened' : ''}`} onClick={() => setMobileOpen(false)} />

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
