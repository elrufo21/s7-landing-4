import { funFactorData } from '../../data/landingData';
import { AnimatedCounter } from '../common/AnimatedCounter';

export function FunFactorSection() {
  return (
    <div
      className="fun-factor-style-one-area bg-gray default-padding"
      style={{ backgroundImage: `url(${funFactorData.bgImage})` }}
    >
      <div className="container">
        <div className="fun-factor-style-one-box">
          <div className="shape-animated-up-down">
            <img src={funFactorData.shapeImage} alt="Image Not Found" />
          </div>

          <div className="row align-center">
            <div className="col-lg-10 offset-lg-1 text-center fun-fact-style-one">
              <div className="row">
                {funFactorData.items.map((item) => (
                  <div key={item.label} className="col-lg-4 col-md-4 item">
                    <div className="fun-fact">
                      <div className="counter">
                        <AnimatedCounter target={item.value} />
                        <div className="operator">{item.operator}</div>
                      </div>
                      <span className="medium">{item.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
