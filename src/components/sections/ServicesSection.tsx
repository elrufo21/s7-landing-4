import { servicesData } from '../../data/landingData';
import { RevealOnScroll } from '../common/RevealOnScroll';

export function ServicesSection() {
  return (
    <div
      id="services"
      className="services-style-two-area default-padding bottom-less bg-cover bg-gray"
      style={{ backgroundImage: `url(${servicesData.bgImage})` }}
    >
      <div className="container">
        <div className="row">
          <div className="col-xl-6 offset-xl-3 col-lg-8 offset-lg-2">
            <div className="site-heading text-center">
              <h4 className="sub-title">{servicesData.subTitle}</h4>
              <h2 className="title split-text">{servicesData.title}</h2>
              <div className="devider" />
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          {servicesData.items.map((service) => (
            <div key={service.title} className="col-xl-4 col-md-6 mb-30">
              <RevealOnScroll delay={service.delay}>
                <div className={`services-style-two ${service.active ? 'active' : ''}`}>
                  <div className="thumb">
                    <img src={service.image} alt={service.title} />
                    <div className="title">
                      <a href={service.href}>
                        <div className="icon">
                          <img src={service.icon} alt={service.title} />
                        </div>
                        <h4>{service.title}</h4>
                      </a>
                    </div>
                  </div>
                  <div className="info">
                    <p>{service.description}</p>
                    <div className="button">
                      <a href={service.href}>Read More</a>
                      <div className="devider" />
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
