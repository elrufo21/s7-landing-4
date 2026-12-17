import { useState } from 'react';
import { navigationItems, tenkiConfig } from '../../data/landingData';
import { useScrollPosition } from '../../hooks/useScrollPosition';

export function Header() {
  const scrollY = useScrollPosition();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const isSticky = scrollY > 100;

  const handleLinkClick = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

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
            <a className="navbar-brand" href="#home" onClick={handleLinkClick}>
              <img src={tenkiConfig.logo} className="logo" alt="Logo" />
            </a>
          </div>

          <div
            className={`collapse navbar-collapse collapse-mobile ${mobileOpen ? 'show' : ''}`}
            id="navbar-menu"
          >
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
              {navigationItems.map((item) => {
                const hasMega = Boolean(item.megaColumns?.length);
                const hasChildren = Boolean(item.children?.length);
                const hasSubmenu = hasMega || hasChildren;
                const isDropdownOpen = openDropdown === item.label;

                const liClasses = [
                  hasSubmenu ? 'dropdown' : '',
                  hasMega ? 'megamenu-fw megamenu-style-three' : '',
                  isDropdownOpen ? 'on' : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <li
                    key={item.label}
                    className={liClasses || undefined}
                    onMouseEnter={() => hasSubmenu && setOpenDropdown(item.label)}
                    onMouseLeave={() => hasSubmenu && setOpenDropdown(null)}
                  >
                    <a
                      href={item.href}
                      className={hasSubmenu ? 'dropdown-toggle' : undefined}
                      onClick={(e) => {
                        if (hasSubmenu) {
                          e.preventDefault();
                          setOpenDropdown((prev) => (prev === item.label ? null : item.label));
                        } else {
                          handleLinkClick();
                        }
                      }}
                    >
                      {item.label}
                    </a>

                    {item.megaColumns && (
                      <ul
                        className="dropdown-menu megamenu-content"
                        role="menu"
                        style={isDropdownOpen ? { display: 'block' } : undefined}
                      >
                        <li>
                          <div className="col-menu-wrap">
                            {item.megaColumns.map((col) => (
                              <div key={col.title} className="col-menu">
                                <h6 className="title">{col.title}</h6>
                                <div className="content">
                                  <ul className="menu-col">
                                    {col.links.map((link) => (
                                      <li key={link.label}>
                                        <a href={link.href} onClick={handleLinkClick}>
                                          {link.label}
                                        </a>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            ))}
                          </div>
                        </li>
                      </ul>
                    )}

                    {item.children && (
                      <ul
                        className="dropdown-menu"
                        style={isDropdownOpen ? { display: 'block' } : undefined}
                      >
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <a href={child.href} onClick={handleLinkClick}>
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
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
                        <a href={`mailto:${tenkiConfig.questionEmail}`}>
                          {tenkiConfig.questionEmail}
                        </a>
                      </h5>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          className={`overlay-screen ${mobileOpen ? 'opened' : ''}`}
          onClick={() => setMobileOpen(false)}
        />
      </nav>
    </header>
  );
}
