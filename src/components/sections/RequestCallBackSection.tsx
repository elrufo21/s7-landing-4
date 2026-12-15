import { requestCallData } from '../../data/landingData';
import { AnimatedCounter } from '../common/AnimatedCounter';

export function RequestCallBackSection() {
  return (
    <div className="request-call-back-area bg-dark text-light default-padding">
      <div className="container">
        <div className="row align-center">
          <div className="col-lg-6">
            <h2 className="title split-text">
              {requestCallData.titleLine1} <br /> {requestCallData.titleLine2}
            </h2>
            <a className="btn btn-theme btn-md radius animation" href={requestCallData.ctaHref}>
              {requestCallData.ctaLabel}
            </a>
          </div>
          <div className="col-lg-6 text-end">
            <div className="achivement-counter text-light">
              <ul>
                {requestCallData.counters.map((item) => (
                  <li key={item.label}>
                    <div className="fun-fact">
                      <div className="counter">
                        <AnimatedCounter target={item.value} />
                        <div className="operator">{item.operator}</div>
                      </div>
                      <span className="medium">{item.label}</span>
                    </div>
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
