import { partnerData } from '../../data/landingData';

export function PartnerSection() {
  return (
    <div className="partner-style-one-area default-padding">
      <div className="container">
        <div className="row align-center">
          <div className="col-lg-5">
            <div className="partner-map" style={{ backgroundImage: `url(${partnerData.mapBg})` }}>
              <h2 className="mask-text" style={{ backgroundImage: `url(${partnerData.maskBg})` }}>
                {partnerData.count}
              </h2>
              <h4>{partnerData.subtitle}</h4>
            </div>
          </div>

          <div className="col-lg-6 offset-lg-1">
            <div className="partner-items">
              <ul>
                {partnerData.logos.map((logo, idx) => (
                  <li key={logo}>
                    <img src={logo} alt={`Partner ${idx + 1}`} />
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
