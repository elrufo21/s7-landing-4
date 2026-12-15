import { chooseTwoData } from '../../data/landingData';
import { AnimatedCounter } from '../common/AnimatedCounter';
import { RevealOnScroll } from '../common/RevealOnScroll';

interface WhyChooseUsSectionProps {
  onOpenVideo: (url: string) => void;
}

export function WhyChooseUsSection({ onOpenVideo }: WhyChooseUsSectionProps) {
  return (
    <div id="choose" className="choose-us-style-two-area default-padding-top overflow-hidden">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="choose-us-style-two default-padding-bottom">
              <div className="content">
                <RevealOnScroll>
                  <h2 className="title">{chooseTwoData.title}</h2>
                </RevealOnScroll>
                <RevealOnScroll delay={100}>
                  <p>{chooseTwoData.description}</p>
                  <ul className="list-style-one">
                    {chooseTwoData.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </RevealOnScroll>
              </div>

              <RevealOnScroll delay={200}>
                <div
                  className="expertise text-light"
                  style={{ backgroundImage: `url(${chooseTwoData.expertiseBg})` }}
                >
                  <div className="left">
                    <h2>
                      <strong>{chooseTwoData.years}</strong> {chooseTwoData.yearsLabel}
                    </h2>
                  </div>
                  <div className="right">
                    <button
                      type="button"
                      className="popup-youtube video-play-button-with-text border-0 bg-transparent text-white"
                      onClick={() => onOpenVideo(chooseTwoData.videoUrl)}
                    >
                      <span>
                        <i className="fas fa-play" /> {chooseTwoData.watchLabel}
                      </span>
                    </button>
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="choose-us-style-thumb">
              <img src={chooseTwoData.illustration} alt="Why choose us" />
              <div className="shape">
                <img src={chooseTwoData.shape} alt="Shape" />
              </div>
              <div className="fun-fact">
                <div className="counter">
                  <AnimatedCounter target={chooseTwoData.clientsCount} />
                  <div className="operator">{chooseTwoData.clientsOperator}</div>
                </div>
                <span className="medium">{chooseTwoData.clientsLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
