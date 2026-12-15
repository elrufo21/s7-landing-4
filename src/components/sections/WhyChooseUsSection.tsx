import { chooseUsData } from '../../data/landingData';
import { RevealOnScroll } from '../common/RevealOnScroll';

export function WhyChooseUsSection() {
  return (
    <div id="choose" className="choose-us-style-one-area default-padding text-light">
      <div className="cover-bg" style={{ backgroundImage: `url(${chooseUsData.coverBg})` }} />
      <div className="shape-left-top">
        <img src={chooseUsData.shapeImage} alt="Shape" />
      </div>
      <div className="text-invisible">{chooseUsData.watermark}</div>

      <div className="container">
        <div className="row">
          <div className="col-lg-6 pr-80">
            <div className="choose-us-style-one">
              <h2 className="title split-text mb-35">{chooseUsData.title}</h2>
              <ul className="list-item">
                {chooseUsData.items.map((item) => (
                  <li key={item.title}>
                    <RevealOnScroll delay={item.delay}>
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </RevealOnScroll>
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
