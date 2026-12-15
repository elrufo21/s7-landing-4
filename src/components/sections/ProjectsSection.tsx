import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { projectsData } from '../../data/landingData';

export function ProjectsSection() {
  return (
    <div id="projects" className="project-style-one-area default-padding bg-gradient bottom-shape-light">
      <div className="container">
        <div className="heading-left text-light">
          <div className="row">
            <div className="col-xl-5 col-lg-7">
              <div className="content-left">
                <h5 className="sub-title">{projectsData.subTitle}</h5>
                <h2 className="title split-text">{projectsData.title}</h2>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="project-style-one-carousel swiper">
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                slidesPerView={1}
                loop
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                pagination={{ el: '.project-pagination', clickable: true }}
                navigation={{
                  prevEl: '.project-button-prev',
                  nextEl: '.project-button-next',
                }}
              >
                {projectsData.items.map((project) => (
                  <SwiperSlide key={project.title}>
                    <div className="project-style-one">
                      <div className="row align-bottom">
                        <div className="col-lg-7 pr-0 pr-md-15 pr-xs-15 pl-md-15 pl-xs-15">
                          <div className="thumb">
                            <img src={project.image} alt={project.title} />
                          </div>
                        </div>
                        <div className="col-lg-5 pl-0 pl-md-15 pl-xs-15 pr-md-15 pr-xs-15">
                          <div className="info">
                            <span>{project.category}</span>
                            <h2>
                              <a href={project.href}>{project.title}</a>
                            </h2>
                            <p>{project.description}</p>
                            <a className="btn-animation dark mt-10" href={project.href}>
                              <i className="fas fa-arrow-right" /> <span>View Project</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              <div className="project-swiper-nav">
                <div className="project-pagination" />
                <div className="project-button-prev" />
                <div className="project-button-next" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
