import { featuresData } from '../../data/landingData';
import { RevealOnScroll } from '../common/RevealOnScroll';

export function FeaturesSection() {
  return (
    <div id="features" className="feature-style-one-area half-angle-shape overflow-hidden default-padding">
      <div className="container">
        <div className="row align-center">
          <div className="col-lg-5">
            <div className="feature-style-one-heading text-light">
              <div className="arrow-shape">
                <img src={featuresData.arrowShape} alt="Arrow" />
              </div>
              <h2 className="title split-text mb-25">{featuresData.title}</h2>
              <RevealOnScroll delay={150}>
                <p>{featuresData.description}</p>
                <ul className="list-card">
                  <li>
                    <h1>{featuresData.metricValue}</h1>
                    <p>{featuresData.metricLabel}</p>
                  </li>
                </ul>
              </RevealOnScroll>
            </div>
          </div>

          <div className="col-lg-6 offset-lg-1 pl-60 pl-md-15 pl-xs-10 mt-md-50 mt-xs-50">
            {featuresData.items.map((item) => (
              <RevealOnScroll key={item.title} delay={item.delay}>
                <div className="feature-style-one">
                  <div className="icon">
                    <img src={item.icon} alt={item.title} />
                  </div>
                  <div className="info">
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
