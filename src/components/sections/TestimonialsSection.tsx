import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { testimonialsData } from '../../data/landingData';
import { RevealOnScroll } from '../common/RevealOnScroll';

export function TestimonialsSection() {
  return (
    <div className="testimonial-style-one-area default-padding">
      <div className="container">
        <div className="row align-center">
          <div className="col-lg-4">
            <RevealOnScroll className="testimonial-thumb">
              <div className="thumb-item">
                <img src={testimonialsData.thumbImage} alt="Testimonials" />
                <div className="mini-shape">
                  <img src={testimonialsData.miniShape} alt="Decoration" />
                </div>
              </div>
            </RevealOnScroll>
          </div>

          <div className="col-lg-7 offset-lg-1">
            <Swiper
              className="testimonial-carousel"
              modules={[Autoplay]}
              slidesPerView={1}
              loop
              autoplay={{ delay: 4500, disableOnInteraction: false }}
            >
              {testimonialsData.items.map((item) => (
                <SwiperSlide key={item.author}>
                  <div className="testimonial-style-one">
                    <div className="item">
                      <div className="content">
                        <div className="rating">
                          {Array.from({ length: item.rating }).map((_, idx) => (
                            <i key={idx} className="fas fa-star" />
                          ))}
                        </div>
                        <h2>{item.heading}</h2>
                        <p>{item.quote}</p>
                      </div>
                      <div className="provider">
                        <i className="flaticon-quote" />
                        <div className="info">
                          <h4>{item.author}</h4>
                          <span>{item.role}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
}
