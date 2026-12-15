import { processData } from '../../data/landingData';
import { RevealOnScroll } from '../common/RevealOnScroll';

export function ProcessSection() {
  return (
    <div id="process" className="process-style-one-area text-center default-padding">
      <div className="large-shape">
        <img src={processData.shapeImage} alt="Shape" />
      </div>

      <div className="container">
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <div className="site-heading text-center">
              <h4 className="sub-title">{processData.subTitle}</h4>
              <h2 className="title split-text">{processData.title}</h2>
              <div className="devider" />
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          {processData.steps.map((step) => (
            <div key={step.step} className="col-lg-4">
              <RevealOnScroll delay={step.delay}>
                <div className={`process-style-one ${step.active ? 'active' : ''}`}>
                  <div className="thumb">
                    <img src={step.image} alt={step.title} />
                    <span>{step.step}</span>
                  </div>
                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                </div>
              </RevealOnScroll>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
