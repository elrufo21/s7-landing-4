import { useState } from 'react';
import { aboutData } from '../../data/landingData';
import { AnimatedCounter } from '../common/AnimatedCounter';
import { RevealOnScroll } from '../common/RevealOnScroll';

export function AboutSection() {
  const [activeId, setActiveId] = useState<string>(aboutData.accordion[0].id);

  const toggleItem = (id: string) => {
    setActiveId((prev) => (prev === id ? '' : id));
  };

  return (
    <div id="about" className="about-style-one-area default-padding">
      <div className="shape-animated-left">
        <img src={aboutData.shapeLeft1} alt="Decoration" />
        <img src={aboutData.shapeLeft2} alt="Decoration" />
      </div>

      <div className="container">
        <div className="row align-center">
          <div className="about-style-one col-xl-5 col-lg-6">
            <div className="about-thumb">
              <RevealOnScroll>
                <img src={aboutData.mainImage} alt="About our company" />
              </RevealOnScroll>

              <RevealOnScroll delay={300} className="about-card">
                <ul>
                  {aboutData.stats.map((stat) => (
                    <li key={stat.label}>
                      <div className="icon">
                        <i className={stat.iconClass} />
                      </div>
                      <div className="fun-fact">
                        <div className="counter">
                          <AnimatedCounter target={stat.value} />
                          <div className="operator">{stat.operator}</div>
                        </div>
                        <span className="medium">{stat.label}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </RevealOnScroll>

              <div className="thumb-shape-bottom">
                <img src={aboutData.bottomIllustration} alt="Illustration" />
              </div>
            </div>
          </div>

          <div className="about-style-one col-xl-6 col-lg-5 offset-xl-1 offset-lg-1">
            <h4 className="sub-title">{aboutData.subTitle}</h4>
            <h2 className="title split-text mb-25">{aboutData.title}</h2>
            <RevealOnScroll delay={200}>
              <p>{aboutData.description}</p>
              <div className="accordion mt-30" id="faqAccordion">
                {aboutData.accordion.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <div key={item.id} className="accordion-single">
                      <h2 className="accordion-header">
                        <button
                          className={`accordion-button ${isActive ? '' : 'collapsed'}`}
                          type="button"
                          aria-expanded={isActive}
                          onClick={() => toggleItem(item.id)}
                        >
                          {item.title}
                        </button>
                      </h2>
                      <div
                        className="accordion-collapse-react"
                        style={{
                          maxHeight: isActive ? '240px' : '0px',
                          opacity: isActive ? 1 : 0,
                        }}
                      >
                        <div className="accordion-body">
                          <p>{item.content}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </div>
  );
}
