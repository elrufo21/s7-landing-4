import { projectGalleryData } from '../../data/landingData';
import { RevealOnScroll } from '../common/RevealOnScroll';

export function ProjectsSection() {
  return (
    <div id="projects" className="project-style-two-area bg-gray default-padding">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <div className="site-heading text-center">
              <h4 className="sub-title">{projectGalleryData.subTitle}</h4>
              <h2 className="title split-text">
                {projectGalleryData.titleLine1} <br /> {projectGalleryData.titleLine2}
              </h2>
              <div className="devider" />
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-md-12 gallery-content">
            <div className="magnific-mix-gallery gallery-masonary">
              <div id="gallery-masonary" className="gallery-items colums-2">
                {projectGalleryData.items.map((item) => (
                  <div
                    key={item.title}
                    className={`gallery-item ${item.active ? 'active' : ''}`}
                  >
                    <RevealOnScroll delay={item.delay}>
                      <div className="gallery-style-one">
                        <img src={item.image} alt={item.title} />
                        <div className="shape">
                          <img src={item.shape} alt="Shape" />
                        </div>
                        <div className="overlay">
                          <div className="content">
                            <span>{item.category}</span>
                            <h4>
                              <a href={item.href}>{item.title}</a>
                            </h4>
                          </div>
                        </div>
                      </div>
                    </RevealOnScroll>
                  </div>
                ))}
              </div>
            </div>

            <div className="row">
              <div className="col-lg-12 text-center">
                <div className="load-more-info text-center mt-60">
                  <p>
                    {projectGalleryData.loadMorePrompt}{' '}
                    <a href="#projects">{projectGalleryData.loadMoreLabel}</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
