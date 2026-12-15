import { servicesData } from '../../data/landingData';
import { RevealOnScroll } from '../common/RevealOnScroll';

export function ServicesSection() {
  const firstService = servicesData.items[0];
  const restServices = servicesData.items.slice(1);

  return (
    <div
      id="services"
      className="services-style-one-area default-padding bg-gray bg-cover"
      style={{ backgroundImage: `url(${servicesData.bgImage})` }}
    >
      <div
        className="center-shape"
        style={{ backgroundImage: `url(${servicesData.centerShape})` }}
      />
      <div className="service-style-one-items">
        <div className="container">
          <div className="row align-center">
            <div className="col-lg-8 mb-30 mb-xs-50 mb-md-50">
              <h4 className="sub-title">{servicesData.subTitle}</h4>
              <h2 className="title split-text">{servicesData.title}</h2>
              <a className="btn btn-theme btn-md radius animation" href={servicesData.ctaHref}>
                {servicesData.ctaLabel}
              </a>
            </div>

            {firstService && (
              <div className="col-lg-4 mb-30">
                <RevealOnScroll delay={firstService.delay}>
                  <div className="services-style-one-item">
                    <div className="icon">
                      <img src={firstService.icon} alt={firstService.title} />
                    </div>
                    <h4>
                      <a href={firstService.href}>{firstService.title}</a>
                    </h4>
                    <p>{firstService.description}</p>
                    <a href={firstService.href} className="round-btn" aria-label={firstService.title}>
                      <svg
                        width="20"
                        height="18"
                        viewBox="0 0 20 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M1 17L17 1H7.8" stroke="white" strokeWidth="2" />
                      </svg>
                    </a>
                  </div>
                </RevealOnScroll>
              </div>
            )}
          </div>

          <div className="row align-center">
            {restServices.map((service) => (
              <div key={service.title} className="col-lg-4 mb-30">
                <RevealOnScroll delay={service.delay}>
                  <div className="services-style-one-item">
                    <div className="icon">
                      <img src={service.icon} alt={service.title} />
                    </div>
                    <h4>
                      <a href={service.href}>{service.title}</a>
                    </h4>
                    <p>{service.description}</p>
                    <a href={service.href} className="round-btn" aria-label={service.title}>
                      <svg
                        width="20"
                        height="18"
                        viewBox="0 0 20 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M1 17L17 1H7.8" stroke="white" strokeWidth="2" />
                      </svg>
                    </a>
                  </div>
                </RevealOnScroll>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
