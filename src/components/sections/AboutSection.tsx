import { aboutTwoData } from '../../data/landingData';
import { RevealOnScroll } from '../common/RevealOnScroll';

export function AboutSection() {
  return (
    <div id="about" className="about-style-two-area default-padding overflow-hidden bg-gray">
      <div className="shape">
        <img src={aboutTwoData.shapeImage} alt="Shape" />
      </div>

      <div className="container">
        <div className="row align-center">
          <div className="col-lg-6">
            <div className="about-style-two-thumb">
              <RevealOnScroll>
                <img src={aboutTwoData.image1} alt="About 1" />
              </RevealOnScroll>
              <RevealOnScroll delay={100}>
                <img src={aboutTwoData.image2} alt="About 2" />
              </RevealOnScroll>
              <RevealOnScroll delay={250} className="certification">
                <img src={aboutTwoData.certIcon} alt="Certified" />
                <h4>{aboutTwoData.certText}</h4>
              </RevealOnScroll>
            </div>
          </div>

          <div className="col-lg-6 pl-50 pl-md-15 pl-xs-15">
            <div className="about-style-two-info">
              <h4 className="sub-title">{aboutTwoData.subTitle}</h4>
              <h2 className="title split-text">{aboutTwoData.title}</h2>
              {aboutTwoData.steps.map((step) => (
                <RevealOnScroll key={step.number} delay={step.delay}>
                  <div className="list-item-style-two">
                    <div className="number">{step.number}</div>
                    <div className="info">
                      <h4>{step.title}</h4>
                      <p>{step.description}</p>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
