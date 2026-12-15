import { teamData } from '../../data/landingData';
import { RevealOnScroll } from '../common/RevealOnScroll';

export function TeamSection() {
  return (
    <div
      id="team"
      className="team-style-onea-rea default-padding-top pb-70 pb-xs-0 bg-gray bg-cover"
      style={{ backgroundImage: `url(${teamData.bgImage})` }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <div className="site-heading text-center">
              <h4 className="sub-title">{teamData.subTitle}</h4>
              <h2 className="title split-text">{teamData.title}</h2>
              <div className="devider" />
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          {teamData.members.map((member, idx) => (
            <div key={`${member.name}-${idx}`} className="col-xl-3 col-md-6">
              <RevealOnScroll delay={member.delay}>
                <div className={`team-style-one ${member.active ? 'active' : ''}`}>
                  <div className="thumb">
                    <img src={member.image} alt={member.name} />
                    <div className="social">
                      <ul>
                        <li className="facebook">
                          <a href="#facebook" aria-label="Facebook">
                            <i className="fab fa-facebook-f" />
                          </a>
                        </li>
                        <li className="twitter">
                          <a href="#twitter" aria-label="Twitter">
                            <i className="fab fa-twitter" />
                          </a>
                        </li>
                        <li className="linkedin">
                          <a href="#linkedin" aria-label="LinkedIn">
                            <i className="fab fa-linkedin-in" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="info">
                    <span>{member.role}</span>
                    <h4>
                      <a href="#team">{member.name}</a>
                    </h4>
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
